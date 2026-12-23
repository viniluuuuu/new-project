export type SuitMode = 'iron-spider' | 'mark-lxxxv';

export interface SuitThemeConfig {
  id: SuitMode;
  label: string;
  shortLabel: string;
  primary: string;
  secondary: string;
  accent: string;
  primaryHex: number;
  secondaryHex: number;
  accentHex: number;
  coreReactorHex: number;
  waldoHex: number;
  glowName: string;
  mood: string;
}

export const SUIT_THEMES: Record<SuitMode, SuitThemeConfig> = {
  'iron-spider': {
    id: 'iron-spider',
    label: 'IRON SPIDER',
    shortLabel: 'IRON SPIDER',
    primary: '#EF4444',
    secondary: '#F97316',
    accent: '#FACC15',
    primaryHex: 0xef4444,
    secondaryHex: 0xf97316,
    accentHex: 0xfacc15,
    coreReactorHex: 0xfacc15,
    waldoHex: 0xf97316,
    glowName: 'Crimson, Ember & Solar Gold',
    mood: 'Stark-Parker Nanotech Suit',
  },
  'mark-lxxxv': {
    id: 'mark-lxxxv',
    label: 'MARK LXXXV',
    shortLabel: 'MARK LXXXV',
    primary: '#F97316',
    secondary: '#FACC15',
    accent: '#EF4444',
    primaryHex: 0xf97316,
    secondaryHex: 0xfacc15,
    accentHex: 0xef4444,
    coreReactorHex: 0xfacc15,
    waldoHex: 0xef4444,
    glowName: 'Ember Orange & Solar Gold',
    mood: 'Tony Stark Mark LXXXV Armor',
  },
};

export function getSuitTheme(mode: SuitMode): SuitThemeConfig {
  return SUIT_THEMES[mode];
}

export function getNextSuitMode(mode: SuitMode): SuitMode {
  return mode === 'iron-spider' ? 'mark-lxxxv' : 'iron-spider';
}

export interface TelemetryDatum {
  key: string;
  label: string;
  value: string;
}

export const TOP_TELEMETRY_METRICS: TelemetryDatum[] = [
  { key: 'jarvis_os', label: 'J.A.R.V.I.S. OS', value: 'ONLINE' },
  { key: 'web_fluid', label: 'WEB-FLUID', value: '98%' },
  { key: 'arc_reactor', label: 'ARC REACTOR', value: '98%' },
  { key: 'tracking_events', label: 'TRACKING EVENTS', value: '300+' },
  { key: 'react_components', label: 'REACT COMPONENTS', value: '50+' },
  { key: 'power_bi', label: 'POWER BI DASHBOARDS', value: '15+' },
  { key: 'adobe_analytics', label: 'ADOBE ANALYTICS', value: 'LEARNING' },
];
