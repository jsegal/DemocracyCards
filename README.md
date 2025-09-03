# Democracy Wins! 

A mobile-first PWA that delivers daily democracy action cards to inspire civic engagement.

## Features

- **Daily Card Rotation**: Personalized democracy action cards that change daily
- **Mobile-First Design**: Optimized for mobile with responsive desktop support
- **Social Sharing**: Share cards with Web Share API and social platform integration
- **Card Archive**: View previously seen cards in a beautiful grid layout
- **Resource Library**: Curated democracy resources with descriptions and tags
- **Admin Panel**: Secure admin interface for content management
- **PWA Support**: Installable app with offline capabilities
- **Dark/Light Theme**: Automatic theme switching with user preference

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   # Required for admin access
   ADMIN_EMAIL=admin@democracywins.com
   ADMIN_PASSWORD=your-secure-password
   
   # Optional: SMS 2FA via Twilio
   TWILIO_ACCOUNT_SID=your-twilio-sid
   TWILIO_AUTH_TOKEN=your-twilio-token
   TWILIO_FROM_NUMBER=+1234567890
   ADMIN_PHONE_E164=+1234567890
   
   # Optional: Analytics
   CF_ANALYTICS_TOKEN=your-cloudflare-token
   
   # Optional: Push notifications
   VAPID_PUBLIC_KEY=your-vapid-public-key
   VAPID_PRIVATE_KEY=your-vapid-private-key
   
   # Optional: Feedback email
   FEEDBACK_EMAIL=feedback@democracywins.com
   ```

3. **Upload democracy cards:**
   - Create `/client/public/cards/` directory
   - Upload PNG card images (e.g., `vote-early.png`, `register-friends.png`)
   - Use the admin panel to configure card metadata

4. **Start the application:**
   ```bash
   npm run dev
   ```

5. **Access the app:**
   - User app: http://localhost:5000
   - Admin panel: http://localhost:5000/admin

## Card Management

Democracy cards are PNG images stored in `/client/public/cards/`. Each card needs:

- **Filename**: Descriptive name (e.g., `register-three-friends.png`)
- **Alt Text**: Accessibility description
- **Status**: `active`, `draft`, or `archived`
- **Go-Live Date**: Optional future date when card becomes available

## User Experience

- **Deterministic Rotation**: Each user sees a consistent daily card based on their anonymous ID
- **Local Storage**: Card history stored locally for archive functionality
- **Share Features**: Copy links, download images, share to social platforms
- **Offline Support**: Core pages cached for offline viewing

## Admin Features

- **Card CRUD**: Upload, edit, delete, and manage card status
- **Resource Management**: Add democracy resources with drag-to-reorder
- **2FA Security**: SMS (via Twilio) or TOTP authentication
- **Backup Export**: JSON export of all data to `/backups/`
- **Settings**: Configure push notifications, analytics, and share templates

## Architecture

- **Frontend**: React + TypeScript + Tailwind CSS + shadcn/ui
- **Backend**: Express.js with session-based authentication
- **Storage**: In-memory with JSON backup exports
- **Routing**: wouter for client-side routing
- **State**: React Query for server state, localStorage for user data
- **Animations**: Framer Motion with reduced-motion support

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `ADMIN_EMAIL` | Yes | Admin login email |
| `ADMIN_PASSWORD` | Yes* | Admin password (*or use ADMIN_PASSWORD_HASH) |
| `ADMIN_PASSWORD_HASH` | Yes* | Bcrypt hash of admin password |
| `ADMIN_PHONE_E164` | No | Admin phone for SMS 2FA |
| `TWILIO_ACCOUNT_SID` | No | Twilio SMS service |
| `TWILIO_AUTH_TOKEN` | No | Twilio auth token |
| `TWILIO_FROM_NUMBER` | No | Twilio sender number |
| `CF_ANALYTICS_TOKEN` | No | Cloudflare Web Analytics |
| `VAPID_PUBLIC_KEY` | No | Web Push notifications |
| `VAPID_PRIVATE_KEY` | No | Web Push private key |
| `FEEDBACK_EMAIL` | No | Feedback form destination |
| `SESSION_SECRET` | No | Session encryption (auto-generated) |

## Legal Pages

The app includes template legal pages:

- **Privacy Policy**: Explains minimal data collection and anonymous tracking
- **Terms & Disclaimer**: Civic education disclaimer and terms of use
- **About**: Mission statement and how-it-works explanation

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test on mobile and desktop
5. Submit a pull request

## License

MIT License - see LICENSE file for details

---

**Democracy Wins!** - Empowering civic engagement through daily action 🗳️
