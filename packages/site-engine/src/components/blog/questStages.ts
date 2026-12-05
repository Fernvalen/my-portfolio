export type GrowthStage =
  | 'side-quest'
  | 'grinding'
  | 'dungeon-run'
  | 'boss-fight'
  | 'legendary-loot';

export type EntryType = 'case-study' | 'thought';

export interface StageConfig {
  label: string;
  icon: string;
  summary: string;
}

export const STAGE_ORDER: GrowthStage[] = [
  'side-quest',
  'grinding',
  'dungeon-run',
  'boss-fight',
  'legendary-loot',
];

export const STAGE_META: Record<GrowthStage, StageConfig> = {
  'side-quest': {
    label: 'Side Quest',
    icon: '✦',
    summary: 'Quick sparks & TILs',
  },
  grinding: {
    label: 'Grinding',
    icon: '⚔️',
    summary: 'Iterative notes & reps',
  },
  'dungeon-run': {
    label: 'Dungeon Run',
    icon: '🧭',
    summary: 'Deep technical spikes',
  },
  'boss-fight': {
    label: 'Boss Fight',
    icon: '🔥',
    summary: 'High-stakes challenges',
  },
  'legendary-loot': {
    label: 'Legendary Loot',
    icon: '🏆',
    summary: 'Proven ROI & playbooks',
  },
};

export const ENTRY_TYPE_LABELS: Record<EntryType, string> = {
  'case-study': 'Case Study',
  thought: 'Thought Stream',
};
