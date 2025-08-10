import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import * as lpstyles from "../lp.module.css";
import Script from "next/script";
import { BsSearch, BsTelephoneFill } from "react-icons/bs"
import { useSelector, useDispatch } from "react-redux"
import Image from "next/legacy/image";
import {
  AvailableCard,
  WhychooseUs,
  Featuredon,
  SafetySteps,
} from "../../../components/Lpcomponent/component";
import Searchbar from "../../../components/Lpcomponent/Searchbar";
import FaqAccorComponent from "../../../components/Lpcomponent/Faqcomponent";
import LpForm from "../../../components/Lpcomponent/Lpform";
import Head from "next/head";
import { store } from "../../../src/store";
import { getLpCityData } from "../../../src/slice/LpPageSlice"
import { getCityList } from "../../../src/slice/citySlice"
import { lpBannerImage } from "../../../common/utils";
import { useGetCityListQuery } from "../../../src/services/getCityApi";
import GoogleReviews from "../../../components/GoogleReviews";
import { getTestimonials } from "../../../src/slice/HomePageSlice";
import Footer from "../../../components/FooterLp";

function LSMSpage(props) {
  const { lpdata } = props
  const { results } = lpdata;
  const router = useRouter();
  const { asPath } = router;
  const footerTel='931 126 1990'
  const [popUpTimeout, setPopUpTimeout] =useState(60000);
  const { data: CityList, isLoading: cityLoading } = useGetCityListQuery()

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getCityList())
  }, [])


  let Og = {};
  if (results && results[0]?.og_tag && results[0]?.og_tag !== "") {
    try {
      Og = JSON.parse(results[0]?.og_tag);
    } catch (e) {
      Og = {};
    }
  }

  let twCard = {};
  if (
    results[0] &&
    results[0]?.twitter_card &&
    results[0]?.twitter_card !== ""
  ) {
    try {
      twCard = JSON.parse(results[0]?.twitter_card);
    } catch {
      twCard = {};
    }
  }

  let faq = [];
  if (results[0]?.faq !== "") {
    try {
      faq = JSON.parse(results[0]?.faq);
    } catch (error) {
      faq = [];
    }
  }

  const [mobile, setMobile] = useState(false);
  
  const scrollTop = () => {
    window.scroll({
      top: 340,
      left: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    dispatch(getTestimonials());
  }, []);

  const testimonialData = useSelector(
    (state) => state.homepageSlice.testimonials
);

  useEffect(() => {
    window.screen.width > 780 ? setMobile(true) : setMobile(false)
  }, [])

  const [showSearch, setShowSearch] = useState(false);
  return (
    <>
      <Head>
        <title>{results[0]?.meta_title.replace("in Delhi", "")}</title>

        <meta
          name="description"
          data-react-helmet="true"
          property="description"
          content={results[0]?.meta_description.replace("in Delhi", ``)}
        />
        <link
          rel="icon"
          type="image/png"
          href="https://staticcdn.redcliffelabs.com/media/gallary-file/None/d8eace08-efda-4ff0-b5d8-180c2f466213.ico"
        />
        <link rel="canonical" href={`https://redcliffelabs.com${asPath}`} />

        <meta
          name="keywords"
          data-react-helmet="true"
          content={results[0]?.meta_keyword}
        />

        <meta
          property="og:title"
          content={Og?.title?.replace("in Delhi", ``)}
        />
        <meta property="og:site_name" content={Og?.site} />
        <meta property="og:url" content={Og?.url?.replace("-delhi", ``)} />
        <meta
          property="og:description"
          content={Og?.description?.replace(" in Delhi", ``)}
        />
        <meta property="og:type" content={Og?.type} />
        <meta property="og:image" content={Og?.image} />

        <meta
          name="facebook-domain-verification"
          content="1v6vreppem3ypojdtzz42jlfojcjyx"
        />

        <meta name="twitter:card" content={twCard ? twCard?.card : ""} />
        <meta name="twitter:site" content={twCard ? twCard?.site : ""} />
        <meta
          name="twitter:title"
          content={twCard ? twCard.title?.replace("in Delhi", ` `) : ""}
        />
        <meta
          name="twitter:description"
          content={twCard ? twCard.description?.replace("Delhi", ``) : ""}
        />
        <meta name="twitter:image" content={twCard ? twCard.image : ""} />

        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
        <link rel="preconnect" href="https://connect.facebook.net" />
        <link rel="preconnect" href="https://www.facebook.com" />
        <link rel="preconnect" href="https://s.adroll.com" />
      </Head>
      <Script
        strategy="lazyOnload"
        id="my-script"
        type="application/ld+json"
        defer
      >
        {`{
            "@context": "https://schema.org/",
            "@type": "AggregateRating",
            "itemReviewed": {
              "@type": "Hospital",
              "image": "https://redcliffelabs.com/static/media/logo-transparent.7a4badaf.png",
              "name": "RedcliffeLabs.com",
              
              "telephone": "898 898 8787",
              "address" : {
                "@type": "PostalAddress",
                "streetAddress": "H Block, Sector-63",
                "addressLocality": "Noida",
                "addressRegion": "UP",
                "postalCode": "201301",
                "addressCountry": "IN"
              }
            },
            "ratingValue": "9",
            "bestRating": "10",
            "ratingCount": "4309"
           }`}
      </Script>

      <Script
        id="gtm-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `window.addEventListener("load", () => {
      (function (w, d, s, l, i) {
        w[l] = w[l] || [];
        w[l].push({
          'gtm.start': new Date().getTime(),
          event: 'gtm.js'
        });
        var f = d.getElementsByTagName(s)[0],
          j = d.createElement(s),
          dl = l != 'dataLayer' ? '&l=' + l : '';
        j.async = true;
        j.src =
          'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
        f.parentNode.insertBefore(j, f);
      })(window, document, 'script', 'dataLayer', 'GTM-TDC5Z5F');
    })`,
        }}
      />

      <div className="">

        <div className={lpstyles[lpBannerImage(results[0])?.class]}>
          <div className={lpstyles.parentCall}>
            <div className={lpstyles.logo_withIcon} >
              <div className={lpstyles.logoRed}>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/69780ca3-4abe-4f88-a130-7a1f182ec0bd.webp"
                  width={120}
                  height={50}
                  alt="logo"
                />

<div className={lpstyles.call_btn_mob}>
            <Searchbar />
            <div className={lpstyles.lp_callbtn}>
            <a href={`tel:+91 931 126 1990`}
              className={lpstyles.callbtn}
            > <BsTelephoneFill /> 931 126 1990</a>
            </div>
        </div>

              </div>
              <div className={`${lpstyles.searchLogo} ${lpstyles.mobileViewFlex}`} onClick={() => setShowSearch(!showSearch)}>
                <BsSearch />
              </div>
            </div>
            <a href={`tel:+91 931 126 1990`}
              className={`${lpstyles.callbtn} ${lpstyles.mobileViewFlex}`}
            > <BsTelephoneFill /> 931 126 1990</a>
          </div>

          <div className={`${lpstyles.mobileView}`}>
            {
              showSearch ? (<Searchbar />) : null
            }
          </div>
          <div className={`${lpstyles.desktopView}`}>
            <Searchbar />
          </div>



          <div className={`${lpstyles.container} mx_auto ${lpstyles.margin_bottom}`}>
            <h1 className={`headingColor ${lpstyles.packageName}`}>
              {results[0]?.name}
            </h1>

            <div className={`${lpstyles.lpformDiv} ${lpstyles.desktopView}`} onClick={()=>setPopUpTimeout("600000")}>
              <div className={lpstyles.Report__Params}>
                <div className={`${lpstyles.Report__Test} bg__blue`}>
                  <span>
                    {results[0] && results[0]?.parameter
                      ? results[0]?.parameter
                      : 1}
                  </span>
                  {results[0] && results[0]?.parameter > 1 ? "Tests" : "Test"}
                </div>
                <div className={lpstyles.Report__rightSide}>
                  <div
                    className={`${lpstyles.Report__Mrp} ${lpstyles.oldPrice}`}
                  >
                    <span>MRP</span>
                    <span style={{ textDecoration: "line-through" }}>
                      {" "}
                      &#8377;{" "}
                      {results[0] && results[0]?.package_price
                        ? results[0]?.package_price
                        : null}
                    </span>
                  </div>

                  <div className={lpstyles.Report__offerPrice}>
                    <span>Offer Price</span>
                    &#8377;{" "}
                    {results[0] && results[0]?.offer_price
                      ? results[0]?.offer_price
                      : null}
                  </div>
                </div>
              </div>
              <LpForm
                isLp={true}
                // emailType={emailer}
                butname={"SUBMIT"}
                buttonId={"LpTop"}
                formId={"LpTop"}
                packPrice={results[0]?.offer_price}
                position={"Top"}
                CityList={CityList}
                lpNumber={9311261990}
              />
            </div>
            <div className={lpstyles.desktopDetailsSMS}>
              <div className={lpstyles.lpSmsFormDiv}>
                <div className={lpstyles.NewlpSmSParameters}>
                  <h5>Test Parameters</h5>

                  <p className={lpstyles.parameterFont}>
                    Now with{" "}
                    {results[0] && results[0].parameter
                      ? results[0].parameter
                      : null}{" "}
                    {results[0]?.parameter == 1
                      ? "test only"
                      : "tests which includes "}
                  </p>

                  {/**description */}

                  <p className={lpstyles.paraDesc}>
                    {results[0] && results[0].description
                      ? results[0].description
                      : null}
                  </p>
                </div>
              </div>
            </div>
            <div className={`${lpstyles.childContainer} ${lpstyles.mobileView}`} >
              <h3 className={lpstyles.mobileestparams}>Test Parameters    <span>
                Now with{" "}
                {results[0]?.parameter > 1
                  ? `${results[0]?.parameter} tests`
                  : `${results[0]?.parameter} test`}{" "}
                which includes{" "}
              </span></h3>


              <p>{results[0]?.description}</p>
            </div>
            <div className={`${lpstyles.mobile_benfits}`}>
              <div className={`${lpstyles.mobile_row}`}>

                <div className={`${lpstyles.benfits_cards}`} >
                  <h3>Get Reports</h3>
                  <span>{results[0]?.tat_time}</span>
                </div>

                <div className={`${lpstyles.benfits_cards}`} >
                  <h3> Patient Instruction</h3>
                  <span>{results[0]?.fasting_time}</span>
                </div>
                {
                  results[0]?.home_collection ? (
                    <div className={`${lpstyles.benfits_cards}`} >
                      <h3>Home Collection</h3>
                      <span>Availabe</span>
                    </div>
                  ) : null
                }


                <div className={`${lpstyles.benfits_cards}`} >
                  <h3>Age Group</h3>
                  <span>{results[0]?.recommended_age}</span>
                </div>
                {/* <div className={`${lpstyles.benfits_cards}`} >
                  <h3>Get Reports</h3>
                  <span>24hrs</span>
                </div> */}


              </div>

            </div>
          </div>


        </div>
        <div className={`${lpstyles.lpformDiv} my-2 ${lpstyles.mobileView}`} onClick={()=>setPopUpTimeout("600000")}>
          <div className={lpstyles.Report__Params}>
            <div className={`${lpstyles.Report__Test} bg__blue`}>
              <span>
                {results[0] && results[0]?.parameter
                  ? results[0]?.parameter
                  : 1}
              </span>
              {results[0] && results[0]?.parameter > 1 ? "Tests" : "Test"}
            </div>
            <div className={lpstyles.Report__rightSide}>
              <div
                className={`${lpstyles.Report__Mrp} ${lpstyles.oldPrice}`}
              >
                <span>MRP</span>
                <span style={{ textDecoration: "line-through" }}>
                  {" "}
                  &#8377;{" "}
                  {results[0] && results[0]?.package_price
                    ? results[0]?.package_price
                    : null}
                </span>
              </div>

              <div className={lpstyles.Report__offerPrice}>
                <span>Offer Price</span>
                &#8377;{" "}
                {results[0] && results[0]?.offer_price
                  ? results[0]?.offer_price
                  : null}
              </div>
            </div>
          </div>
          <LpForm
            isLp={true}
            // emailType={emailer}
            CityList={CityList}
            buttonId={"LpTop"}
            butname={"SUBMIT"}
            formId={"LpTop"}
            packPrice={results[0]?.offer_price}
            position={"Top"}
          />
        </div>
        <div className={`${lpstyles.container} ${lpstyles.desktopView}  ${lpstyles.positionRealtive} my-1 mx_auto`}
        >
          <div className={lpstyles.childContainer}>
            <h2 className="headingColor">Test Parameters</h2>
            <span>
              Now with{" "}
              {results[0]?.parameter > 1
                ? `${results[0]?.parameter} tests`
                : `${results[0]?.parameter} test`}{" "}
              which includes{" "}
            </span>

            <p>{results[0]?.description}</p>
          </div>
        </div>
        <div className={`${lpstyles.faqTitle} bg_light`}>
          <p className="normal_text">{faq[0]?.answer}</p>
        </div>

        <div className={`${lpstyles.mobileView} my-2`}>


          <Image
            src="https://redcliffelabs.com/static/media/Gambhi.b6915a86.webp"
            alt="gambir"
            width={400}
            height={500}

          />
        </div>
        <div className={`${lpstyles.desktopView}`}>
          <AvailableCard

            cardData={results[0]} />
        </div>

        <WhychooseUs />
        <div style={{ paddingTop: '20px' }}>
          <SafetySteps />
        </div>
        <Featuredon />

        <GoogleReviews props={testimonialData} />

        {/**FAQS */}
        <div className="FAQforLp container mx_auto ">
          {faq?.length > 0 && (
            <h1 className="h1style headSize"> {mobile ? "Frequently Asked Questions" : "Frequently Asked Questions"} </h1>
          )}
          {faq?.length > 0 &&
            faq?.map((value, index) => (
              <div key={index}>
                <FaqAccorComponent value={value} />
              </div>
            ))}
        </div>
        <Footer footerTel="931 126 1990" showFixedFooter={true} time={popUpTimeout}/>
        
      </div>
    </>
  );
}
export async function getServerSideProps(context) {
  // Call an external API endpoint to get posts.
  // You can use any data fetching library

  const cities = await store.dispatch(getLpCityData())

  const res = await fetch(
    `https://api.redcliffelabs.com/api/v1/package/data/?lpslug=${context?.params?.lpslug}`
  );
  const lpdata = await res.json();
  // By returning { props: { posts } }, the Blog component
  // will receive `posts` as a prop at build time
  return {
    props: {
      data: store.getState().LpPageSlice,
      lpdata,
    },
  };
}
export default LSMSpage