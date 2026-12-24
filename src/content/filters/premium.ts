'use strict';
/* Premium / For Business upsell cluster in the header. */
window.ML = window.ML || ({} as MLApi);

ML.scanHeader = function (): void {
  if (!ML.settings.hidePremium) return;
  var header = document.querySelector<HTMLElement>('header');
  if (!header) return;
  var a = header.querySelector('a[href*="/premium/"]');
  if (a) {
    var node: HTMLElement = a as HTMLElement;
    for (var i = 0; i < 5; i++) {
      var p = node.parentElement;
      if (!p) break;
      var r = p.getBoundingClientRect();
      if (r.width > 340) break;
      if (r.height <= 64) node = p as HTMLElement;
    }
    if (!node.hasAttribute('data-ml-header-hidden')) ML.hideEl(node, 'ml-header-hidden');
  }
  var fb = header.querySelector('button[aria-label="For Business"]');
  if (fb) {
    var li = fb.closest ? (fb.closest('li') || fb) : fb;
    if (!li.hasAttribute('data-ml-header-hidden')) ML.hideEl(li, 'ml-header-hidden');
  }
};

ML.hideSkipLinks = function (): void {
  var headers = document.querySelectorAll('header');
  for (var h = 0; h < headers.length; h++) {
    var btns = headers[h].querySelectorAll('button,a');
    for (var i = 0; i < btns.length; i++) {
      var text = (btns[i].textContent || '').trim();
      if (text.indexOf('Skip to') === 0 && !btns[i].hasAttribute('data-ml-skip-hidden')) {
        ML.hideEl(btns[i], 'ml-skip-hidden');
      }
    }
  }
  var footLinks = document.querySelectorAll('a[href*="about.linkedin.com"],a[href*="/legal/privacy"],a[href*="/ad/start/"],a[href*="/mobile/"]');
  if (footLinks.length >= 3) {
    var node: HTMLElement = footLinks[0] as HTMLElement;
    for (var d = 0; d < 6; d++) {
      var p = node.parentElement;
      if (!p) break;
      node = p as HTMLElement;
      if (node.querySelectorAll('a[href*="about.linkedin.com"],a[href*="/legal/privacy"]').length >= 1 && node.getBoundingClientRect().width < 400) break;
    }
    if (!node.hasAttribute('data-ml-skip-hidden')) ML.hideEl(node, 'ml-skip-hidden');
  }
};
