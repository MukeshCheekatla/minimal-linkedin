'use strict';
/* Constants: default settings + shared IDs. Single source of truth. */
window.ML = window.ML || ({} as MLApi);
ML.DEFAULTS = {
  leftSidebar: true,
  hideRightRail: true,
  hideSponsored: true,
  hideSuggested: true,
  hidePremium: true
};
ML.settings = Object.assign({}, ML.DEFAULTS);
ML.STYLE_ID = 'minimal-linkedin-style';
