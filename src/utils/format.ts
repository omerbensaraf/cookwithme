import { format, formatDistanceToNow, isToday, isTomorrow, isThisWeek } from 'date-fns';

export function formatSessionTime(date: Date): string {
  if (isToday(date)) return `Today ${format(date, 'h:mm a')}`;
  if (isTomorrow(date)) return `Tomorrow ${format(date, 'h:mm a')}`;
  if (isThisWeek(date)) return format(date, 'EEE h:mm a');
  return format(date, 'MMM d, h:mm a');
}

export function formatRelativeTime(date: Date): string {
  return formatDistanceToNow(date, { addSuffix: true });
}

export function formatParticipants(current: number, max: number): string {
  const pct = (current / max) * 100;
  if (pct >= 100) return 'Full';
  if (pct >= 80) return `${current}/${max} — Almost full!`;
  return `${current}/${max} joined`;
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

export function formatCount(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toString();
}
