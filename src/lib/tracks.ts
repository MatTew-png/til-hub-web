export type TrackId = 'fullstack' | 'ai-automation' | 'enterprise-ba' | 'gamedev-tools';

export interface TrackMeta {
  id: TrackId;
  label: string;
  shortLabel: string;
  badgeClass: string;
  dotClass: string;
}

export const TRACKS: Record<TrackId, TrackMeta> = {
  fullstack: {
    id: 'fullstack',
    label: 'Full-Stack Web & SaaS',
    shortLabel: 'Full-Stack',
    badgeClass:
      'bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:ring-sky-800/70',
    dotClass: 'bg-sky-500',
  },
  'ai-automation': {
    id: 'ai-automation',
    label: 'AI / ML & Automation',
    shortLabel: 'AI & Automation',
    badgeClass:
      'bg-violet-50 text-violet-700 ring-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:ring-violet-800/70',
    dotClass: 'bg-violet-500',
  },
  'enterprise-ba': {
    id: 'enterprise-ba',
    label: 'Enterprise & Business',
    shortLabel: 'Enterprise & BA',
    badgeClass:
      'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800/70',
    dotClass: 'bg-emerald-500',
  },
  'gamedev-tools': {
    id: 'gamedev-tools',
    label: 'Game Dev & Creator Tools',
    shortLabel: 'Game Dev & Tools',
    badgeClass:
      'bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800/70',
    dotClass: 'bg-amber-500',
  },
};

export const TRACK_LIST: TrackMeta[] = Object.values(TRACKS);

export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
