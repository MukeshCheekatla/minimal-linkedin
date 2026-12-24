'use strict';
/* Settings storage: chrome.storage.sync load + live watch. */
window.ML = window.ML || ({} as MLApi);

ML.loadSettings = function (onDone?: () => void): void {
  try {
    if (typeof chrome === 'undefined' || !chrome.storage || !chrome.storage.sync) {
      if (onDone) onDone();
      return;
    }
    chrome.storage.sync.get(ML.DEFAULTS as unknown as { [key: string]: unknown }, function (items: { [key: string]: unknown }) {
      try {
        if (chrome.runtime && chrome.runtime.lastError) { if (onDone) onDone(); return; }
        ML.settings = Object.assign({}, ML.DEFAULTS, items || {});
      } catch (e) { /* noop */ }
      if (onDone) onDone();
    });
  } catch (e) { if (onDone) onDone(); }
};

ML.watchSettings = function (onChange: () => void): void {
  try {
    if (typeof chrome === 'undefined' || !chrome.storage || !chrome.storage.onChanged) return;
    chrome.storage.onChanged.addListener(function (changes: { [key: string]: chrome.storage.StorageChange }, area: string) {
      if (area !== 'sync') return;
      var changed = false;
      Object.keys(changes).forEach(function (k: string) {
        if (k in ML.DEFAULTS) {
          var key = k as keyof Settings;
          ML.settings[key] = (changes[k].newValue !== undefined ? changes[k].newValue : ML.DEFAULTS[key]) as never;
          changed = true;
        }
      });
      if (changed) onChange();
    });
  } catch (e) { /* noop */ }
};
