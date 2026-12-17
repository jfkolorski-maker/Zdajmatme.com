import { CONSENT_KEY, CONSENT_VERSION } from "@/lib/consent";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "";
// With a Tag Manager container the GA4 and Google Ads tags live in the container,
// so the direct gtag.js loading below is switched off to avoid counting everything twice.
const GADS_ID = GTM_ID ? "" : process.env.NEXT_PUBLIC_GADS_ID || "";
const GA4_ID = GTM_ID ? "" : process.env.NEXT_PUBLIC_GA4_ID || "";
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID || "";

/**
 * Google Consent Mode v2 – advanced mode (requested by the Google Ads agency):
 * the Google Tag Manager container (NEXT_PUBLIC_GTM_ID) – or, without it, gtag.js for GA4 / Google Ads –
 * loads right away, BEFORE the cookie choice, with every consent signal "denied" by default.
 * While denied, Google tags set no cookies and send only cookieless pings, so Google can still
 * model conversions of visitors who close the banner or choose "Tylko niezbędne".
 * The banner choice (and, on later visits, the stored choice – applied before the container loads)
 * updates the consent through window.zmApplyConsent(analytics, marketing) and a dataLayer event.
 * The Meta Pixel stays fully blocked until consent to marketing.
 * Microsoft Clarity (session recordings + heatmaps, NEXT_PUBLIC_CLARITY_ID) stays fully blocked until
 * consent to analytics; it then gets the Clarity Consent API v2 signal, and on withdrawal
 * clarity('consent', false) erases its cookies and stops recording. Form fields and the chat are
 * masked in the markup (data-clarity-mask), so typed names, phone numbers and messages never reach Clarity.
 */
export function AdsScripts() {
  if (!GTM_ID && !GADS_ID && !GA4_ID && !META_PIXEL_ID && !CLARITY_ID) return null;
  const js = `(function(){
var K=${JSON.stringify(CONSENT_KEY)},V=${CONSENT_VERSION},GT=${JSON.stringify(GTM_ID)},GA=${JSON.stringify(GA4_ID)},AW=${JSON.stringify(GADS_ID)},PX=${JSON.stringify(META_PIXEL_ID)},CL=${JSON.stringify(CLARITY_ID)};
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
gtag('set','ads_data_redaction',true);
function g(b){return b?'granted':'denied';}
window.zmApplyConsent=function(a,m){
gtag('consent','update',{analytics_storage:g(a),ad_storage:g(m),ad_user_data:g(m),ad_personalization:g(m)});
dataLayer.push({event:'zm_consent_update',zm_consent_analytics:a,zm_consent_marketing:m});
if(PX){if(m){if(!window.fbq){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',PX);fbq('track','PageView');}else{fbq('consent','grant');}}else if(window.fbq){fbq('consent','revoke');}}
if(CL){if(a){if(!window.clarity){(function(c,l,y){c[y]=c[y]||function(){(c[y].q=c[y].q||[]).push(arguments)};var t=l.createElement('script');t.async=1;t.src='https://www.clarity.ms/tag/'+encodeURIComponent(CL);var f=l.getElementsByTagName('script')[0];f.parentNode.insertBefore(t,f);})(window,document,'clarity');}clarity('consentv2',{ad_Storage:g(m),analytics_Storage:'granted'});}else if(window.clarity){clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'denied'});clarity('consent',false);}}
};
var a=false,m=false,known=false;try{var r=localStorage.getItem(K);if(r==='granted'){a=m=true;known=true;}else if(r==='denied'){known=true;}else if(r){var o=JSON.parse(r);if(o&&o.v===V){a=o.analytics===true;m=o.marketing===true;known=true;}}}catch(e){}
if(known)window.zmApplyConsent(a,m);
if(GT){dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var t=document.createElement('script');t.async=true;t.src='https://www.googletagmanager.com/gtm.js?id='+encodeURIComponent(GT);document.head.appendChild(t);}
else if(GA||AW){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+(GA||AW);document.head.appendChild(s);gtag('js',new Date());if(GA)gtag('config',GA);if(AW)gtag('config',AW);}
})();`;
  // Plain inline script so the consent defaults exist before anything else can call gtag.
  return <script id="zm-consent" dangerouslySetInnerHTML={{ __html: js }} />;
}
