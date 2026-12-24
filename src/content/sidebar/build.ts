'use strict';
/* Sidebar assembly: logo-free icon rail (header logo stays visible).
   Home is the first icon. Our own node, deduped by id. Clicks delegate
   to LinkedIn's original buttons/anchors (SPA navigation, no reload). */
window.ML = window.ML || ({} as MLApi);

ML.applyAvatar = function (anchor: HTMLElement): void {
  if (anchor.querySelector('img')) {
    try {
      var existing = anchor.querySelector<HTMLImageElement>('img');
      if (existing) sessionStorage.setItem('ml-avatar-src', existing.currentSrc || existing.src);
    } catch (e) { /* noop */ }
    return;
  }
  var img: HTMLImageElement | null = null;
  var btns = document.querySelectorAll<HTMLElement>('header button, header a');
  for (var i = 0; i < btns.length; i++) {
    var al = btns[i].getAttribute('aria-label') || '';
    if (!al || al.indexOf('Me') === 0) {
      img = btns[i].querySelector<HTMLImageElement>('img');
      if (img) break;
    }
  }
  if (!img) {
    var aside = document.querySelector<HTMLElement>('aside[aria-label="Sidebar"]');
    if (aside) {
      var imgs = aside.querySelectorAll<HTMLImageElement>('img[alt]');
      for (var j = 0; j < imgs.length; j++) {
        if ((imgs[j].getAttribute('alt') || '').trim()) { img = imgs[j]; break; }
      }
    }
  }
  if (img) {
    try { sessionStorage.setItem('ml-avatar-src', img.currentSrc || img.src); } catch (e) { /* noop */ }
    anchor.innerHTML = '';
    anchor.appendChild(img.cloneNode(true));
    return;
  }
  try {
    var cached = sessionStorage.getItem('ml-avatar-src');
    if (cached) {
      var im = document.createElement('img');
      im.alt = 'Me';
      im.src = cached;
      anchor.innerHTML = '';
      anchor.appendChild(im);
    }
  } catch (e) { /* noop */ }
};

ML.upgradeAvatar = function (sb: HTMLElement): void {
  var av = sb.querySelector('.ml-sb-avatar');
  if (av) ML.applyAvatar(av as HTMLElement);
};

ML.syncActive = function (sb: HTMLElement): void {
  var path = location.pathname;
  var best: HTMLElement | null = null;
  var bestLen = -1;
  var anchors = sb.querySelectorAll('a');
  for (var i = 0; i < anchors.length; i++) {
    var a = anchors[i] as HTMLAnchorElement;
    if (a.classList.contains('ml-sb-avatar')) continue;
    var hrefPath = '';
    try { hrefPath = new URL(a.href).pathname; } catch (e) { hrefPath = ''; }
    var hrefNoSlash = hrefPath.replace(/\/$/, '');
    var pathNoSlash = path.replace(/\/$/, '');
    var matches = !!hrefPath && (path.indexOf(hrefPath) === 0 || pathNoSlash === hrefNoSlash || (hrefPath === '/groups/my-groups/' && path.indexOf('/groups/') === 0));
    if (matches && hrefPath.length > bestLen) {
      best = a;
      bestLen = hrefPath.length;
    }
  }
  for (var j = 0; j < anchors.length; j++) {
    if (anchors[j] === best) anchors[j].classList.add('ml-sb-active');
    else anchors[j].classList.remove('ml-sb-active');
  }
};

ML.syncBadges = function (sb: HTMLElement): void {
  function countFor(prefix: string): number {
    var header = document.querySelector('header');
    if (!header) return 0;
    var btns = header.querySelectorAll('button,a');
    for (var i = 0; i < btns.length; i++) {
      var al = btns[i].getAttribute('aria-label') || '';
      if (al.indexOf(prefix) === 0) {
        var m = al.match(/(\d+)\+?\s+new notification/);
        if (m) return parseInt(m[1], 10);
      }
    }
    return 0;
  }
  function setBadge(label: string, cls: string, show: boolean, text: string): void {
    var a = sb.querySelector('a[aria-label="' + label + '"]');
    if (!a) return;
    var badge = a.querySelector('.' + cls);
    if (!show) { if (badge) badge.remove(); return; }
    if (!badge) {
      badge = document.createElement('span');
      badge.className = cls;
      a.appendChild(badge);
    }
    if (badge.textContent !== text) badge.textContent = text;
  }
  setBadge('Home', 'ml-sb-dot', countFor('Home') > 0, '');
  var notif = countFor('Notifications');
  setBadge('Notifications', 'ml-sb-badge', notif > 0, String(notif));
};

ML.buildSidebar = function (): void {
  if (!ML.settings.leftSidebar) return;
  var existing = document.getElementById('ml-sidebar');
  if (existing) {
    ML.syncActive(existing as HTMLElement);
    ML.syncBadges(existing as HTMLElement);
    ML.upgradeAvatar(existing as HTMLElement);
    return;
  }
  var header = document.querySelector<HTMLElement>('header');
  var nav = ML.findMainNav(header);
  var aside = document.querySelector<HTMLElement>('aside[aria-label="Sidebar"]');
  var sb = document.createElement('div');
  sb.id = 'ml-sidebar';
  var items: Array<[string, string]> = [
    ['Home', 'https://www.linkedin.com/feed/'],
    ['My Network', 'https://www.linkedin.com/mynetwork/'],
    ['Jobs', 'https://www.linkedin.com/jobs/'],
    ['Messaging', 'https://www.linkedin.com/messaging/'],
    ['Notifications', 'https://www.linkedin.com/notifications/']
  ];
  var sources = nav ? nav.querySelectorAll<HTMLElement>('button,a') : ({} as NodeListOf<HTMLElement>);
  for (var i = 0; i < items.length; i++) {
    var label = items[i][0];
    var srcBtn: HTMLElement | null = null;
    for (var j = 0; j < sources.length; j++) {
      var al = sources[j].getAttribute('aria-label') || '';
      if (al.indexOf(label) === 0) { srcBtn = sources[j]; break; }
    }
    var anchor = ML.iconAnchor(label, items[i][1], null);
    if (srcBtn && srcBtn.getAttribute('aria-current')) anchor.className = 'ml-sb-active';
    sb.appendChild(anchor);
  }
  var sep = document.createElement('div');
  sep.className = 'ml-sb-sep';
  sb.appendChild(sep);
  var net = ML.networkItems(aside);
  for (var n = 0; n < net.length; n++) {
    var na = ML.iconAnchor(net[n].label, net[n].href, null);
    if (net[n].tip !== net[n].label) na.setAttribute('data-tip', net[n].tip);
    sb.appendChild(na);
  }
  var spacer = document.createElement('div');
  spacer.className = 'ml-sb-spacer';
  sb.appendChild(spacer);
  var meBtn: HTMLElement | null = null;
  for (var k = 0; k < sources.length; k++) {
    if (!sources[k].getAttribute('aria-label') && sources[k].querySelector('figure,img')) { meBtn = sources[k]; break; }
  }
  var meA = ML.iconAnchor('Me', 'https://www.linkedin.com/in/me/', null);
  meA.className = 'ml-sb-avatar';
  var fig = meBtn ? meBtn.querySelector('figure,img,svg') : null;
  if (fig && !meA.querySelector('img')) {
    meA.innerHTML = '';
    meA.appendChild(fig.cloneNode(true));
  }
  ML.applyAvatar(meA);
  sb.appendChild(meA);
  if (!sb.hasAttribute('data-ml-bound')) {
    sb.setAttribute('data-ml-bound', '1');
    sb.addEventListener('click', function (ev: Event) {
      var t = ev.target as HTMLElement;
      var a = t && t.closest ? t.closest('a') : null;
      if (!a || !sb.contains(a)) return;
      ev.stopPropagation();
      var label2 = a.getAttribute('aria-label') || '';
      if (label2 === 'Messaging') {
        ev.preventDefault();
        if (ML.pageType() !== 'messaging') location.href = a.href;
        return;
      }
      if (label2 === 'Me') {
        ev.preventDefault();
        var navMe = ML.findMainNav(document.querySelector<HTMLElement>('header'));
        if (navMe) {
          var navEl: HTMLElement = navMe;
          var meBtns = navMe.querySelectorAll<HTMLElement>('button,a');
          for (var mi = 0; mi < meBtns.length; mi++) {
            var mal = meBtns[mi].getAttribute('aria-label') || '';
            if ((!mal || mal.indexOf('Me') === 0) && meBtns[mi].querySelector('figure,img')) {
              var prevDisplay = navEl.style.display;
              navEl.style.display = 'block';
              meBtns[mi].click();
              window.setTimeout(function () { navEl.style.display = prevDisplay; }, 600);
              return;
            }
          }
        }
        try {
          history.pushState({}, '', a.href);
          window.dispatchEvent(new PopStateEvent('popstate', { state: {} }));
        } catch (e) { location.href = a.href; }
        return;
      }
      var header2 = document.querySelector<HTMLElement>('header');
      var nav2 = ML.findMainNav(header2);
      if (nav2) {
        var btns = nav2.querySelectorAll<HTMLElement>('button,a');
        for (var i2 = 0; i2 < btns.length; i2++) {
          var al2 = btns[i2].getAttribute('aria-label') || '';
          var hit = label2 === 'Me' ? (!al2 && !!btns[i2].querySelector('figure,img')) : al2.indexOf(label2) === 0;
          if (hit) { ev.preventDefault(); btns[i2].click(); return; }
        }
      }
      var aside2 = document.querySelector<HTMLElement>('aside[aria-label="Sidebar"]');
      if (aside2) {
        var links = aside2.querySelectorAll<HTMLElement>('a');
        for (var j2 = 0; j2 < links.length; j2++) {
          if (label2 !== 'Groups' && (links[j2].textContent || '').indexOf(label2) > -1) { ev.preventDefault(); links[j2].click(); return; }
        }
      }
      // Groups: LinkedIn's client router 404s /groups/ (even via its own
      // anchors); force a full document load, which renders the listing.
      if (label2 === 'Groups') { ev.preventDefault(); location.href = a.href; return; }
      // No original element to click: route SPA-style via pushState.
      ev.preventDefault();
      try {
        history.pushState({}, '', a.href);
        window.dispatchEvent(new PopStateEvent('popstate', { state: {} }));
      } catch (e) {
        location.href = a.href;
      }
    });
  }
  document.body.appendChild(sb);
  ML.syncActive(sb);
  ML.syncBadges(sb);
};

ML.teardownSidebar = function (): void {
  var sb = document.getElementById('ml-sidebar');
  if (sb) sb.remove();
};
