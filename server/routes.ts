import type { Express } from "express";
import { createServer, type Server } from "http";
import session from "express-session";
import { storage } from "./storage";
import { hashPassword, verifyPassword, hashEmail, generateSMSCode } from "./lib/auth";
import { getDailyCard, getLocalDateString } from "./lib/rotation";
import { createTwilioService } from "./lib/twilio";
import { generateTOTPSecret, verifyTOTPCode, generateTOTPQRUrl } from "./lib/totp";
import { requireAuth, requirePending2FA } from "./middleware/auth";
import { createRateLimit } from "./middleware/rate-limit";
import { 
  loginSchema, 
  verify2FASchema, 
  insertCardSchema, 
  updateCardSchema,
  insertResourceSchema,
  updateResourceSchema,
  adminSettingsSchema,
  insertNotificationSubscriptionSchema,
  sendNotificationSchema
} from "@shared/schema";
import multer from "multer";
import path from "path";
import fs from "fs/promises";
import { createCanvas, loadImage } from "canvas";
import QRCode from "qrcode";
import webpush from "web-push";
import crypto from "crypto";

const upload = multer({ 
  dest: path.join(process.cwd(), 'client/public/cards/'),
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'image/png') {
      cb(null, true);
    } else {
      cb(new Error('Only PNG files are allowed'));
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Initialize admin if not exists
  await initializeAdmin();

  // Configure web-push
  if (process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY && process.env.VAPID_SUBJECT) {
    try {
      webpush.setVapidDetails(
        process.env.VAPID_SUBJECT,
        process.env.VAPID_PUBLIC_KEY,
        process.env.VAPID_PRIVATE_KEY
      );
      console.log('VAPID keys configured successfully');
    } catch (error) {
      console.error('VAPID key configuration failed:', error);
      console.log('Push notifications will be disabled');
    }
  } else {
    console.log('VAPID keys not configured, push notifications disabled');
  }

  // Session middleware
  app.use(session({
    secret: process.env.SESSION_SECRET || 'democracy-wins-dev-secret-change-in-production',
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === 'production',
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
    },
  }));

  // Rate limiting
  const loginRateLimit = createRateLimit(15 * 60 * 1000, 5); // 5 attempts per 15 minutes
  const apiRateLimit = createRateLimit(60 * 1000, 60); // 60 requests per minute

  // Branded card download route
  app.get('/api/cards/:cardId/branded-download', async (req, res) => {
    try {
      const { cardId } = req.params;
      const { appUrl } = req.query;
      
      const cards = await storage.getCards();
      const card = cards.find(c => c.id === cardId);
      
      if (!card) {
        return res.status(404).json({ error: 'Card not found' });
      }
      
      const qrCodeUrl = 'https://get.democracywins.app';
      const cardImagePath = path.join(process.cwd(), 'client/public/cards', card.filename);
      
      // Load the original card image
      const originalImage = await loadImage(cardImagePath);
      
      // Create canvas with extra space for branding footer
      const footerHeight = 120;
      const canvas = createCanvas(originalImage.width, originalImage.height + footerHeight);
      const ctx = canvas.getContext('2d');
      
      // Draw original card
      ctx.drawImage(originalImage, 0, 0);
      
      // Create branded footer background
      ctx.fillStyle = '#1f2937'; // Dark gray background
      ctx.fillRect(0, originalImage.height, originalImage.width, footerHeight);
      
      // Generate QR code
      const qrSize = 80;
      const qrCanvas = createCanvas(qrSize, qrSize);
      await QRCode.toCanvas(qrCanvas, qrCodeUrl, {
        width: qrSize,
        margin: 0,
        color: {
          dark: '#000000',
          light: '#ffffff'
        }
      });
      
      // Position QR code on the right side of footer
      const qrX = originalImage.width - qrSize - 20;
      const qrY = originalImage.height + 20;
      ctx.drawImage(qrCanvas, qrX, qrY);
      
      // Add branding text
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 18px Arial, sans-serif';
      ctx.fillText('Democracy Wins!', 20, originalImage.height + 35);
      
      ctx.font = '14px Arial, sans-serif';
      ctx.fillText('Daily democracy action cards', 20, originalImage.height + 55);
      ctx.fillText('Get the app:', 20, originalImage.height + 75);
      ctx.fillText('Scan QR code →', 20, originalImage.height + 95);
      
      // Send the branded image
      const buffer = canvas.toBuffer('image/png');
      res.set({
        'Content-Type': 'image/png',
        'Content-Disposition': `attachment; filename="democracy-card-${card.filename}"`,
        'Content-Length': buffer.length.toString()
      });
      res.send(buffer);
      
    } catch (error) {
      console.error('Error generating branded card:', error);
      res.status(500).json({ error: 'Failed to generate branded card' });
    }
  });

  // Public API routes
  app.get('/api/cards/today', async (req, res) => {
    try {
      const { userId, tz } = req.query;
      
      if (!userId) {
        return res.status(400).json({ error: 'userId required' });
      }

      const cards = await storage.getCards();
      console.log(`Today API: Found ${cards.length} cards in storage`);
      const localDate = getLocalDateString(tz as string);
      const todayCard = getDailyCard(userId as string, cards, localDate, tz as string);
      console.log(`Today API: Selected card for user ${userId} on ${localDate}:`, todayCard ? todayCard.id : 'null');

      if (!todayCard) {
        return res.json({ card: null });
      }

      res.json({ card: todayCard, date: localDate });
    } catch (error) {
      console.error('Error fetching today card:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  app.get('/api/cards/:id', async (req, res) => {
    try {
      const card = await storage.getCard(req.params.id);
      if (!card) {
        return res.status(404).json({ error: 'Card not found' });
      }
      res.json({ card });
    } catch (error) {
      console.error('Error fetching card:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Server-side rendered card pages for social sharing
  app.get('/card/:date', async (req, res) => {
    try {
      const { date } = req.params;
      const { userId = 'social-preview', tz = 'UTC' } = req.query;
      
      const cards = await storage.getCards();
      const todayCard = getDailyCard(userId as string, cards, date, tz as string);
      
      if (!todayCard) {
        return res.status(404).send('Card not found');
      }

      // Use enhanced titles and descriptions for social sharing
      const getCardDisplayTitle = (cardId: string): string => {
        const cardTitles: Record<string, string> = {
          'card-7': 'Community Outreach',
          'card-8': 'Spread Hope!',
          'card-12': 'Voter Registration!',
          'card-15': 'Local Elections',
          'card-19': 'Civic Education',
          'card-23': 'Town Hall Meeting',
          'card-25': 'Make Democracy Win!',
          'card-31': 'Volunteer Action',
        };
        return cardTitles[cardId] || 'Democracy Action';
      };

      const getEnhancedDescription = (cardId: string): string => {
        const descriptions: Record<string, string> = {
          'card-7': 'Community Outreach: Small actions, big impact! Every conversation strengthens democracy.',
          'card-8': 'Spread Hope! In challenging times, hope is our greatest tool for democratic change.',
          'card-12': 'Voter Registration! Every registered voter strengthens democracy. Help someone register today.',
          'card-15': 'Local Elections: Your local vote has the biggest impact on your daily life.',
          'card-19': 'Civic Education: Knowledge is power in democracy. Learn, share, and engage with civic processes.',
          'card-23': 'Town Hall Meeting: Your voice matters in local government. Attend and participate in democracy.',
          'card-25': 'Make Democracy Win! Small daily actions create lasting democratic change.',
          'card-31': 'Volunteer Action: Democracy thrives when citizens volunteer for causes they believe in.',
        };
        return descriptions[cardId] || "Today's civic engagement action to strengthen our democracy. Small actions that make a big difference!";
      };

      const cardTitle = getCardDisplayTitle(todayCard.id);
      const cardDescription = getEnhancedDescription(todayCard.id);
      const cardImageUrl = `${req.protocol}://${req.get('host')}/cards/${todayCard.filename}`;
      const cardUrl = `${req.protocol}://${req.get('host')}/card/${date}`;

      const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1" />
    
    <!-- Primary Meta Tags -->
    <title>${cardTitle} | Democracy Wins!</title>
    <meta name="title" content="${cardTitle} | Democracy Wins!">
    <meta name="description" content="${cardDescription}">
    
    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website">
    <meta property="og:title" content="${cardTitle}">
    <meta property="og:description" content="${cardDescription}">
    <meta property="og:image" content="${cardImageUrl}">
    <meta property="og:url" content="${cardUrl}">
    <meta property="og:site_name" content="Democracy Wins!">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:type" content="image/png">
    <meta property="fb:app_id" content="123456789012345">
    
    <!-- Twitter -->
    <meta property="twitter:card" content="summary_large_image">
    <meta property="twitter:title" content="${cardTitle}">
    <meta property="twitter:description" content="${cardDescription}">
    <meta property="twitter:image" content="${cardImageUrl}">
    
    <script>
      // Redirect to the React app after social scrapers get the meta tags
      if (navigator.userAgent.includes('facebookexternalhit') || 
          navigator.userAgent.includes('Twitterbot') ||
          navigator.userAgent.includes('LinkedInBot')) {
        // Keep the meta tags for social scrapers
      } else {
        // Redirect users to the React app
        window.location.href = '/#/card/${date}';
      }
    </script>
  </head>
  <body>
    <div style="text-align: center; padding: 50px; font-family: Arial, sans-serif;">
      <h1>${cardTitle}</h1>
      <img src="${cardImageUrl}" alt="${cardDescription}" style="max-width: 100%; height: auto; margin: 20px 0;">
      <p>${cardDescription}</p>
      <p><a href="/">View on Democracy Wins!</a></p>
    </div>
  </body>
</html>`;

      res.send(html);
    } catch (error) {
      console.error('Error serving card page:', error);
      res.status(500).send('Internal server error');
    }
  });

  app.get('/api/resources', async (req, res) => {
    try {
      const resources = await storage.getResources();
      res.json({ resources });
    } catch (error) {
      console.error('Error fetching resources:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  app.post('/api/track/outbound', apiRateLimit, async (req, res) => {
    try {
      // In production, track to analytics
      console.log('Outbound click tracked:', req.body);
      res.json({ success: true });
    } catch (error) {
      console.error('Error tracking outbound click:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Push notification endpoints
  app.get('/api/vapid/public-key', (req, res) => {
    res.json({ publicKey: process.env.VAPID_PUBLIC_KEY || null });
  });

  app.post('/api/notifications/subscribe', apiRateLimit, async (req, res) => {
    try {
      const subscriptionData = insertNotificationSubscriptionSchema.parse(req.body);
      
      const subscription = {
        ...subscriptionData,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };

      // Add to storage (we'll implement this method)
      await storage.addNotificationSubscription(subscription);
      
      res.json({ success: true, id: subscription.id });
    } catch (error) {
      console.error('Error saving notification subscription:', error);
      res.status(500).json({ error: 'Failed to subscribe to notifications' });
    }
  });

  app.delete('/api/notifications/unsubscribe/:id', apiRateLimit, async (req, res) => {
    try {
      await storage.removeNotificationSubscription(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error('Error removing notification subscription:', error);
      res.status(500).json({ error: 'Failed to unsubscribe' });
    }
  });

  // Admin authentication routes
  app.post('/api/admin/login', loginRateLimit, async (req, res) => {
    try {
      const { email, password } = loginSchema.parse(req.body);
      
      const admin = await storage.getAdmin();
      const emailHash = hashEmail(email);
      
      if (admin.emailHash !== emailHash) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const isValidPassword = await verifyPassword(password, admin.passwordHash);
      if (!isValidPassword) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      // Check if 2FA is required
      if (admin.twoFA.mode !== 'disabled') {
        req.session.pending2FA = true;
        
        if (admin.twoFA.mode === 'sms' && admin.twoFA.phoneE164) {
          const code = generateSMSCode();
          const expiry = Date.now() + 5 * 60 * 1000; // 5 minutes
          
          req.session.smsCode = code;
          req.session.smsCodeExpiry = expiry;
          
          const twilioService = createTwilioService();
          if (twilioService) {
            await twilioService.sendSMS(admin.twoFA.phoneE164, `Democracy Wins! verification code: ${code}`);
          }
        }
        
        return res.json({ requires2FA: true, method: admin.twoFA.mode });
      }

      req.session.adminId = 'admin';
      res.json({ success: true });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  app.post('/api/admin/verify-2fa', requirePending2FA, async (req, res) => {
    try {
      const { code } = verify2FASchema.parse(req.body);
      const admin = await storage.getAdmin();

      let isValid = false;

      if (admin.twoFA.mode === 'sms') {
        const now = Date.now();
        if (req.session.smsCode && 
            req.session.smsCodeExpiry && 
            now < req.session.smsCodeExpiry &&
            req.session.smsCode === code) {
          isValid = true;
        }
      } else if (admin.twoFA.mode === 'totp' && admin.twoFA.totpSecret) {
        isValid = verifyTOTPCode(admin.twoFA.totpSecret, code);
      }

      if (!isValid) {
        return res.status(401).json({ error: 'Invalid verification code' });
      }

      req.session.adminId = 'admin';
      req.session.pending2FA = false;
      delete req.session.smsCode;
      delete req.session.smsCodeExpiry;

      res.json({ success: true });
    } catch (error) {
      console.error('2FA verification error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  app.post('/api/admin/logout', (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        console.error('Logout error:', err);
      }
      res.json({ success: true });
    });
  });

  // Admin card management
  app.get('/api/admin/cards', requireAuth, async (req, res) => {
    try {
      const cards = await storage.getCards();
      res.json({ cards });
    } catch (error) {
      console.error('Error fetching admin cards:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  app.post('/api/admin/cards', requireAuth, upload.single('file'), async (req, res) => {
    try {
      let cardData: any = req.body;

      if (req.file) {
        // Handle file upload
        const filename = `${Date.now()}-${req.file.originalname}`;
        const finalPath = path.join(process.cwd(), 'client/public/cards', filename);
        await fs.rename(req.file.path, finalPath);
        cardData.filename = filename;
        cardData.id = filename.replace('.png', '');
      }

      const validatedCard = insertCardSchema.parse(cardData);
      const card = await storage.createCard(validatedCard);
      
      res.json({ card });
    } catch (error) {
      console.error('Error creating card:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  app.put('/api/admin/cards/:id', requireAuth, async (req, res) => {
    try {
      const updates = updateCardSchema.parse(req.body);
      const card = await storage.updateCard(req.params.id, updates);
      res.json({ card });
    } catch (error) {
      console.error('Error updating card:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  app.delete('/api/admin/cards/:id', requireAuth, async (req, res) => {
    try {
      await storage.deleteCard(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error('Error deleting card:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Admin resource management
  app.get('/api/admin/resources', requireAuth, async (req, res) => {
    try {
      const resources = await storage.getResources();
      res.json({ resources });
    } catch (error) {
      console.error('Error fetching admin resources:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  app.post('/api/admin/resources', requireAuth, async (req, res) => {
    try {
      const resourceData = insertResourceSchema.parse(req.body);
      const resource = await storage.createResource(resourceData);
      res.json({ resource });
    } catch (error) {
      console.error('Error creating resource:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  app.put('/api/admin/resources/:id', requireAuth, async (req, res) => {
    try {
      const updates = updateResourceSchema.parse(req.body);
      const resource = await storage.updateResource(req.params.id, updates);
      res.json({ resource });
    } catch (error) {
      console.error('Error updating resource:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  app.delete('/api/admin/resources/:id', requireAuth, async (req, res) => {
    try {
      await storage.deleteResource(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error('Error deleting resource:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  app.post('/api/admin/resources/reorder', requireAuth, async (req, res) => {
    try {
      const { resourceIds } = req.body;
      await storage.reorderResources(resourceIds);
      res.json({ success: true });
    } catch (error) {
      console.error('Error reordering resources:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Admin settings
  app.get('/api/admin/settings', requireAuth, async (req, res) => {
    try {
      const settings = await storage.getSettings();
      res.json({ settings });
    } catch (error) {
      console.error('Error fetching settings:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  app.put('/api/admin/settings', requireAuth, async (req, res) => {
    try {
      const updates = adminSettingsSchema.parse(req.body);
      await storage.updateSettings(updates);
      res.json({ success: true });
    } catch (error) {
      console.error('Error updating settings:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  app.post('/api/admin/setup-totp', requireAuth, async (req, res) => {
    try {
      const admin = await storage.getAdmin();
      
      if (admin.twoFA.mode === 'totp' && admin.twoFA.totpSecret) {
        return res.status(400).json({ error: 'TOTP already configured' });
      }

      const secret = generateTOTPSecret();
      const adminEmail = process.env.ADMIN_EMAIL || 'admin@democracywins.com';
      const qrUrl = generateTOTPQRUrl(secret, adminEmail);

      await storage.updateAdmin({
        twoFA: {
          mode: 'totp',
          totpSecret: secret,
        },
      });

      res.json({ qrUrl, secret });
    } catch (error) {
      console.error('Error setting up TOTP:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  app.get('/api/admin/export', requireAuth, async (req, res) => {
    try {
      const { cardsFile, resourcesFile } = await storage.exportBackup();
      res.json({ 
        success: true, 
        files: [
          path.basename(cardsFile),
          path.basename(resourcesFile)
        ]
      });
    } catch (error) {
      console.error('Error exporting backup:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Send push notifications (Admin only)
  app.post('/api/admin/notifications/send', requireAuth, async (req, res) => {
    try {
      const notificationData = sendNotificationSchema.parse(req.body);
      const subscriptions = await storage.getNotificationSubscriptions();
      
      if (subscriptions.length === 0) {
        return res.json({ success: true, sent: 0, message: 'No subscribers found' });
      }

      const payload = JSON.stringify({
        title: notificationData.title,
        body: notificationData.body,
        url: notificationData.url || '/',
        icon: notificationData.icon || '/icons/icon-192x192.png',
      });

      let successCount = 0;
      let failureCount = 0;

      for (const subscription of subscriptions) {
        try {
          await webpush.sendNotification(
            {
              endpoint: subscription.endpoint,
              keys: {
                p256dh: subscription.keys.p256dh,
                auth: subscription.keys.auth,
              },
            },
            payload
          );
          successCount++;
        } catch (error) {
          console.error('Failed to send notification:', error);
          failureCount++;
          
          // Remove invalid subscriptions
          if (error && typeof error === 'object' && 'statusCode' in error) {
            const statusCode = (error as any).statusCode;
            if (statusCode === 404 || statusCode === 410) {
              await storage.removeNotificationSubscription(subscription.id);
            }
          }
        }
      }

      res.json({ 
        success: true, 
        sent: successCount, 
        failed: failureCount,
        total: subscriptions.length 
      });
    } catch (error) {
      console.error('Error sending notifications:', error);
      res.status(500).json({ error: 'Failed to send notifications' });
    }
  });

  // Generate new VAPID keys (Admin only)
  app.post('/api/admin/vapid/generate', requireAuth, async (req, res) => {
    try {
      const vapidKeys = webpush.generateVAPIDKeys();
      res.json({
        publicKey: vapidKeys.publicKey,
        privateKey: vapidKeys.privateKey,
        subject: 'mailto:' + (process.env.ADMIN_EMAIL || 'admin@democracywins.com')
      });
    } catch (error) {
      console.error('Error generating VAPID keys:', error);
      res.status(500).json({ error: 'Failed to generate VAPID keys' });
    }
  });

  // Check auth status
  app.get('/api/admin/auth-status', (req, res) => {
    res.json({ 
      authenticated: !!req.session.adminId,
      pending2FA: !!req.session.pending2FA 
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}

async function initializeAdmin() {
  try {
    const admin = await storage.getAdmin();
    
    // Initialize admin from env vars if not set
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;
    const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;
    
    if (adminEmail && !admin.emailHash) {
      const emailHash = hashEmail(adminEmail);
      let passwordHash = adminPasswordHash;
      
      if (!passwordHash && adminPassword) {
        passwordHash = await hashPassword(adminPassword);
      }
      
      if (passwordHash) {
        await storage.updateAdmin({
          emailHash,
          passwordHash,
          twoFA: {
            mode: process.env.ADMIN_PHONE_E164 ? 'sms' : 'disabled',
            phoneE164: process.env.ADMIN_PHONE_E164,
          },
        });
        
        console.log('Admin account initialized from environment variables');
      }
    }
  } catch (error) {
    console.error('Error initializing admin:', error);
  }
}
