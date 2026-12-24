/* Shared types (script-style globals for classic content scripts).
   This file is type-only: it compiles to an empty JS file and is
   intentionally not referenced by manifest.json. */
interface Settings {
  leftSidebar: boolean;
  hideRightRail: boolean;
  hideSponsored: boolean;
  hideSuggested: boolean;
  hidePremium: boolean;
}

type PageType = 'feed' | 'jobs' | 'network' | 'notifications' | 'search' | 'messaging' | 'groups' | 'profile' | 'other';

interface MLApi {
  DEFAULTS: Settings;
  settings: Settings;
  STYLE_ID: string;
  loadSettings: (onDone?: () => void) => void;
  watchSettings: (onChange: () => void) => void;
  pageType: () => PageType;
  updatePageAttr: () => PageType;
  primarySection: () => HTMLElement | null;
  hideEl: (el: Element | null, kind: string, value?: string) => void;
  clearHidden: (kind: string) => void;
  findMainNav: (header: HTMLElement | null) => HTMLElement | null;
  buildCss: () => string;
  renderStyle: () => void;
  syncDataset: () => void;
  buildSidebar: () => void;
  initObservers: (tick: () => void, applyAll: () => void) => void;
  upgradeAvatar: (sb: HTMLElement) => void;
  applyAvatar: (anchor: HTMLElement) => void;
  syncActive: (sb: HTMLElement) => void;
  syncBadges: (sb: HTMLElement) => void;
  hideSkipLinks: () => void;
  hideCardForLink: (link: Element, maxH: number, maxW: number, kind: string) => void;
  scanCentrePromos: () => void;
  teardownSidebar: () => void;
  scanPosts: () => void;
  scanHeader: () => void;
  FALLBACK_SVG: Record<string, string>;
  iconAnchor: (label: string, href: string, sourceSvg: SVGElement | null) => HTMLAnchorElement;
  asideIconSvg: (aside: HTMLElement | null, label: string) => SVGElement | null;
  networkItems: (aside: HTMLElement | null) => Array<{ label: string; href: string; tip: string }>;
}

interface MinimalLinkedInApi {
  DEFAULTS: Settings;
  getSettings: () => Settings;
  setSettings: (s: Partial<Settings>) => void;
  scanNow: () => void;
}

declare const ML: MLApi;

interface Window {
  ML: MLApi;
  MinimalLinkedIn?: MinimalLinkedInApi;
}
