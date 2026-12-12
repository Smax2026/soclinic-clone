// Shared between the inline <head> script (which runs before React) and the cookie banner.
export const CONSENT_KEY = "so-cookie-consent";
// Ask again after about six months so a choice doesn't stand indefinitely.
export const CONSENT_MAX_AGE_MS = 182 * 24 * 60 * 60 * 1000;

const GTM_SRC = "https://www.googletagmanager.com/gtm.js?id=GTM-WHNCLWRN";

// Defines the Google tag loader and runs it straight away for returning visitors who accepted.
// The tag itself is never requested until there is a stored acceptance or the Accept button is clicked.
export const analyticsBootstrap = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.soLoadAnalytics = function () {
  if (window.soAnalyticsLoaded) return;
  window.soAnalyticsLoaded = true;
  gtag('js', new Date());
  var s = document.createElement('script');
  s.async = true;
  s.src = ${JSON.stringify(GTM_SRC)};
  document.head.appendChild(s);
};
try {
  var soConsent = JSON.parse(localStorage.getItem(${JSON.stringify(CONSENT_KEY)}));
  if (soConsent && soConsent.choice === 'accepted' && Date.now() - soConsent.at < ${CONSENT_MAX_AGE_MS}) window.soLoadAnalytics();
} catch (e) {}`;
