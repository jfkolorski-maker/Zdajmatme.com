import { CONSENT_KEY, CONSENT_VERSION } from "@/lib/consent";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "";
// With a Tag Manager container the GA4 and Google Ads tags live in the container,
// so the direct gtag.js loading below is switched off to avoid counting everything twice.
const GADS_ID = GTM_ID ? "" : process.env.NEXT_PUBLIC_GADS_ID || "";
const GA4_ID = GTM_ID ? "" : process.env.NEXT_PUBLIC_GA4_ID || "";
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";

/**
 * Prior blocking: nothing from Google or Meta is downloaded until the visitor
 * agrees in the cookie banner. Consent Mode v2 defaults are "denied";
 * the Google Tag Manager container (NEXT_PUBLIC_GTM_ID) or, without it, gtag.js
 * loads after consent to analytics (GA4) or marketing (Google Ads),
 * the Meta Pixel only after consent to marketing.
 * window.zmApplyConsent(analytics, marketing) is called by the banner and,
 * on later visits, right here from the stored choice (see src/lib/consent.ts).
 */
export function AdsScripts() {
  if (!GTM_ID && !GADS_ID && !GA4_ID && !META_PIXEL_ID) return null;
  const js = `(function(){
var K=${JSON.stringify(CONSENT_KEY)},V=${CONSENT_VERSION},GT=${JSON.stringify(GTM_ID)},GA=${JSON.stringify(GA4_ID)},AW=${JSON.stringify(GADS_ID)},PX=${JSON.stringify(META_PIXEL_ID)};
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
function g(b){return b?'granted':'denied';}
window.zmApplyConsent=function(a,m){
gtag('consent','update',{analytics_storage:g(a),ad_storage:g(m),ad_user_data:g(m),ad_personalization:g(m)});
if(GT&&(a||m)&&!window.__zmGT){window.__zmGT=1;dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var t=document.createElement('script');t.async=true;t.src='https://www.googletagmanager.com/gtm.js?id='+encodeURIComponent(GT);document.head.appendChild(t);}
if(((GA&&a)||(AW&&m))&&!window.__zmG){window.__zmG=1;var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+(GA&&a?GA:AW);document.head.appendChild(s);gtag('js',new Date());}
if(window.__zmG){if(GA&&a&&!window.__zmGA){window.__zmGA=1;gtag('config',GA);}if(AW&&m&&!window.__zmAW){window.__zmAW=1;gtag('config',AW);}}
if(PX){if(m){if(!window.fbq){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',PX);fbq('track','PageView');}else{fbq('consent','grant');}}else if(window.fbq){fbq('consent','revoke');}}
};
var a=false,m=false;try{var r=localStorage.getItem(K);if(r==='granted'){a=m=true;}else if(r&&r!=='denied'){var o=JSON.parse(r);if(o&&o.v===V){a=o.analytics===true;m=o.marketing===true;}}}catch(e){}
if(a||m)window.zmApplyConsent(a,m);
})();`;
  // Plain inline script so the consent defaults exist before anything else can call gtag.
  return <script id="zm-consent" dangerouslySetInnerHTML={{ __html: js }} />;
}
