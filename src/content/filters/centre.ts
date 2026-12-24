'use strict';
/* Centre-column promo cards:
   - Network: "Wind down with a puzzle" card, Premium "People who viewed
     your profile" blurred-profiles card
   - Feed: "Recommended for you" people card
   - Profile: "Explore Premium" upsell card */
window.ML = window.ML || ({} as MLApi);

ML.scanCentrePromos = function (): void {
  var page = ML.pageType();
  if (page !== 'network' && page !== 'profile' && page !== 'feed') return;
  var heads = document.querySelectorAll<HTMLElement>('h2,h3');
  for (var i = 0; i < heads.length; i++) {
    var t = (heads[i].innerText || '').trim();
    if (page === 'network' && ML.settings.hideRightRail && t.indexOf('Wind down with a puzzle') === 0) {
      ML.hideCardForLink(heads[i], 450, 900, 'ml-centre-promo-hidden');
    } else if (page === 'feed' && ML.settings.hideSuggested && t === 'Recommended for you') {
      ML.hideCardForLink(heads[i], 450, 900, 'ml-centre-promo-hidden');
    }
  }
  if (ML.settings.hidePremium) {
    var section = ML.primarySection();
    if (section) {
      var ps = section.querySelectorAll('p');
      for (var j = 0; j < ps.length; j++) {
        if ((ps[j].textContent || '').trim() === 'People who viewed your profile') {
          ML.hideCardForLink(ps[j], 450, 900, 'ml-centre-promo-hidden');
          break;
        }
      }
      var exp = section.querySelectorAll('a,span,button,div');
      for (var k = 0; k < exp.length; k++) {
        var own = '';
        for (var cn = 0; cn < exp[k].childNodes.length; cn++) {
          if (exp[k].childNodes[cn].nodeType === 3) own += exp[k].childNodes[cn].textContent;
        }
        if (own.trim() === 'Explore Premium') {
          ML.hideCardForLink(exp[k], 450, 900, 'ml-centre-promo-hidden');
          break;
        }
      }
    }
  }
};
