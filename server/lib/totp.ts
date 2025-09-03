import crypto from 'crypto';
import base32 from 'base32';

export function generateTOTPSecret(): string {
  return base32.encode(crypto.randomBytes(20)).replace(/=/g, '');
}

export function generateTOTPCode(secret: string, window = 0): string {
  const epoch = Math.round(Date.now() / 1000.0);
  const time = Math.floor(epoch / 30) + window;
  
  const buffer = Buffer.alloc(8);
  buffer.writeUInt32BE(Math.floor(time / 0x100000000), 0);
  buffer.writeUInt32BE(time & 0xffffffff, 4);
  
  const secretBuffer = Buffer.from(base32.decode(secret));
  const hmac = crypto.createHmac('sha1', secretBuffer);
  hmac.update(buffer);
  const digest = hmac.digest();
  
  const offset = digest[digest.length - 1] & 0xf;
  const code = ((digest[offset] & 0x7f) << 24) |
               ((digest[offset + 1] & 0xff) << 16) |
               ((digest[offset + 2] & 0xff) << 8) |
               (digest[offset + 3] & 0xff);
  
  return (code % 1000000).toString().padStart(6, '0');
}

export function verifyTOTPCode(secret: string, token: string): boolean {
  // Check current window and ±1 window for clock drift
  for (let window = -1; window <= 1; window++) {
    if (generateTOTPCode(secret, window) === token) {
      return true;
    }
  }
  return false;
}

export function generateTOTPQRUrl(secret: string, email: string, issuer = 'Democracy Wins!'): string {
  const label = encodeURIComponent(`${issuer}:${email}`);
  const params = new URLSearchParams({
    secret,
    issuer,
  });
  return `otpauth://totp/${label}?${params}`;
}
