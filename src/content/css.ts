'use strict';
/* All CSS in one place. Static rules only: no background-colour changes,
   no body padding (that caused horizontal scrolling), no width tricks.
   Sidebar is the same 72px icon rail on every page. */
window.ML = window.ML || ({} as MLApi);

ML.buildCss = function (): string {
  var css: string[] = [];
  css.push('html[data-ml-hide-left="true"] header{margin-left:72px!important}');
  // Glass top bar everywhere: fully transparent + blur over scrolling
  // content (exactly how Groups already looked). No white tint.
  // Groups header is already fixed natively; SPA pages get fixed here.
  css.push('html[data-ml-hide-left="true"] header{background:transparent!important;backdrop-filter:blur(8px)}');
  // ONE header treatment for all pages (Groups native state, applied everywhere):
  css.push('html[data-ml-hide-left="true"] header{position:fixed!important;top:0!important;left:72px!important;right:0!important;margin-left:0!important;height:42px!important;z-index:1100!important}');
  css.push('html[data-ml-hide-left="true"]:not([data-ml-page="groups"]):not([data-ml-page="messaging"]) main#workspace{position:fixed!important;top:0!important;left:72px!important;right:0!important;bottom:0!important;margin-top:0!important;padding-top:42px!important}');
  css.push('html[data-ml-hide-left="true"] header div:has([role="search"]){background:transparent!important}');
  css.push('html[data-ml-hide-left="true"] header [role="search"] input{background:#fff!important;border-radius:999px!important}');
  css.push('html.theme--mercado-dark[data-ml-hide-left="true"] header [role="search"] input{background:rgb(38 38 38)!important}');
  css.push('html[data-ml-page="groups"] .scaffold-layout-toolbar--is-fixed{display:none!important}');
  css.push('html[data-ml-hide-left="true"] header nav{display:none!important}');
  css.push('html[data-ml-hide-left="true"] header svg[id^="linkedin-bug"]{visibility:hidden!important}');
  css.push('html[data-ml-page="messaging"]:has(#ml-sidebar) body{padding-left:72px!important;box-sizing:border-box!important;width:100%!important}');
  css.push('html[data-ml-page="messaging"] header{display:none!important}');
  css.push('#ml-sidebar{position:fixed;left:0;top:0;width:72px;height:100vh;z-index:1200;display:flex;flex-direction:column;align-items:center;padding:12px 0;gap:4px;box-sizing:border-box}');
  css.push('#ml-sidebar a{position:relative;display:flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:12px;color:inherit;text-decoration:none;flex:none}');
  css.push('#ml-sidebar a::after{content:attr(data-tip);position:absolute;left:calc(100% + 10px);top:50%;transform:translateY(-50%);background:#222;color:#fff;padding:5px 9px;border-radius:6px;font-size:13px;line-height:1.2;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .12s ease}');
  css.push('#ml-sidebar a:hover::after,#ml-sidebar a:focus-visible::after{opacity:1}');
  css.push('#ml-sidebar a:hover{background:color-mix(in srgb,currentColor 8%,transparent)}');
  css.push('#ml-sidebar a.ml-sb-active{background:color-mix(in srgb,currentColor 8%,transparent)}');
  css.push('#ml-sidebar svg{width:24px;height:24px}');
  css.push('#ml-sidebar .ml-sb-logo{margin-bottom:8px}');
  css.push('#ml-sidebar .ml-sb-logo svg{width:34px;height:34px}');
  css.push('#ml-sidebar .ml-sb-logo-fallback{background:#0a66c2;color:#fff;font-weight:700;font-size:19px;line-height:34px;width:34px;height:34px;border-radius:7px;text-align:center}');
  css.push('#ml-sidebar .ml-sb-sep{border-top:1px solid color-mix(in srgb,currentColor 12%,transparent);width:32px;margin:8px 0}');
  css.push('#ml-sidebar .ml-sb-spacer{flex:1}');
  css.push('#ml-sidebar figure{margin:0;line-height:0}');
  css.push('#ml-sidebar img{width:32px;height:32px;border-radius:50%;object-fit:cover}');
  css.push('#ml-sidebar .ml-sb-badge{position:absolute;top:6px;right:6px;min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:#cb112d;color:#fff;font-size:11px;font-weight:600;display:flex;align-items:center;justify-content:center;box-sizing:border-box}');
  css.push('#ml-sidebar .ml-sb-dot{position:absolute;top:8px;right:8px;width:8px;height:8px;border-radius:50%;background:#cb112d}');
  // Rails + footer block (About / Accessibility / ... / copyright) hidden everywhere
  css.push('html[data-ml-hide-right="true"] aside[aria-label="Aside"]{display:none!important}');
  css.push('html[data-ml-hide-right="true"][data-ml-page="groups"] aside[aria-label="Group info section"]{display:none!important}');
  css.push('html[data-ml-hide-left="true"]:not([data-ml-page="jobs"]):not([data-ml-page="network"]):not([data-ml-page="search"]) aside[aria-label="Sidebar"]{display:none!important}');
  css.push('html[data-ml-hide-right="true"] main#workspace footer{display:none!important}');
  css.push('html[data-ml-hide-right="true"] aside a[href*="about.linkedin.com"],html[data-ml-hide-right="true"] aside a[href*="/accessibility"],html[data-ml-hide-right="true"] aside a[href*="/help/linkedin/"],html[data-ml-hide-right="true"] aside a[href*="/ad/start/"],html[data-ml-hide-right="true"] aside a[href*="/mobile/"]{display:none!important}');
  // Centre the primary column when the right rail is hidden
  css.push('html[data-ml-hide-right="true"] main#workspace>div>div:has(>section[aria-label="Primary content"]){display:flex!important;flex-wrap:wrap!important;justify-content:center!important;column-gap:24px!important}');
  css.push('html[data-ml-hide-right="true"] main#workspace>div>div:has(>section[aria-label="Primary content"])>section[aria-label="Primary content"]{flex:0 1 792px!important;min-width:0!important;width:100%!important}');
  css.push('html[data-ml-page="feed"] main#workspace>div>div:has(>section[aria-label="Primary content"])>section[aria-label="Primary content"],html[data-ml-page="notifications"] main#workspace>div>div:has(>section[aria-label="Primary content"])>section[aria-label="Primary content"]{flex-basis:700px!important}');
  return css.join(String.fromCharCode(10));
};

ML.renderStyle = function (): void {
  var style = document.getElementById(ML.STYLE_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = ML.STYLE_ID;
    (document.head || document.documentElement).appendChild(style);
  }
  var css = ML.buildCss();
  if (style.textContent !== css) style.textContent = css;
};

ML.syncDataset = function (): void {
  var d = document.documentElement.dataset;
  d.mlHideRight = ML.settings.hideRightRail ? 'true' : 'false';
  d.mlHideLeft = ML.settings.leftSidebar ? 'true' : 'false';
};
