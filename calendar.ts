import { config } from '../data/config';
import type { DiscoveryStatus } from '../data/types';

export const isPreview = () => config.previewMode || (typeof location !== 'undefined' && location.hash === '#preview');

/** Highest unlocked day (0 = nothing yet, 31 = everything). */
export function currentAvailableDay(now = new Date()): number {
  if (isPreview()) return config.totalDays;
  if (config.currentAvailableDay != null) return config.currentAvailableDay;
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: config.timezone, year: 'numeric', month: '2-digit', day: '2-digit' })
    .formatToParts(now).reduce<Record<string, string>>((a, p) => ((a[p.type] = p.value), a), {});
  const [sy, sm] = config.adventStartDate.split('-').map(Number);
  const y = +parts.year, m = +parts.month, d = +parts.day;
  if (y > sy || (y === sy && m > sm)) return config.totalDays;
  if (y < sy || m < sm) return 0;
  return Math.min(d, config.totalDays);
}

export function statusOf(day: number, avail: number, discovered: Record<number, string>): DiscoveryStatus {
  if (day > avail) return 'locked';
  return discovered[day] ? 'discovered' : 'available';
}

export const todayISO = () => new Intl.DateTimeFormat('en-CA', { timeZone: config.timezone }).format(new Date());
