import React from "react";
import Head from "next/head";

const ValueLeafScript = () => {
  return (
    <Head>
      <script
        async
        src="https://www.googletagmanager.com/gtag/js?id=AW-690658455"
      ></script>

      <script
        type="text/javascript"
        dangerouslySetInnerHTML={{
          __html: `
              window.dataLayer = window.dataLayer || [];
            function gtag() {
              dataLayer.push(arguments);
            }
            gtag("js", new Date());
            gtag("config", "AW-690658455");
             `,
        }}
      ></script>

      <script
        type="text/javascript"
        dangerouslySetInnerHTML={{
          __html: `
              function gtag_report_conversion(url) {
                var callback = function () {
                  if (typeof url != "undefined") {
                    window.location = url;
                  }
                };
                gtag("event", "conversion", {
                  send_to: "AW-690658455/lNSNCKeft7wDEJe5qskC",
                  event_callback: callback,
                });
                return false;
              }
             `,
        }}
      ></script>
      <script
        type="text/javascript"
        dangerouslySetInnerHTML={{
          __html: `
              !(function (f, b, e, v, n, t, s) {
                if (f.fbq) return;
                n = f.fbq = function () {
                  n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
                };
                if (!f._fbq) f._fbq = n;
                n.push = n;
                n.loaded = !0;
                n.version = "2.0";
                n.queue = [];
                t = b.createElement(e);
                t.async = !0;
                t.src = v;
                s = b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t, s);
              })(
                window,
                document,
                "script",
                "https://connect.facebook.net/en_US/fbevents.js"
              );
              fbq('set', 'autoConfig', false, '700782634572388');
              fbq("init", "700782634572388");
              fbq("track", "PageView");
             `,
        }}
      ></script>

      {/* <noscript>
        {`<img
          height="1"
          width="1"
          style="display: none"
          src="https://www.facebook.com/tr?id=700782634572388&ev=PageView&noscript=1"
        />`}
      </noscript> */}

      <noscript
        dangerouslySetInnerHTML={{
          __html: `
          < img
          height="1"
          width="1"
          style="display: none"
          src="https://www.facebook.com/tr?id=700782634572388&ev=PageView&noscript=1"
          />
             `,
        }}
      ></noscript>

      <script
        type="text/javascript"
        dangerouslySetInnerHTML={{
          __html: `
              var leadCalled;
          if (!leadCalled) {
            document.addEventListener("click", function (e) {
              if (e.target && (e.target.id === "submit_btn_lp9" || e.target.id === "submit_btn_lp9_mob")) {
                gtag_report_conversion();
                fbq('trackSingle', '700782634572388', 'Lead');
              }
            })
            leadCalled = true;
          }
             `,
        }}
      ></script>
    </Head>
  );
};

export default ValueLeafScript;
