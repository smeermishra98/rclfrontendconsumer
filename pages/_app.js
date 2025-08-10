import "../styles/global.css";
import React, { useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";
// import Layout from "../layout/layout"
import { createTheme } from "@mui/material/styles";
import { ThemeProvider } from "@mui/styles";
import Head from "next/head";
import Script from "next/script";
import { Provider } from "react-redux";
import InitializePage from "../components/initializePage/initializePage";
import PageTransition from "../components/pageTransition/pageTransition";
import { CartProvider } from "../src/providers/cart";
import { store } from "../src/store";
import UpSell from "../components/UpsellAndAddon/index";
import { getCookie } from "cookies-next";

const DiscountPopUp = dynamic(() => import("../common/discountPopup"));
const randomNumber = Math.floor(Math.random() * 50);
const current = new Date().getTime();
let count = 0;
function MyApp({ Component, pageProps, router, err }) {
  const theme = createTheme({
    typography: {
      allVariants: {
        fontFamily: [
          "Poppins",
          "Roboto",
          "San Francisco",
          '"Segoe UI"',
          '"Helvetica Neue"',
          "-apple-system",
          "BlinkMacSystemFont",
          "Arial",
          "sans-serif",
        ].join(","),
      },
    },
  });
  const clearTimerRef = useRef();
  const [behavior, setBehavior] = useState("");
  const [scrollPercentage, setScrollPercentage] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [hasCapturedLead, setHasCapturedLead] = useState(false);
  const randomNumberClarity = Math.floor(Math.random() * 100);

  const handleScroll = () => {
    const windowHeight = window.innerHeight;
    const scrollHeight = document.documentElement.scrollHeight - windowHeight;
    const scrolled = window.scrollY;
    const percentage = (scrolled / scrollHeight) * 100;

    setScrollPercentage(percentage);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const lastCaptureTime = localStorage.getItem("lastCaptureTime");
    const userStatus = localStorage.getItem("user");
    const currentTime = new Date().getTime();

    const excludePages = () => {
      if (
        router.pathname.includes("/search") ||
        router.pathname.includes("/cms-lp") ||
        router.pathname.includes("/partner-lp") ||
        router.pathname.includes("/lp-pages") ||
        router.pathname.includes("/sponsor-lp") ||
        router.pathname.includes("/feedback") ||
        router.pathname.includes("/search") ||
        router.pathname ===
          "/redcliffelabs-in-association-with-wolters-kluwer" ||
        router.pathname.includes("/feedback1") ||
        router.pathname.includes("/feedback2") ||
        router.pathname.includes("/feedback3") ||
        router.pathname.includes("/renew-membership") ||
        router.pathname.includes("/survey-vip") ||
        router.pathname.includes("/bcv") || 
        router.pathname.includes("/strategic-alliance") ||
        router.pathname.includes("/free-vip-membership")
      )
        return false;
      else return true;
    };

    if (count === 1 && excludePages()) {
      console.log(randomNumber % 2 === 0 ? "scroll delay" : "delay timeout");
    }

    if (
      (!lastCaptureTime ||
        currentTime - parseInt(lastCaptureTime, 10) > 24 * 60 * 60 * 1000) &&
      !userStatus &&
      excludePages() &&
      !getCookie("searchVisited")
    ) {
      if (randomNumber % 2 === 0) {
        if (scrollPercentage.toFixed(2) > 20) {
          setBehavior("scroll");
          setShowPopup(true);
        }
      } else {
        clearTimerRef.current = setTimeout(() => {
          const lastCapture = localStorage.getItem("lastCaptureTime");
          const current = new Date().getTime();
          if (
            !window.sliderOpen ||
            !lastCapture ||
            current - parseInt(lastCapture, 10) > 24 * 60 * 60 * 1000
          )
            setShowPopup(true);
        }, 45000);

        setBehavior("delay");
      }

      count = count + 1;
    }

    return () => {
      clearTimeout(clearTimerRef.current);
    };
  }, [scrollPercentage, router.isReady, router.pathname, showPopup, behavior]);

  return (
    <Provider store={store}>
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1"
        />
        {/* <Partytown forward={['dataLayer.push','gtag']} /> */}
      </Head>
      <Script id="gtm" strategy="lazyOnload" src="https://www.googletagmanager.com/gtag/js?id=AW-369432368" />
      <Script id="gtm_script">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config','AW-369432368', {'allow_enhanced_conversions':true});
          gtag('config', 'G-2EPCJ70498', {'debug_mode': ${
            process.env.NEXT_PUBLIC_GA_DEBUG === "true" ? true : false
          }})
          gtag('config', 'G-XWKD9DJ015', {
            'transport_url': 'https://p.easyinsights.in/ga4/Yo4oqdbQDTbUlc7xGVASNziAkzADqgNm',
            'send_page_view': true});
        `}
      </Script>
      <Script id="setup">
        {`
              function isLpPages(){
                path = window.location.pathname;
                return path.includes("lp/") || path.includes("/lp")
              }
              window.dataLayer = window.dataLayer || [];
              function ga(){
                dataLayer.push(arguments);
              }
              if(isLpPages()){
                window.dataLayer.push({
                  'gtm.start': new Date().getTime(),
                  event: 'gtm.js'
                });
                var firstScript = document.getElementsByTagName("script")[0];
                var gtagScript = document.createElement("script");
                window.ga = undefined;
                gtagScript.src = "https://www.googletagmanager.com/gtm.js?id=GTM-TDC5Z5F";
                gtagScript.defer = true;
                gtagScript.async = true;
                firstScript.parentNode.insertBefore(gtagScript, firstScript);
              }
        `}
      </Script>
      <Script id="moengage">
        {`
            (function(i,s,o,g,r,a,m,n){i.moengage_object=r;t={};q=function(f){return function(){(i.moengage_q=i.moengage_q||[]).push({f:f,a:arguments})}};f=['track_event','add_user_attribute','add_first_name','add_last_name','add_email','add_mobile','add_user_name','add_gender','add_birthday','destroy_session','add_unique_user_id','moe_events','call_web_push','track','location_type_attribute'],h={onsite:["getData","registerCallback"]};for(k
              in f){t[f[k]]=q(f[k])}for(k in h)for(l in h[k]){null==t[k]&&(t[k]={}),t[k][h[k][l]]=q(k+"."+h[k][l])}a=s.createElement(o);m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m);i.moe=i.moe||function(){n=arguments[0];return t};a.onload=function(){if(n){i[r]=moe(n)}}})(window,document,'script','https://cdn.moengage.com/webpush/moe_webSdk.min.latest.js','Moengage')
            
            Moengage = moe({
                app_id:"${
                  process.env.NEXT_PUBLIC_MOENGAGE_APP_ID
                }", // here goes your App Id
                debug_logs: ${
                  process.env.NEXT_PUBLIC_MOENGAGE_DEBUG === "true" ? 1 : 0
                },
                enableSPA: true,
                cluster: "DC_3"// DC_3
            });
          `}
      </Script>
      {/* <Script
        id="gtm"
        strategy="worker"
        src="https://www.googletagmanager.com/gtag/js?id=AW-369432368"
      /> */}
      <Script id="analytics" strategy="lazyOnload">
        {`
            // DCMA Script
            (function () {
              document.addEventListener("DOMContentLoaded", function () {
                  var e = "dmca-badge";
                  var t = "refurl";
                  var n = document.querySelectorAll('a.'+e);
                  if (n[0] && n[0].getAttribute("href").indexOf("refurl") < 0) {
                      for (var r = 0; r < n.length; r++) {
                          var i = n[r];
                          i.href = i.href + (i.href.indexOf("?") === -1 ? "?" : "&") + t + "=" + document.location
                      }
                  }
              }, false)
            }
            )()
            window.doWhenIdle = (function(){
              console.log("doWhenIdle called");
              var firstScript = document.getElementsByTagName("script")[0];
              // var gtagScript = document.createElement("script");
              // if(isLpPages()){
              //   window.ga = undefined;
              //   gtagScript.src = "https://www.googletagmanager.com/gtm.js?id=GTM-TDC5Z5F";
              //   gtagScript.defer = true;
              //   gtagScript.async = true;
              //   firstScript.parentNode.insertBefore(gtagScript, firstScript);
              // }

              var heatMapScript = document.createElement("script");
              heatMapScript.src = "/js/heatMapScript.js";
              heatMapScript.defer = true;
              heatMapScript.async = true;
              firstScript.parentNode.insertBefore(heatMapScript, firstScript);

              // var criteoScript = document.createElement("script");
              // criteoScript.src = "//dynamic.criteo.com/js/ld/ld.js?a=95815";
              // criteoScript.defer = true;
              // criteoScript.async = true;
              // firstScript.parentNode.insertBefore(criteoScript, firstScript);

              // var newrelicScript = document.createElement("script");
              // newrelicScript.src = "/js/newrelic.js";
              // newrelicScript.defer = true;
              // newrelicScript.async = true;
              // firstScript.parentNode.insertBefore(newrelicScript, firstScript);
            })();
            // if(window.requestIdleCallback){
            //   window.requestIdleCallback(() => setTimeout(window.doWhenIdle, 500));
            // }else{
            //   setTimeout(window.doWhenIdle, 500);
            // }
          `}
      </Script>

      <Script id="search-engine">
        {`var state = { mapper_id: 1 }
          var s_current_url = new URL(document.URL)
          var s_urlParams = new URLSearchParams(s_current_url.search)
          var isOrganicSearch = true
          if (s_urlParams.has("utm_source") || s_urlParams.has("wpsrc")) {
              isOrganicSearch = false
          }
          if (isOrganicSearch) {
              switch (document.referrer) {
                  case "https://www.google.com/":
                      var wpsrc = "Google Organic Search"
                      break
                  case "https://search.yahoo.com/":
                      var wpsrc = "Yahoo Organic Search"
                      break
                  case "https://www.bing.com/":
                      var wpsrc = "Bing Organic Search"
                      break
                  default:
                      break
              }
              if (wpsrc) {
                  s_urlParams.append("wpsrc", wpsrc)
                  window.history.replaceState(
                      state,
                      document.title,
                      s_current_url.origin + s_current_url.pathname + "?" + s_urlParams.toString()
                  )
              }
          }`}
      </Script>
      {/* <Script id="fullstory">
        {`
        //Full Story Script
         window['_fs_host'] = 'fullstory.com'; window['_fs_script'] = 'edge.fullstory.com/s/fs.js'; window['_fs_org'] = 'o-1M9N16-na1'; window['_fs_namespace'] = 'FS'; (function(m,n,e,t,l,o,g,y){ if (e in m) {if(m.console && m.console.log) { m.console.log('FullStory namespace conflict. Please set window["_fs_namespace"].');} return;} g=m[e]=function(a,b,s){g.q?g.q.push([a,b,s]):g._api(a,b,s);};g.q=[]; o=n.createElement(t);o.async=1;o.crossOrigin='anonymous';o.src='https://'+_fs_script; y=n.getElementsByTagName(t)[0];y.parentNode.insertBefore(o,y); g.identify=function(i,v,s){g(l,{uid:i},s);if(v)g(l,v,s)};g.setUserVars=function(v,s){g(l,v,s)};g.event=function(i,v,s){g('event',{n:i,p:v},s)}; g.anonymize=function(){g.identify(!!0)}; g.shutdown=function(){g("rec",!1)};g.restart=function(){g("rec",!0)}; g.log = function(a,b){g("log",[a,b])}; g.consent=function(a){g("consent",!arguments.length||a)}; g.identifyAccount=function(i,v){o='account';v=v||{};v.acctId=i;g(o,v)}; g.clearUserCookie=function(){}; g.setVars=function(n, p){g('setVars',[n,p]);}; g._w={};y='XMLHttpRequest';g._w[y]=m[y];y='fetch';g._w[y]=m[y]; if(m[y])m[y]=function(){return g._w[y].apply(this,arguments)}; g._v="1.3.0"; })(window,document,window['_fs_namespace'],'script','user')
        `}
      </Script> */}

      {randomNumberClarity <=
        parseInt(process.env.NEXT_PUBLIC_CLARITY_RANDOM_NUMBER) && (
        <Script id="ms_clarity" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){ c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)}; t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i; y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y); })(window, document, "clarity", "script", "jrd7uic4j3")
`}
        </Script>
      )}

      <CartProvider>
        {showPopup && !hasCapturedLead && (
          <DiscountPopUp
            behavior={behavior}
            showPopup={showPopup}
            setShowPopup={setShowPopup}
            hasCapturedLead={hasCapturedLead}
            setHasCapturedLead={setHasCapturedLead}
          />
        )}

        <UpSell />

        <ThemeProvider theme={theme}>
          <InitializePage />
          <PageTransition>
            <Component {...pageProps} />
          </PageTransition>
        </ThemeProvider>
      </CartProvider>
    </Provider>
  );
}

export default MyApp;
