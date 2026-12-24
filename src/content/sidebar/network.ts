'use strict';
/* Network section data: REAL hrefs extracted from LinkedIn's own sidebar
   anchors when present (no invented URLs), verified fallbacks otherwise.
   Counts only when the page exposes the Manage-my-network list. */
window.ML = window.ML || ({} as MLApi);

ML.networkItems = function (aside: HTMLElement | null): Array<{ label: string; href: string; tip: string }> {
  var defs: Array<[string, string]> = [
    ['Connections', 'https://www.linkedin.com/mynetwork/invite-connect/connections/'],
    ['Following & followers', 'https://www.linkedin.com/mynetwork/network-manager/people-follow/?filterType=member'],
    ['Groups', 'https://www.linkedin.com/groups/'],
    ['Events', 'https://www.linkedin.com/events/'],
    ['Pages', 'https://www.linkedin.com/mynetwork/network-manager/company/'],
    ['Newsletters', 'https://www.linkedin.com/mynetwork/network-manager/newsletters/'],
    ['Saved items', 'https://www.linkedin.com/my-items/saved-posts/']
  ];
  function realHref(label: string, fallback: string): string {
    if (label === 'Groups') return 'https://www.linkedin.com/groups/'; // SPA-safe: my-groups only works as a full-load redirect
    if (!aside) return fallback;
    var links = aside.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      if ((links[i].textContent || '').indexOf(label) > -1 && links[i].href) return links[i].href;
    }
    return fallback;
  }
  function countFor(label: string): string {
    if (!aside || (aside.textContent || '').indexOf('Manage my network') === -1) return '';
    var links = aside.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      var text = (links[i].textContent || '').trim();
      if (text.indexOf(label) === 0) {
        var rest = text.slice(label.length);
        var digits = '';
        for (var c = 0; c < rest.length; c++) {
          var ch = rest.charAt(c);
          if ((ch >= '0' && ch <= '9') || ch === ',') digits += ch;
          else if (digits) break;
        }
        return digits;
      }
    }
    return '';
  }
  var out: Array<{ label: string; href: string; tip: string }> = [];
  for (var d = 0; d < defs.length; d++) {
    var label = defs[d][0];
    var count = countFor(label);
    out.push({
      label: label,
      href: realHref(label, defs[d][1]),
      tip: count ? label + ' ' + count : label
    });
  }
  return out;
};
