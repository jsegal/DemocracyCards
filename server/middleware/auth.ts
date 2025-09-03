import { Request, Response, NextFunction } from 'express';

declare module 'express-session' {
  interface SessionData {
    adminId?: string;
    pending2FA?: boolean;
    smsCode?: string;
    smsCodeExpiry?: number;
  }
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.adminId) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  
  if (req.session.pending2FA) {
    return res.status(401).json({ error: '2FA verification required' });
  }
  
  next();
}

export function requirePending2FA(req: Request, res: Response, next: NextFunction) {
  if (!req.session.pending2FA) {
    return res.status(400).json({ error: 'No pending 2FA verification' });
  }
  
  next();
}
