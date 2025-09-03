export function getLocalDateString(timezone?: string): string {
  const date = new Date();
  
  if (timezone) {
    try {
      return new Intl.DateTimeFormat('en-CA', { timeZone: timezone }).format(date);
    } catch {
      // Fallback to UTC if timezone is invalid
      return date.toISOString().split('T')[0];
    }
  }
  
  return date.toISOString().split('T')[0];
}

export function getTimezone(): string {
  return Intl.DateTimeFormat().resolvedOptions().timeZone;
}

export function formatDisplayDate(dateString: string): string {
  const date = new Date(dateString + 'T00:00:00');
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function getTimezoneOffset(): number {
  return new Date().getTimezoneOffset();
}
