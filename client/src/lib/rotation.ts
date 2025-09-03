import { Card } from "@shared/schema";

export function createCardHash(userId: string, date: string): string {
  // Simple hash function for client-side preview
  // Server does the actual deterministic selection
  let hash = 0;
  const input = `${userId}-${date}`;
  
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  
  return Math.abs(hash).toString();
}

export function getEligibleCards(cards: Card[], date: string): Card[] {
  return cards.filter(card => 
    card.status === 'active' && 
    (!card.goLive || card.goLive <= date)
  );
}

export function predictDailyCard(userId: string, cards: Card[], date: string): Card | null {
  const eligibleCards = getEligibleCards(cards, date);
  
  if (eligibleCards.length === 0) {
    return null;
  }

  const hash = createCardHash(userId, date);
  const index = parseInt(hash) % eligibleCards.length;
  return eligibleCards[index];
}
