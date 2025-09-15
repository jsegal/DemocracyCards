# Democracy Wins! - Civic Engagement PWA

## Overview

Democracy Wins! is a mobile-first Progressive Web App (PWA) that delivers daily democracy action cards to inspire civic engagement. The application provides personalized card rotation, social sharing capabilities, and curated democracy resources. It features a secure admin interface for content management and supports both mobile and desktop experiences.

## User Preferences

Preferred communication style: Simple, everyday language.

### Image Generation Guidelines

All editorial blog header images must follow these requirements:

**Image Size & Quality**
- Optimal size: 3200×1600 pixels
- Minimum acceptable: 1920×1000 pixels
- Format: WebP, target 500–800 KB after compression

**Composition**
- Keep main subjects centered within the middle 40–60% of the frame for safe cropping.
- Ensure center-safe composition for both desktop (wide crop) and mobile (square crop).
- Do not crop faces or cut off people awkwardly.
- Use aspect ratio 16:9, 3:2, or 2:1, with extra vertical space for flexible cropping.

**Style & Tone**
- Show real people engaged in the civic action described.
- People should appear natural, diverse in age, ethnicity, and gender.
- Atmosphere should be hopeful, uplifting, and human-centered.
- Use natural light, warm tones, and approachable, authentic expressions.

**Text & Signs**
- If signs or text are shown, make them look handwritten, casual, and realistic, not printed perfectly.
- Do not include gibberish or typos.
- If the action doesn't require text, omit it completely.

**Avoid**
- Overly bright or over-processed images (template already adjusts contrast/brightness).
- Cluttered backgrounds.
- Unrealistic or distorted human features.
- Cropped or incomplete people.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **State Management**: TanStack Query for server state and React hooks for local state
- **Animation**: Framer Motion for smooth transitions and user interactions
- **PWA Features**: Service worker for offline capabilities, web app manifest for installability

### Backend Architecture
- **Framework**: Express.js with TypeScript for API server
- **Session Management**: Express-session with in-memory storage for admin authentication
- **Authentication**: Email/password with bcrypt hashing, optional 2FA via SMS (Twilio) or TOTP
- **Data Storage**: Custom memory storage implementation with JSON backup capabilities
- **File Upload**: Multer for handling card image uploads (PNG format only)
- **Card Rotation**: Deterministic algorithm using crypto hashing for daily personalized card selection

### Data Storage Solutions
- **Primary Storage**: In-memory storage with structured data models for cards, resources, settings, and admin data
- **File Storage**: Static PNG images stored in `/client/public/cards/` directory
- **Backup System**: JSON exports stored in `/backups/` directory for data persistence
- **User Tracking**: Browser localStorage for user ID generation and card viewing history

### Authentication and Authorization
- **Admin-Only Access**: Single admin account with email/password authentication
- **Two-Factor Authentication**: Optional SMS via Twilio or TOTP with QR code enrollment
- **Session Security**: HTTP-only cookies with CSRF protection and secure flags in production
- **Rate Limiting**: Custom middleware for login attempt protection

### External Service Integrations
- **SMS Service**: Twilio for 2FA SMS delivery (optional)
- **Analytics**: Cloudflare Web Analytics for privacy-friendly tracking (optional)
- **Push Notifications**: VAPID keys for browser push notifications (optional)
- **Social Sharing**: Web Share API with fallback to custom share menu for multiple platforms

### Blog System
- **Individual Blog Posts**: Complete blog post pages with routing like `/blog/activism-by-artwork`, `/blog/stick-up-for-your-rights`, and `/blog/shine-bright-blue-dot`
- **Content Structure**: Full-featured articles with hero images, comprehensive sections, and practical information
- **BlogPostTemplate Component**: Reusable template system standardizing hero images, navigation, typography, and mobile optimization
- **Navigation Integration**: Blog accessible via mobile navigation icon and proper cross-linking between posts
- **Mobile Optimization**: Custom blog icon in bottom navigation for prominent mobile access

#### Blog Content Guidelines & Structure

**Template Components:**
- Hero Image (mobile-optimized, brightened with filters)
- Navigation (back to blog at top and bottom)
- Article Header with title, hook, and description
- Content sections (comprehensive, actionable)

**Content Structure:**

1. **Title**
   - Punchy, memorable phrasing
   - Strategic line breaks for impact (avoid single words alone)
   - Action-oriented

2. **Hook Paragraph**
   - Compelling opening that grabs attention immediately
   - Personal/relatable angle that draws readers in
   - Sets up the "why this matters" premise

3. **Description Paragraph**
   - Explains the concept and value proposition
   - Connects to broader democratic/civic engagement themes
   - Transitions into practical content

4. **Main Content Sections** (5-8 sections typically):
   - **Why it works/matters** - the psychology/impact
   - **Getting started** - practical first steps
   - **Specific how-to guidance** - detailed instructions
   - **Tools/resources** - where to get supplies, platforms to use
   - **Examples** - concrete templates, scripts, captions
   - **Building community** - how to involve others
   - **Measuring impact** - signs of success
   - **Call to action** - immediate next steps

5. **Content Principles:**
   - **Practical and actionable** - readers can implement immediately
   - **Permission-based approaches** - legal, sustainable methods
   - **Community building focus** - turning individual action into collective power
   - **Empowering tone** - you can make a difference
   - **Specific examples** - concrete templates and scripts
   - **Democratic values** - tie back to strengthening democracy

*This structure creates comprehensive, inspiring posts that transform individual frustration into collective civic action! Add two to three relevant editorial images in the blog sections that help build visual interest.*

## External Dependencies

### Core Dependencies
- **Database**: Uses Drizzle ORM configuration but currently implements custom memory storage
- **UI Components**: Radix UI primitives via shadcn/ui for accessible component foundation
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Date Handling**: date-fns for date manipulation and formatting

### Optional Services
- **Twilio**: SMS delivery for two-factor authentication
- **Cloudflare Analytics**: Privacy-focused web analytics
- **VAPID**: Web push notification service

### Development Tools
- **TypeScript**: Full type safety across frontend, backend, and shared schemas
- **ESBuild**: Fast bundling for production builds
- **Tailwind CSS**: Utility-first styling with design system variables
- **Vite**: Development server and build tool with hot module replacement