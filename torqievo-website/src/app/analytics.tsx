import Script from "next/script";

/**
 * Optional Google Analytics 4. Set NEXT_PUBLIC_GA_ID (for example G-XXXXXXX) to turn it on.
 * Also records: generate_lead (form sent), click_call, click_whatsapp and click_email.
 * Mark generate_lead as a "key event" in GA4 to count enquiries.
 */
export function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID;
  if (!id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${id}');document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'';var n=h.indexOf('tel:')===0?'click_call':h.indexOf('wa.me')>-1?'click_whatsapp':h.indexOf('mailto:')===0?'click_email':'';if(n)gtag('event',n,{page:location.pathname});},true);`}
      </Script>
    </>
  );
}
