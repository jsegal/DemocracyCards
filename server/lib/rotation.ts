import crypto from 'crypto';
import { Card } from '@shared/schema';

export function getDailyCard(userId: string, cards: Card[], localDate: string, timezone?: string): Card | null {
  // Filter eligible cards
  const today = new Date().toISOString().split('T')[0];
  const eligibleCards = cards.filter(card => 
    card.status === 'active' && 
    (!card.goLive || card.goLive <= today)
  );

  if (eligibleCards.length === 0) {
    return null;
  }

  // Generate deterministic seed based on userId + date
  const seed = crypto.createHash('sha256')
    .update(`${userId}-${localDate}`)
    .digest('hex');
  
  // Convert hex to number and get index
  const seedNum = parseInt(seed.substring(0, 8), 16);
  const index = seedNum % eligibleCards.length;
  
  return eligibleCards[index];
}

export function getLocalDateString(timezone?: string): string {
  const date = new Date();
  if (timezone) {
    // Convert to local timezone
    const utc = date.getTime() + (date.getTimezoneOffset() * 60000);
    const targetTime = new Date(utc + (getTimezoneOffset(timezone) * 60000));
    return targetTime.toISOString().split('T')[0];
  }
  return date.toISOString().split('T')[0];
}

function getTimezoneOffset(timezone: string): number {
  // Simple timezone offset mapping - in production, use a proper timezone library
  const offsets: Record<string, number> = {
    'EST': -5 * 3600000,
    'CST': -6 * 3600000,
    'MST': -7 * 3600000,
    'PST': -8 * 3600000,
    'UTC': 0,
  };
  return offsets[timezone] || 0;
}
