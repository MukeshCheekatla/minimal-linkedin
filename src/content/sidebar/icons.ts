'use strict';
/* Sidebar icons: LinkedIn's own native SVGs (extracted live from the
   signed-in header/aside), embedded as one consistent filled set used
   on every page — no per-page cloning variance. */
window.ML = window.ML || ({} as MLApi);

ML.FALLBACK_SVG = {
  'Home': '<svg xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="m20.714 8.911.286.225v7.514c0 .618 0 1.126-.033 1.539-.035.421-.109.81-.294 1.173a3 3 0 0 1-1.31 1.31c-.365.186-.753.26-1.174.295-.413.034-.921.033-1.539.033H14.5v-6.5h-5V21H7.35c-.618 0-1.126 0-1.538-.033-.422-.035-.81-.109-1.174-.294a3 3 0 0 1-1.31-1.31c-.186-.365-.26-.753-.295-1.174C3 17.776 3 17.268 3 16.65V9.136l.286-.225L12 2.045z"></path></svg>',
  'My Network': '<svg xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" fill-rule="evenodd" d="M8.25 2.5a4.5 4.5 0 0 1 2.69 8.107 6.27 6.27 0 0 1 3.093 3.273 4.5 4.5 0 0 1 1.163-.996 3.5 3.5 0 1 1 4.606 0A4.5 4.5 0 0 1 22 16.75V21H2v-4.75a6.25 6.25 0 0 1 3.559-5.643A4.5 4.5 0 0 1 8.25 2.5m0 9a4.75 4.75 0 0 0-4.75 4.75v3.25H13v-3.25a4.75 4.75 0 0 0-4.75-4.75m9.25 2.25a3 3 0 0 0-3 3v2.75h6v-2.75a3 3 0 0 0-3-3m0-5.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4M8.25 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6" clip-rule="evenodd"></path></svg>',
  'Jobs': '<svg xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" fill-rule="evenodd" d="M13.75 2a3 3 0 0 1 3 3v.5h5.255v11.15c0 .618 0 1.126-.033 1.539-.035.421-.109.81-.294 1.173a3 3 0 0 1-1.31 1.31c-.365.186-.752.26-1.174.295-.412.034-.921.033-1.539.033H6.35c-.618 0-1.126 0-1.538-.033-.422-.035-.81-.109-1.174-.294a3 3 0 0 1-1.31-1.31c-.186-.365-.26-.753-.295-1.174C2 17.776 2 17.268 2 16.65V5.5h5.25V5a3 3 0 0 1 3-3zm6.755 10.595q-.34.197-.729.303c-.405.108-.877.102-1.526.102H5.75c-.65 0-1.12.006-1.526-.102a3 3 0 0 1-.724-.3v4.052c0 .642 0 1.079.028 1.416.027.329.075.497.135.615.144.282.374.512.656.656.118.06.286.108.615.135.337.027.774.028 1.416.028h11.305c.642 0 1.079 0 1.416-.028.329-.027.497-.075.614-.135.283-.144.513-.374.657-.656.06-.118.108-.286.135-.615.027-.337.028-.774.028-1.416zM3.5 9.25c0 .746.006.972.05 1.139a1.5 1.5 0 0 0 1.061 1.06c.167.045.393.051 1.139.051h12.5c.746 0 .972-.006 1.139-.05a1.5 1.5 0 0 0 1.06-1.061c.045-.167.051-.393.051-1.139h.005V7H3.5zm6.75-5.75A1.5 1.5 0 0 0 8.75 5v.5h6.5V5a1.5 1.5 0 0 0-1.5-1.5z" clip-rule="evenodd"></path></svg>',
  'Messaging': '<svg xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M8 8.75a1 1 0 1 1 0 2 1 1 0 0 1 0-2m4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2m4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2"></path><path fill="currentColor" fill-rule="evenodd" d="M13.864 2a8.136 8.136 0 0 1 3.568 15.447L10.25 20.95V17.5h-.5a7.75 7.75 0 0 1 0-15.5zM9.75 3.5a6.25 6.25 0 1 0 0 12.5h2v2.549l5.023-2.45A6.635 6.635 0 0 0 13.864 3.5z" clip-rule="evenodd"></path></svg>',
  'Notifications': '<svg xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" fill-rule="evenodd" d="M12 2.5a6.75 6.75 0 0 1 6.75 6.75v2.365a4.4 4.4 0 0 0 1.29 3.114l.96.96V18h-5.259a3.75 3.75 0 0 1-7.482 0H3v-2.31l.96-.961a4.4 4.4 0 0 0 1.29-3.114V9.25A6.75 6.75 0 0 1 12 2.5M9.765 18a2.25 2.25 0 0 0 4.47 0zM12 4a5.25 5.25 0 0 0-5.25 5.25v2.365a5.9 5.9 0 0 1-1.729 4.174l-.521.522v.189h15v-.19l-.521-.52a5.9 5.9 0 0 1-1.729-4.175V9.25C17.25 6.35 14.9 4 12 4" clip-rule="evenodd"></path></svg>',
  'Connections': '<svg xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" fill-rule="evenodd" d="M8.25 2.5a4.5 4.5 0 0 1 2.69 8.107 6.27 6.27 0 0 1 3.093 3.273 4.5 4.5 0 0 1 1.163-.996 3.5 3.5 0 1 1 4.606 0A4.5 4.5 0 0 1 22 16.75V21H2v-4.75a6.25 6.25 0 0 1 3.559-5.643A4.5 4.5 0 0 1 8.25 2.5m0 9a4.75 4.75 0 0 0-4.75 4.75v3.25H13v-3.25a4.75 4.75 0 0 0-4.75-4.75m9.25 2.25a3 3 0 0 0-3 3v2.75h6v-2.75a3 3 0 0 0-3-3m0-5.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4M8.25 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6" clip-rule="evenodd"></path></svg>',
  'Following & followers': '<svg xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" fill-rule="evenodd" d="M12 2a5.25 5.25 0 0 1 2.94 9.6 7.5 7.5 0 0 1 4.56 6.9V21h-15v-2.5a7.5 7.5 0 0 1 4.559-6.9A5.25 5.25 0 0 1 12 2m0 10.5a6 6 0 0 0-6 6v1h12v-1a6 6 0 0 0-6-6m0-9a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5" clip-rule="evenodd"></path></svg>',
  'Groups': '<svg xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" fill-rule="evenodd" d="M12 4a4 4 0 0 1 2.491 7.128 5.27 5.27 0 0 1 2.382 2.668 4.2 4.2 0 0 1 .875-.706 3.24 3.24 0 0 1-.998-2.34 3.25 3.25 0 0 1 6.5 0c0 .97-.428 1.837-1.102 2.433A4.12 4.12 0 0 1 24 16.625V20H0v-3.375c0-1.5.8-2.813 1.998-3.535A3.24 3.24 0 0 1 1 10.75a3.25 3.25 0 1 1 6.5 0c0 .97-.428 1.837-1.102 2.433.266.175.51.382.728.613a5.27 5.27 0 0 1 2.382-2.668A4 4 0 0 1 12 4M4.125 14A2.625 2.625 0 0 0 1.5 16.625V18.5h5.25v-1.875A2.625 2.625 0 0 0 4.125 14M12 12a3.75 3.75 0 0 0-3.75 3.75v2.75h7.5v-2.75A3.75 3.75 0 0 0 12 12m7.875 2a2.625 2.625 0 0 0-2.625 2.625V18.5h5.25v-1.875A2.625 2.625 0 0 0 19.875 14M4.25 9a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5M20 9a1.75 1.75 0 1 0 0 3.5A1.75 1.75 0 0 0 20 9m-8-3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5" clip-rule="evenodd"></path></svg>',
  'Events': '<svg xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" fill-rule="evenodd" d="M21 16.65c0 .618 0 1.126-.033 1.539-.035.421-.109.81-.294 1.173a3 3 0 0 1-1.31 1.31c-.365.186-.753.26-1.174.295-.413.034-.921.033-1.539.033h-9.3c-.618 0-1.126 0-1.538-.033-.422-.035-.81-.109-1.174-.294a3 3 0 0 1-1.31-1.31c-.186-.365-.26-.753-.295-1.174C3 17.776 3 17.268 3 16.65V4.5h3.5V2H8v2.5h8V2h1.5v2.5H21zM4.5 10v6.65c0 .642 0 1.079.028 1.416.027.329.075.497.135.615.144.282.374.512.656.656.118.06.286.108.615.135.337.027.774.028 1.416.028h9.3c.642 0 1.079 0 1.416-.028.329-.027.497-.075.615-.135.282-.144.512-.374.656-.656.06-.118.108-.286.135-.615.027-.337.028-.774.028-1.416V10zm0-1.5h15V6h-15z" clip-rule="evenodd"></path></svg>',
  'Pages': '<svg xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M11 14.5H8V13h3zm5 0h-3V13h3zM11 11H8V9.5h3zm5 0h-3V9.5h3zm-5-3.5H8V6h3zm5 0h-3V6h3z"></path><path fill="currentColor" fill-rule="evenodd" d="M20 22H4V2h16zM5.5 20.5H9V19a3 3 0 1 1 6 0v1.5h3.5v-17h-13zm6.5-3a1.5 1.5 0 0 0-1.5 1.5v1.5h3V19a1.5 1.5 0 0 0-1.5-1.5" clip-rule="evenodd"></path></svg>',
  'Newsletters': '<svg xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M12 12.5H7V11h5zM14 9H7V7.5h7z"></path><path fill="currentColor" fill-rule="evenodd" d="M18 5h3v13.75A2.25 2.25 0 0 1 18.75 21H7.35c-.618 0-1.126 0-1.538-.033-.422-.035-.81-.109-1.174-.294a3 3 0 0 1-1.31-1.31c-.186-.365-.26-.753-.295-1.174C3 17.776 3 17.268 3 16.65V3h15zM4.5 16.65c0 .642 0 1.079.028 1.416.027.329.075.497.135.615.144.282.374.512.656.656.118.06.286.108.615.135.337.027.774.028 1.416.028h9.28a2.2 2.2 0 0 1-.13-.75V4.5h-12zm13.5 2.1a.75.75 0 0 0 1.5 0V6.5H18z" clip-rule="evenodd"></path></svg>',
  'Saved items': '<svg xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true" viewBox="0 0 16 16" width="24" height="24"><path fill="currentColor" d="M11.226 1.002q.221.003.406.018c.255.02.52.067.776.198a2 2 0 0 1 .874.874c.131.257.178.521.198.776.02.246.02.545.02.882v11.492L8 12.347l-5.5 2.895V3.75c0-.337 0-.636.02-.882.02-.255.067-.52.198-.776a2 2 0 0 1 .874-.874c.257-.131.521-.178.776-.198C4.614 1 4.912 1 5.25 1h5.5z"></path></svg>',
  'Me': '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" fill="currentColor" stroke="none"/><path d="M4 21c1-4.5 4-6.5 8-6.5s7 2 8 6.5z" fill="currentColor" stroke="none"/></svg>'
};

ML.iconAnchor = function (label: string, href: string, sourceSvg: SVGElement | null): HTMLAnchorElement {
  var a = document.createElement('a');
  a.href = href;
  a.setAttribute('data-tip', label);
  a.setAttribute('aria-label', label);
  if (sourceSvg) {
    var clone = sourceSvg.cloneNode(true) as SVGElement;
    clone.removeAttribute('id');
    a.appendChild(clone);
  } else {
    a.innerHTML = ML.FALLBACK_SVG[label] || '';
  }
  return a;
};

ML.asideIconSvg = function (aside: HTMLElement | null, label: string): SVGElement | null {
  if (!aside) return null;
  var links = aside.querySelectorAll('a');
  for (var i = 0; i < links.length; i++) {
    if ((links[i].textContent || '').indexOf(label) > -1) {
      var svg = links[i].querySelector<SVGElement>('svg');
      if (svg) return svg;
    }
  }
  return null;
};