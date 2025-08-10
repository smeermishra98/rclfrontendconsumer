import Image from "next/legacy/image";
import Script from "next/script";
import React, { useEffect, useState } from "react";
import { BsSearch, BsTelephoneFill } from "react-icons/bs";
import { getCityList } from "../../../../src/slice/citySlice";
import * as lpstyles from "./yd.module.css";

import Head from "next/head";
import { useDispatch, useSelector } from "react-redux";
import {
    AvailableCard, Featuredon,
    SafetySteps, WhychooseUs
} from "../../../../components/Lpcomponent/component";
import FaqAccorComponent from "../../../../components/Lpcomponent/Faqcomponent";
import Footer from "../../../../components/Lpcomponent/Lpfooter";
import LpForm from "../../../../components/Lpcomponent/Lpform";
import Searchbar from "../../../../components/Lpcomponent/Searchbar";

function Lpage() {
  const [mobile, setMobile] = useState(false);
  const [popUpTimeout, setPopUpTimeout] = useState(60000);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getCityList());
  }, []);

  const scrollTop = () => {
    window.scroll({
      top: 340,
      left: 0,
      behavior: "smooth",
    });
  };

  const cardData = {
    tat_time: "Next Day",
    fasting_time: "12 Hours Fasting Required",
    home_collection: "Available",
    recommended_age: "18-99 years",
  };
  const faq = [
    {
      question: "What is included in a full body checkup?",
      desc: " A full-body health checkup consists of various tests including Thyroid Profile Test, Complete Hemogram Test, Kidney Function Test, Lipid Profile Test, Liver Function Test, Urine Routine Test, Blood Glucose Test, and others. ",
    },
    {
      question: " How much is the full body checkup price in Delhi?",
      answer: {
        faq: "Looking for a full body test price? You can choose from our affordable and comprehensive preventive health check-ups. Our health checkup package starts from as low as ₹699. Depending upon your medical needs and health requirements, you can pick from our health checkup packages like:",

        list: [
          "Redcliffe Advance Full Body Checkup – Male ",
          " Redcliffe Advance Full Body Checkup – Female",
          " Redcliffe Advance Full Body Checkup ",
          " Redcliffe Smart Plus Full Body Checkup",
          " Redcliffe Smart Plus Full Body Checkup",
          " Redcliffe Healthy Heart Package",
          " RT-PCR Tests",
          " COVID Antibody - Quantitative",
        ],
      },
    },
    {
      question: "How long does a full-body checkup take?",
      desc: "The blood sample collection timing for a full body check-up takes a few minutes. The sample is then sent to the laboratories for analysis and examination. ",
    },
    {
      question: "Why Choose Full Body Checkup from Redcliffe Labs?",
      desc: "Redcliffe Labs is a diagnostic lab that offers an expansive range of Full Body Checkup Health Packages according to patients’ needs and medical conditions. We are best known for our advanced technology and state-of-the-art infrastructure with affordable health checkup packages. Redcliffe Labs is well equipped with all the advanced medical tools and accessories. We make sure that every test performed at our centre should fetch the most reliable and best results possible. Our diagnostic care meets all the global healthcare standards offering a secure environment to the patients. Also, the full-body checkup cost is available more affordable now at Redcliffe Labs. ",
    },
  ];

  const cities = useSelector((state) => state?.city?.navCities);

  useEffect(() => {
    window.screen.width > 780 ? setMobile(true) : setMobile(false);
  }, []);

  const [showSearch, setShowSearch] = useState(false);
  return (
    <>
      <Head></Head>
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
              "image": "https://staticcdn.redcliffelabs.com/media/gallary-file/None/f7c9acaf-b639-433c-b0ca-0c8f6910a68f.png",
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
        <div className={lpstyles.container_banner}>
          <div className={lpstyles.parentCall}>
            <div className={lpstyles.logo_withIcon}>
              <div className={lpstyles.logoRed}>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/69780ca3-4abe-4f88-a130-7a1f182ec0bd.webp"
                  width={120}
                  height={50}
                  alt="logo"
                />
              </div>
              <div
                className={`${lpstyles.searchLogo} ${lpstyles.mobileViewFlex}`}
                onClick={() => setShowSearch(!showSearch)}
              >
                <BsSearch />
              </div>
              <div>
                <a
                  href={`tel:+91 898 898 8585`}
                  className={`${lpstyles.callbtn} ${lpstyles.mobileViewFlex}`}
                >
                  {" "}
                  <BsTelephoneFill /> 898 898 8585
                </a>
              </div>
            </div>
          </div>

          <div className={`${lpstyles.mobileView}`}>
            {showSearch ? <Searchbar /> : null}
          </div>
          <div className={`${lpstyles.desktopView}`}>
            <Searchbar />
            <a href={`tel:+91 898 898 8585`} className={`${lpstyles.callbtn} `}>
              {" "}
              <BsTelephoneFill /> 898 898 8585
            </a>
          </div>

          <div
            className={`${lpstyles.container} mx_auto ${lpstyles.margin_bottom}`}
          >
            <h1 className={`headingColor ${lpstyles.packageName}`}>
              {"Smart Full Body Checkup"}
            </h1>

            <div className={`${lpstyles.lpformDiv} ${lpstyles.desktopView}`} onClick={()=>setPopUpTimeout("600000")}>
              <div className={lpstyles.Report__Params}>
                <div className={`${lpstyles.Report__Test} bg__blue`}>
                  <span>{"85"}</span>
                  {"Tests"}
                </div>
                <div className={lpstyles.Report__rightSide}>
                  <div
                    className={`${lpstyles.Report__Mrp} ${lpstyles.oldPrice}`}
                  >
                    <span>MRP</span>
                    <span style={{ textDecoration: "line-through" }}>
                      {" "}
                      &#8377; {"2560"}
                    </span>
                  </div>

                  <div className={lpstyles.Report__offerPrice}>
                    <span>Offer Price</span>
                    &#8377; {"699"}
                  </div>
                </div>
              </div>
              <LpForm
                isLp={true}
                // emailType={emailer}
                butname={"SUBMIT"}
                buttonId={"LpTop"}
                formId={"LpTop"}
                packPrice={699}
                CityList={cities}
                position={"Top"}
              />
            </div>
            <div
              className={`${lpstyles.childContainer} ${lpstyles.mobileView}`}
            >
              <h3 className={lpstyles.mobileestparams}>
                Test Parameters{" "}
                <span>Now with {"85 tests"} which includes </span>
              </h3>

              <p>
                {
                  "Complete Hemogram (27 tests), Thyroid Tests (3 tests), Urine Routine & Microscopy (23 tests), Liver Function Tests (12 tests), Kidney Function Tests (10 tests), Lipid Profile Tests (9 tests), Blood Sugar Fasting"
                }
              </p>
            </div>
            <div className={`${lpstyles.mobile_benfits}`}>
              <div className={`${lpstyles.mobile_row}`}>
                <div className={`${lpstyles.benfits_cards}`}>
                  <h3>Get Reports</h3>
                  <span>{"Next Day"}</span>
                </div>

                <div className={`${lpstyles.benfits_cards}`}>
                  <h3> Patient Instruction</h3>
                  <span>{"12 Hours Fasting Required"}</span>
                </div>
                <div className={`${lpstyles.benfits_cards}`}>
                  <h3>Home Collection</h3>
                  <span>Availabe</span>
                </div>

                <div className={`${lpstyles.benfits_cards}`}>
                  <h3>Age Group</h3>
                  <span>{"18-99 years"}</span>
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
              <span>{85}</span>
              {"Tests"}
            </div>
            <div className={lpstyles.Report__rightSide}>
              <div className={`${lpstyles.Report__Mrp} ${lpstyles.oldPrice}`}>
                <span>MRP</span>
                <span style={{ textDecoration: "line-through" }}>
                  {" "}
                  &#8377; {"2560"}
                </span>
              </div>

              <div className={lpstyles.Report__offerPrice}>
                <span>Offer Price</span>
                &#8377; {"699"}
              </div>
            </div>
          </div>
          <LpForm
            isLp={true}
            // emailType={emailer}
            butname={"SUBMIT"}
            buttonId={"LpTop"}
            formId={"LpTop"}
            packPrice={699}
            position={"Top"}
            CityList={cities}
          />
        </div>
        <div
          className={`${lpstyles.container} ${lpstyles.desktopView}  ${lpstyles.positionRealtive} my-1 mx_auto`}
        >
          <div className={lpstyles.childContainer}>
            <h2 className="headingColor">Test Parameters</h2>
            <span>Now with {"85 Tests"} which includes </span>

            <p>
              {
                "Complete Hemogram (27 tests), Thyroid Tests (3 tests), Urine Routine & Microscopy (23 tests), Liver Function Tests (12 tests), Kidney Function Tests (10 tests), Lipid Profile Tests (9 tests), Blood Sugar Fasting"
              }
            </p>
          </div>
        </div>
        <div className={`${lpstyles.faqTitle} bg_light`}>
          <p className="normal_text">{faq[0]?.answer}</p>
        </div>

        <div className={`${lpstyles.mobileView} my-2`}>
          <Image
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/497d37fa-808c-4026-9f8d-fa4108935b67.webp"
            alt="gambir"
            width={400}
            height={500}
          />
        </div>
        <div className={`${lpstyles.desktopView}`}>
          <AvailableCard cardData={cardData} />
        </div>

        <WhychooseUs />
        <div style={{ paddingTop: "20px" }}>
          <SafetySteps />
        </div>
        <Featuredon />

        {/**FAQS */}
        <div className="FAQforLp container mx_auto">
          {faq?.length > 0 && (
            <h1 className="h1style headSize">
              {" "}
              {mobile ? "Frequently Asked Questions" : "FAQs"}{" "}
            </h1>
          )}
          {faq?.length > 0 &&
            faq?.map((value, index) => (
              <div key={index}>
                <FaqAccorComponent value={value} />
              </div>
            ))}
        </div>
         <Footer
          footerTel="898 898 8585"
          showFixedFooter={true}
          time={popUpTimeout}
        /> 
        <div className={lpstyles.mobileFooterDiv}>
          <button id="MobFotterButton" onClick={scrollTop}>
            Book Now
          </button>
        </div>
      </div>
    </>
  );
}

export default Lpage;
