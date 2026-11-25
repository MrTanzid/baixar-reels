import React from "react";
import Script from "next/script";

export function GoogleAnalytics() {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "GTM-TPBXRKKQ";
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  return (
    <>
      {/* Google Consent Mode v2 defaults + GTM/GA initialization */}
      <Script
        id="google-analytics-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            var savedConsent = null;
            try { savedConsent = localStorage.getItem('bxr_cookie_consent'); } catch (e) {}
            var granted = savedConsent === 'all' ? 'granted' : 'denied';
            gtag('consent', 'default', {
              ad_storage: granted,
              ad_user_data: granted,
              ad_personalization: granted,
              analytics_storage: granted,
              functionality_storage: 'granted',
              security_storage: 'granted'
            });
            window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
            gtag('js', new Date());
            ${measurementId ? `gtag('config', '${measurementId}', { page_path: window.location.pathname });` : ""}
          `,
        }}
      />
      <Script
        id="google-tag-manager"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
      />
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      </noscript>
    </>
  );
}
