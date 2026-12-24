'use strict';
/* Small shared helpers. No state, no side effects. */
window.ML = window.ML || ({} as MLApi);

ML.pageType = function (): PageType {
  var p = location.pathname;
  if (p.indexOf('/feed') === 0) return 'feed';
  if (p.indexOf('/jobs') === 0) return 'jobs';
  if (p.indexOf('/mynetwork') === 0) return 'network';
  if (p.indexOf('/notifications') === 0) return 'notifications';
  if (p.indexOf('/search') === 0) return 'search';
  if (p.indexOf('/messaging') === 0) return 'messaging';
  if (p.indexOf('/groups') === 0) return 'groups';
  if (p.indexOf('/in/') === 0) return 'profile';
  return 'other';
};

ML.updatePageAttr = function (): PageType {
  var t = ML.pageType();
  try { document.documentElement.dataset.mlPage = t; } catch (e) { /* noop */ }
  return t;
};

ML.primarySection = function (): HTMLElement | null {
  return document.querySelector<HTMLElement>('section[aria-label="Primary content"]');
};

ML.hideEl = function (el: Element | null, kind: string, value?: string): void {
  if (!el) return;
  el.setAttribute('data-' + kind, value || '1');
  (el as HTMLElement).style.display = 'none';
};

ML.clearHidden = function (kind: string): void {
  var els = document.querySelectorAll('[data-' + kind + ']');
  for (var i = 0; i < els.length; i++) {
    (els[i] as HTMLElement).style.display = '';
    els[i].removeAttribute('data-' + kind);
  }
};

ML.findMainNav = function (header: HTMLElement | null): HTMLElement | null {
  if (!header) return null;
  var navs = header.querySelectorAll('nav');
  for (var i = 0; i < navs.length; i++) {
    if (navs[i].querySelector('[aria-label^="Home"]')) return navs[i];
  }
  return navs[0] || null;
};

ML.hideCardForLink = function (link: Element, maxH: number, maxW: number, kind: string): void {
  if (link.closest && link.closest('[data-' + kind + ']')) return;
  var node: HTMLElement = link as HTMLElement;
  var accepted: HTMLElement | null = null;
  for (var d = 0; d < 7; d++) {
    var p = node.parentElement;
    if (!p) break;
    var r = p.getBoundingClientRect();
    if (r.height === 0 || r.height > maxH || r.width > maxW) break;
    node = p as HTMLElement;
    accepted = node;
  }
  if (accepted && !accepted.hasAttribute('data-' + kind)) ML.hideEl(accepted, kind);
};
