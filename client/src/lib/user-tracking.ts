export function getUserId(): string {
  // Check localStorage first
  let userId = localStorage.getItem('dw:uid');
  
  if (!userId) {
    // Generate new UUID-like ID
    userId = 'user_' + crypto.randomUUID();
    localStorage.setItem('dw:uid', userId);
    
    // Also set cookie for server-side access
    document.cookie = `dw_uid=${userId}; Max-Age=${365 * 24 * 60 * 60}; Path=/; SameSite=Lax`;
    
    // Prepopulate with some previous cards for new users
    prepopulateArchive(userId);
  }
  
  return userId;
}

function prepopulateArchive(userId: string): void {
  // Add some previous days' cards so the archive isn't empty
  const today = new Date();
  const cardsToAdd = [
    { daysAgo: 1, cardId: 'card-12' },
    { daysAgo: 2, cardId: 'card-8' },
    { daysAgo: 3, cardId: 'card-23' },
    { daysAgo: 4, cardId: 'card-15' },
    { daysAgo: 5, cardId: 'card-31' },
    { daysAgo: 6, cardId: 'card-7' },
    { daysAgo: 7, cardId: 'card-19' }
  ];
  
  cardsToAdd.forEach(({ daysAgo, cardId }) => {
    const date = new Date(today);
    date.setDate(date.getDate() - daysAgo);
    const dateStr = date.toISOString().split('T')[0];
    
    // Mark this card as seen on that date
    const historyKey = `dw:history:${dateStr}`;
    localStorage.setItem(historyKey, cardId);
  });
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
  
  // If no history exists, prepopulate it for a better first experience
  if (history.length === 0) {
    prepopulateArchive('existing-user');
    // Re-scan after prepopulation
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
