'use strict';
/* DOM observation: re-assert dataset/style synchronously on every
   mutation (LinkedIn strips them on route changes), debounced tick,
   SPA popstate tick, interval safety tick. */
window.ML = window.ML || ({} as MLApi);

ML.initObservers = function (tick: () => void, applyAll: () => void): void {
  if (window.MutationObserver && document.documentElement) {
    var pending = false;
    var obs = new MutationObserver(function () {
      ML.syncDataset();
      ML.renderStyle();
      ML.updatePageAttr();
      if (pending) return;
      pending = true;
      window.setTimeout(function () { pending = false; tick(); }, 250);
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
  }
  window.setInterval(tick, 1500);
  window.addEventListener('popstate', function () { tick(); });
  applyAll();
};
