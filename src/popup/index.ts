'use strict';
/* Popup wiring. DEFAULTS duplicated from src/constants/index.ts
   (popup is a separate document; keep the two in sync). */
const DEFAULTS: Settings = {
  leftSidebar: true,
  hideRightRail: true,
  hideSponsored: true,
  hideSuggested: true,
  hidePremium: true
};
const toggles: HTMLInputElement[] = Array.prototype.slice.call(
  document.querySelectorAll('input[data-key]')
) as HTMLInputElement[];
const notLinkedin = document.getElementById('not-linkedin');

function applyToUi(settings: Settings): void {
  toggles.forEach(function (el: HTMLInputElement) {
    const key = el.dataset.key as keyof Settings;
    el.checked = settings[key] !== undefined ? !!settings[key] : !!DEFAULTS[key];
  });
}

function save(patch: Partial<Settings>): void {
  try { chrome.storage.sync.set(patch as unknown as { [key: string]: unknown }); } catch (e) { /* popup without extension APIs */ }
}

chrome.storage.sync.get(DEFAULTS as unknown as { [key: string]: unknown }, function (items: { [key: string]: unknown }) {
  if (chrome.runtime && chrome.runtime.lastError) { applyToUi(DEFAULTS); return; }
  applyToUi(Object.assign({}, DEFAULTS, items || {}));
});

toggles.forEach(function (el: HTMLInputElement) {
  el.addEventListener('change', function () {
    const patch: Partial<Settings> = {};
    patch[el.dataset.key as keyof Settings] = el.checked;
    save(patch);
  });
});

const resetBtn = document.getElementById('reset');
if (resetBtn) {
  resetBtn.addEventListener('click', function () {
    try {
      chrome.storage.sync.remove(Object.keys(DEFAULTS), function () { applyToUi(DEFAULTS); });
    } catch (e) { applyToUi(DEFAULTS); }
  });
}

try {
  chrome.tabs.query({ active: true, currentWindow: true }, function (tabs: chrome.tabs.Tab[]) {
    const url = tabs && tabs[0] ? (tabs[0].url || '') : '';
    if (url.indexOf('linkedin.com') === -1 && notLinkedin) {
      notLinkedin.hidden = false;
    }
  });
} catch (e) { /* ignore */ }
