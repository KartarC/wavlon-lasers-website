/* Consent-gated GA4 measurement through Wavlon's published GTM container. */
(function () {
  'use strict';
  var containerId = 'GTM-KXFXRNWZ';
  var enabled = false;
  var sent = Object.create(null);
  var forms = ['sqForm','sqULForm','pqForm','xqForm','dcqForm','tcqForm','tsqForm','cqForm','partsForm','finForm'];
  var started = Object.create(null);
  function pageUrl() { return location.origin + location.pathname; }
  function safeReferrer() {
    try { return document.referrer ? new URL(document.referrer).origin + '/' : ''; }
    catch (e) { return ''; }
  }
  function event(name, params) {
    if (!enabled) return;
    // Reset optional fields so a previous event cannot leak into the next one.
    try { window.dataLayer.push(Object.assign({event:name,page_location:pageUrl(),page_referrer:safeReferrer(),form_id:undefined,lead_type:undefined,contact_method:undefined},params)); } catch(e) {}
  }
  window.WavlonAnalytics = {
    enable: function () {
      if (enabled || !/^GTM-[A-Z0-9]+$/.test(containerId)) return;
      enabled = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
      window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
      window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js',page_location:pageUrl(),page_referrer:safeReferrer()});
      event('page_view',{page_referrer:safeReferrer()});
      var script=document.createElement('script'); script.async=true;
      script.src='https://www.googletagmanager.com/gtm.js?id='+containerId;
      document.head.appendChild(script);
      // Manual Ads base tag: retain the existing denied advertising consent.
      // Do not also configure this destination in GTM.
      if (location.origin === 'https://wavlonlasers.com' || location.origin === 'https://www.wavlonlasers.com') {
        window.gtag('js', new Date());
        window.gtag('config', 'AW-18520923229', {
          page_location: pageUrl(), page_referrer: safeReferrer(),
          allow_ad_personalization_signals: false
        });
        var adsScript = document.createElement('script'); adsScript.async = true;
        adsScript.src = 'https://www.googletagmanager.com/gtag/js?id=AW-18520923229';
        document.head.appendChild(adsScript);
      }
    },
    quoteSuccess: function (formId, leadType) {
      if (!enabled || forms.indexOf(formId) === -1 || sent[formId]) return;
      sent[formId] = true;
      var type = formId === 'cqForm' && leadType === 'contact_enquiry' ? 'contact_enquiry' : (formId === 'partsForm' ? 'parts_enquiry' : (formId === 'finForm' ? 'financing_enquiry' : 'machine_quote'));
      event('generate_lead',{form_id:formId,lead_type:type});
    },
    formError: function(formId) {
      if(forms.indexOf(formId) !== -1)event('lead_form_error',{form_id:formId});
    }
  };
  document.addEventListener('focusin',function(e){
    var form=e.target.closest && e.target.closest('form');
    if(!enabled || !form || forms.indexOf(form.id) === -1 || started[form.id])return;
    started[form.id]=true; event('lead_form_start',{form_id:form.id});
  });
  document.addEventListener('submit',function(e){
    if(forms.indexOf(e.target.id) !== -1)event('lead_form_submit',{form_id:e.target.id});
  },true);
  document.addEventListener('click',function(e){
    var a=e.target.closest && e.target.closest('a[href]'); if(!a)return;
    var href=a.getAttribute('href') || '';
    if(/^tel:/i.test(href))event('contact_click',{contact_method:'phone'});
    if(/^mailto:/i.test(href))event('contact_click',{contact_method:'email'});
    // Route store interest only to the existing GA4 destination, never Ads.
    if (!enabled || !/^https:\/\/(www\.)?machinistsvault\.com[/?#]/i.test(href)) return;
    try {
      var dest = new URL(href);
      var categories = {
        '/': 'store',
        '/collections/fiber-laser-parts': 'laser_parts',
        '/collections/fiber-laser-nozzles': 'nozzles',
        '/collections/protective-windows-oem-compatible-machinist-s-vault': 'windows',
        '/collections/ceramic-rings-for-fiber-lasers-oem-compatible-machinist-s-vault': 'ceramics',
        '/pages/nozzle-guide': 'nozzle_guide'
      };
      window.gtag('event', 'machinists_vault_click', {
        send_to: 'G-1DD05NEHH7',
        page_location: pageUrl(), page_referrer: safeReferrer(),
        item_category: categories[dest.pathname] || 'other'
      });
    } catch (err) { /* Store navigation must work without analytics. */ }
  });
})();

/* Wavlon Lasers — Cookie Consent Banner
   Google Analytics requires consent. Facebook Pixel remains inactive.
   Saves choice to localStorage under 'wavlon_cookie_consent'. */
(function () {
  'use strict';

  var KEY = 'wavlon_cookie_consent';

  // ── Activate tracking once consent is confirmed ───────────────────────
  function activateAnalytics() {
    window.WavlonAnalytics.enable();
  }

  function activateMarketing() {
    // Facebook Pixel — replace YOUR_PIXEL_ID with your Pixel ID
    // !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    //   n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    //   n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    //   t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    //   document,'script','https://connect.facebook.net/en_US/fbevents.js');
    // fbq('init','YOUR_PIXEL_ID'); fbq('track','PageView');
  }

  // ── Check existing consent ────────────────────────────────────────────
  try {
    var existing = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (existing) {
      if (existing.analytics === true)  activateAnalytics();
      if (existing.marketing === true)  activateMarketing();
      return; // banner already answered — don't show again
    }
  } catch(e) {}

  // ── CSS ───────────────────────────────────────────────────────────────
  var style = document.createElement('style');
  style.textContent = `
    #wl-cookie-bar {
      position: fixed; bottom: 0; left: 0; right: 0; z-index: 10000;
      background: #0d1b2a; color: #c9d6e3;
      font-family: 'Inter', system-ui, sans-serif;
      padding: 16px 24px; display: flex;
      align-items: center; gap: 20px; flex-wrap: wrap;
      box-shadow: 0 -4px 24px rgba(0,0,0,.35);
      animation: wl-bar-in .3s ease;
    }
    @keyframes wl-bar-in {
      from { transform: translateY(100%); opacity: 0; }
      to   { transform: translateY(0);    opacity: 1; }
    }
    #wl-cookie-bar p {
      flex: 1; margin: 0; font-size: 13px; line-height: 1.55; min-width: 260px;
    }
    #wl-cookie-bar a { color: #5b9bd5; text-decoration: underline; }
    #wl-cookie-bar a:hover { color: #7fbff5; }
    .wl-cookie-btns { display: flex; gap: 10px; flex-shrink: 0; flex-wrap: wrap; }
    .wl-cookie-btn {
      padding: 9px 20px; border-radius: 7px; font-size: 13px;
      font-weight: 600; cursor: pointer; border: none; font-family: inherit;
      transition: opacity .15s; white-space: nowrap;
    }
    .wl-cookie-btn.accept { background: #0066cc; color: #fff; }
    .wl-cookie-btn.accept:hover { opacity: .88; }
    .wl-cookie-btn.essential { background: transparent; color: #8899aa; border: 1.5px solid #2a3f55; }
    .wl-cookie-btn.essential:hover { border-color: #5b9bd5; color: #c9d6e3; }
    @media(max-width: 640px) {
      #wl-cookie-bar { padding: 14px 16px; gap: 14px; }
      .wl-cookie-btns { width: 100%; }
      .wl-cookie-btn { flex: 1; text-align: center; padding: 10px 12px; }
    }
  `;
  document.head.appendChild(style);

  // ── Banner HTML ───────────────────────────────────────────────────────
  var bar = document.createElement('div');
  bar.id = 'wl-cookie-bar';
  bar.innerHTML = `
    <p>We use essential cookies to operate this website. By clicking <strong>"Accept All"</strong>, you also allow Google Analytics to measure visits and enquiries and the Google Ads tag to load with advertising consent denied. It may send cookieless measurement signals; advertising cookies and personalization remain disabled. See our <a href="/cookies/">Cookie Policy</a> and <a href="/privacy/">Privacy Policy</a>.</p>
    <div class="wl-cookie-btns">
      <button class="wl-cookie-btn essential" id="wl-cookie-ess">Essential Only</button>
      <button class="wl-cookie-btn accept"    id="wl-cookie-all">Accept All</button>
    </div>
  `;
  document.body.appendChild(bar);

  function saveAndClose(analytics, marketing) {
    try { localStorage.setItem(KEY, JSON.stringify({ analytics: analytics, marketing: marketing, ts: Date.now() })); } catch(e) {}
    if (analytics) activateAnalytics();
    if (marketing) activateMarketing();
    bar.style.animation = 'none';
    bar.style.transition = 'transform .25s ease, opacity .25s ease';
    bar.style.transform = 'translateY(100%)';
    bar.style.opacity = '0';
    setTimeout(function(){ if(bar.parentNode) bar.parentNode.removeChild(bar); }, 280);
  }

  document.getElementById('wl-cookie-all').addEventListener('click', function(){ saveAndClose(true, true); });
  document.getElementById('wl-cookie-ess').addEventListener('click', function(){ saveAndClose(false, false); });

})();
