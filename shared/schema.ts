import { z } from "zod";

export const cardSchema = z.object({
  id: z.string(),
  filename: z.string(),
  title: z.string().optional(),
  alt: z.string(),
  status: z.enum(['active', 'draft', 'archived']),
  goLive: z.string().optional(), // ISO date
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const resourceSchema = z.object({
  id: z.string(),
  url: z.string().url(),
  label: z.string(),
  description: z.string(),
  tags: z.array(z.string()).optional(),
  order: z.number(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const settingsSchema = z.object({
  siteTitle: z.string().default('Democracy Wins!'),
  enablePush: z.boolean().default(false),
  analytics: z.object({
    cloudflareToken: z.string().optional(),
  }).optional(),
  captionTemplate: z.string().default(
    "Today's #DemocracyWins action: {title}.\nDo one small thing to strengthen democracy. 💪\n{permalink}\n#Vote #CivicAction #Democracy"
  ),
});

export const notificationSubscriptionSchema = z.object({
  id: z.string(),
  endpoint: z.string(),
  keys: z.object({
    p256dh: z.string(),
    auth: z.string(),
  }),
  createdAt: z.string(),
});

export const adminSchema = z.object({
  emailHash: z.string(),
  passwordHash: z.string(),
  twoFA: z.object({
    mode: z.enum(['sms', 'totp', 'disabled']),
    phoneE164: z.string().optional(),
    totpSecret: z.string().optional(),
  }),
});

export const appStateSchema = z.object({
  version: z.number(),
  cards: z.array(cardSchema),
  resources: z.array(resourceSchema),
  settings: settingsSchema,
  admin: adminSchema,
  notificationSubscriptions: z.array(notificationSubscriptionSchema).default([]),
});

export const sessionDataSchema = z.object({
  pending2FA: z.boolean().optional(),
  phone: z.string().optional(),
  smsCode: z.string().optional(),
  smsCodeExpiry: z.number().optional(),
});

// Insert schemas
export const insertCardSchema = cardSchema.omit({ createdAt: true, updatedAt: true });
export const updateCardSchema = insertCardSchema.partial().omit({ id: true });

export const insertResourceSchema = resourceSchema.omit({ createdAt: true, updatedAt: true });
export const updateResourceSchema = insertResourceSchema.partial().omit({ id: true });

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const verify2FASchema = z.object({
  code: z.string().length(6),
});

export const adminSettingsSchema = z.object({
  enablePush: z.boolean().optional(),
  cloudflareToken: z.string().optional(),
  captionTemplate: z.string().optional(),
});

export const insertNotificationSubscriptionSchema = notificationSubscriptionSchema.omit({ createdAt: true });

export const sendNotificationSchema = z.object({
  title: z.string().min(1).max(100),
  body: z.string().min(1).max(200),
  url: z.string().optional(),
  icon: z.string().optional(),
});

// Types
export type Card = z.infer<typeof cardSchema>;
export type Resource = z.infer<typeof resourceSchema>;
export type Settings = z.infer<typeof settingsSchema>;
export type Admin = z.infer<typeof adminSchema>;
export type AppState = z.infer<typeof appStateSchema>;
export type SessionData = z.infer<typeof sessionDataSchema>;
export type NotificationSubscription = z.infer<typeof notificationSubscriptionSchema>;

export type InsertCard = z.infer<typeof insertCardSchema>;
export type UpdateCard = z.infer<typeof updateCardSchema>;
export type InsertResource = z.infer<typeof insertResourceSchema>;
export type UpdateResource = z.infer<typeof updateResourceSchema>;
export type LoginRequest = z.infer<typeof loginSchema>;
export type Verify2FARequest = z.infer<typeof verify2FASchema>;
export type AdminSettingsUpdate = z.infer<typeof adminSettingsSchema>;
export type InsertNotificationSubscription = z.infer<typeof insertNotificationSubscriptionSchema>;
export type SendNotificationRequest = z.infer<typeof sendNotificationSchema>;
