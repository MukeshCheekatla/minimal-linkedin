'use strict';
/* Feed post filtering: sponsored + suggested-preamble posts. */
window.ML = window.ML || ({} as MLApi);

function isPost(el: HTMLElement): boolean {
  if (el.querySelector('[aria-label^="Reaction button"]')) return true;
  var h = el.querySelector('h2');
  return !!h && (h.innerText || '').trim() === 'Feed post';
}

function postHideReason(el: HTMLElement): string | null {
  var text = (el.innerText || '').trim();
  if (!text) return null;
  if (ML.settings.hideSponsored) {
    var head = text.slice(0, 320);
    if (head.indexOf('Promoted') > -1 || head.indexOf('Sponsored') > -1) return 'sponsored';
  }
  if (ML.settings.hideSuggested) {
    var pre = text.slice(0, 140).toLowerCase();
    var pats = ['followed by', 'commented', 'new comment', 'liked this', 'likes this',
                'reacted to this', 'shared this', 'celebrates this', 'supports this',
                'loves this', 'finds this insightful', 'finds this funny',
                'found this helpful', 'suggested for you', 'is following'];
    for (var i = 0; i < pats.length; i++) {
      if (pre.indexOf(pats[i]) > -1) return 'suggested';
    }
  }
  return null;
}

ML.scanPosts = function (): void {
  if (!ML.settings.hideSponsored && !ML.settings.hideSuggested) return;
  var section = ML.primarySection();
  if (!section) return;
  var items = section.querySelectorAll<HTMLElement>('[role="listitem"]');
  for (var i = 0; i < items.length; i++) {
    var el = items[i];
    if (el.hasAttribute('data-ml-post-hidden')) continue;
    if (!isPost(el)) continue;
    var reason = postHideReason(el);
    if (reason) ML.hideEl(el, 'ml-post-hidden', reason);
  }
};
