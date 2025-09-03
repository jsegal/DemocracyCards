export function getUserId(): string {
  // Check localStorage first
  let userId = localStorage.getItem('dw:uid');
  
  if (!userId) {
    // Generate new UUID-like ID
    userId = 'user_' + crypto.randomUUID();
    localStorage.setItem('dw:uid', userId);
    
    // Also set cookie for server-side access
    document.cookie = `dw_uid=${userId}; Max-Age=${365 * 24 * 60 * 60}; Path=/; SameSite=Lax`;
  }
  
  return userId;
}

export function getLocalDate(): string {
  return new Date().toISOString().split('T')[0];
}

export function markCardSeen(cardId: string, date?: string): void {
  const dateKey = date || getLocalDate();
  const historyKey = `dw:history:${dateKey}`;
  localStorage.setItem(historyKey, cardId);
}

export function getSeenCard(date: string): string | null {
  const historyKey = `dw:history:${date}`;
  return localStorage.getItem(historyKey);
}

export function getCardHistory(): Array<{ date: string; cardId: string }> {
  const history: Array<{ date: string; cardId: string }> = [];
  
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith('dw:history:')) {
      const date = key.replace('dw:history:', '');
      const cardId = localStorage.getItem(key);
      if (cardId) {
        history.push({ date, cardId });
      }
    }
  }
  
  // Sort by date descending (newest first)
  return history.sort((a, b) => b.date.localeCompare(a.date));
}

export function hasSeenTodaysCard(): boolean {
  const today = getLocalDate();
  const lastSeenDate = localStorage.getItem('dw:lastSeenDate');
  return lastSeenDate === today;
}

export function markTodaysCardSeen(): void {
  const today = getLocalDate();
  localStorage.setItem('dw:lastSeenDate', today);
}
