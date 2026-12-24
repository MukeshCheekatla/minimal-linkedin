'use strict';
/* Composition root: tick loop, settings wiring, bootstrap.
   Load order (manifest): constants -> lib -> content -> index. */
window.ML = window.ML || ({} as MLApi);

function tick(): void {
  try {
    ML.syncDataset();
    ML.renderStyle();
    ML.updatePageAttr();
    if (ML.pageType() === 'messaging') {
      if (ML.settings.leftSidebar) ML.buildSidebar();
      ML.hideSkipLinks();
      return;
    }
    if (ML.settings.leftSidebar) ML.buildSidebar(); else ML.teardownSidebar();
    ML.scanPosts();
    ML.scanHeader();
    ML.scanCentrePromos();
  } catch (e) { /* never break LinkedIn because of us */ }
}

function applyAll(): void {
  try {
    if (!document.documentElement) return;
    ML.syncDataset();
    ML.updatePageAttr();
    ML.renderStyle();
    ML.clearHidden('ml-post-hidden');
    ML.clearHidden('ml-header-hidden');
    ML.clearHidden('ml-skip-hidden');
    ML.clearHidden('ml-centre-promo-hidden');
    ML.clearHidden('ml-dock-hidden');
    tick();
  } catch (e) { /* noop */ }
}

applyAll();
ML.loadSettings(applyAll);
ML.watchSettings(applyAll);

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function () { ML.initObservers(tick, applyAll); });
} else {
  ML.initObservers(tick, applyAll);
}

window.MinimalLinkedIn = {
  DEFAULTS: ML.DEFAULTS,
  getSettings: function (): Settings { return Object.assign({}, ML.settings); },
  setSettings: function (s: Partial<Settings>): void {
    ML.settings = Object.assign({}, ML.DEFAULTS, s || {});
    applyAll();
  },
  scanNow: tick
};
