import React, { useState, useEffect } from "react";
import * as lpstyles from "./combo.module.css";
import { useSelector, useDispatch } from "react-redux";
import Image from "next/legacy/image";
import {
  AvailableCard,
  WhychooseUs,
  Featuredon,
  SafetySteps,
} from "../../../components/Lpcomponent/component";
import { getCityList } from "../../../src/slice/citySlice";
import FaqAccorComponent from "../../../components/Lpcomponent/Faqcomponent";
import Footer from "../../../components/Lpcomponent/Lpfooter";
import LpForm from "../../../components/Lpcomponent/Lpform";
import GoogleReviews from "../../../components/GoogleReviews";
import { getTestimonials } from "../../../src/slice/HomePageSlice";

const FAQ = [
  {
    question: "What is included in a full body checkup?",
    answer:
      "A full-body health checkup consists of various tests including Thyroid Profile Test, Complete Hemogram Test, Kidney Function Test, Lipid Profile Test, Liver Function Test, Urine Routine Test, Blood Glucose Test, and others. ",
  },
  {
    question: "Which complete body checkup is best?",
    answer: {
      faq:
        "Redcliffe's complete body health check is a comprehensive health checkup package that helps in the diagnosis of all the organs and bodily functioning systems. Some of the popular full body packages that help in the complete assessment of organs are:",
      list: [
        "LFT - Liver Function Tests with GGT",
        "KFT - Kidney Function Tests",
        "CBC - Complete Hemogram",
        "Electrolytes Profile",
        "Calcium, Phosphorus & ALP",
        "ESR, Uric Acid and Protein, and others",
      ],
    },
  },
  {
    question: "How much is the full body checkup price?",
    answer: {
      faq:
        "Redcliffe Labs offers health checkup packages starting from as low as ₹699. Depending upon your medical needs and health requirements, you can pick from our health checkup packages like:",
      list: [
        "Redcliffe Advance Full Body Checkup – Male",
        "Redcliffe Advance Full Body Checkup – Female",
        "Redcliffe Advance Full Body Checkup",
        "Redcliffe Advance Plus Full Body Checkup",
        "Redcliffe Smart Plus Full Body Checkup",
      ],
    },
  },
  {
    question: "How many tests are covered in a full body checkup?",
    answer: {
      faq:
        "Redcliffe offers Full body checkups starting at only ₹699. A whole-body checkup includes a combination of general and additional tests such as:",
      list: [
        "General tests:",
        "Urine Routine Analysis",
        "Stool Test (Optional)",
        "Additional tests",
        "Thyroid Stimulating Hormone (TSH)",
        "HbsAg",
        "Serum Phosphorus",
        "PSA (for Men) and others",
      ],
    },
  },
  {
    question: "How long does a full-body checkup take?",
    answer:
      "The blood sample collection timing for a full body check-up takes a few minutes. The sample is then sent to the laboratories for analysis and examination.",
  },
  {
    question: "Why Choose Full Body Checkup from Redcliffe Labs?",
    answer:
      "Redcliffe Labs is a diagnostic lab that offers an expansive range of Full Body Checkup Health Packages according to patients’ needs and medical conditions. We are best known for our advanced technology and state-of-the-art infrastructure with affordable health checkup packages.Redcliffe Labs is well equipped with all the advanced medical tools and accessories. We make sure that every test performed at our centre should fetch the most reliable and best results possible. Our diagnostic care meets all the global healthcare standards offering a secure environment to the patients. Also, the full-body checkup cost at Redcliffe Labs is affordable.",
  },
  {
    question: "How often should I do a body check-up?",
    answer:
      "How often one should get a body checkup done, depends on the family history of patients, their age, and sex and lifestyle habits. Going by the advice of the medical experts at Redcliffe Labs, routine health checkups should be done at least once a year for patients over the age of 50 or above and once every 2-3 years for people younger than 50. The requirement or the need for the tests may vary depending upon certain medical conditions and chronic diseases, regardless of age.",
  },
  {
    question: "Do healthy people also require full-body checkups frequently?",
    answer:
      "Medical experts at Redcliffe recommend undergoing full-body checkups yearly for every individual no matter if the person is healthy or not. But there are professionals who suggest going for a selective approach for averting any disease. It means healthy people don’t have to undergo full-body check ups yearly. So, it entirely depends from person to person, doctor to doctor. We recommend visiting the full-body checkup centres once a year at least to ensure improved health.",
  },
  {
    question: "Is full body check-up good?",
    answer:
      "Regular Full Body Checkup is important for our health for a variety of reasons. The sudden inexplicable health concerns call for the immediate medical intervention of an expert. Regular complete body checkup is important to keep your health in top order by timely assessing your general health with regular health checks for early detection of certain diseases and illnesses.Health checks on time-to-time benefits in promoting better and improved health. Doctors at our centre also educate the patients to lead a healthy life and how they can include healthy habits in their routine.",
  },
  {
    question: "What is included in a whole body checkup?",
    answer: {
      faq: "The tests list of Full Body Checkup includes:",
      list: [
        "Liver Function Test",
        "Thyroid Profile: TSH, T3, T4",
        "Kidney Function Test: Uric Acid, Serum Creatinine, Blood Urea",
        "Hb1AC",
        "Blood and Urine tests",
        "Hepatitis B test",
      ],
    },
  },
];

function Index() {
  const cities = useSelector((state) => state?.city?.navCities);
  const [popUpTimeout, setPopUpTimeout] = useState(60000);

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getTestimonials());
    dispatch(getCityList());
  }, []);

  const scrollTop = () => {
    window.scroll({
      top: 340,
      left: 0,
      behavior: "smooth",
    });
  };

  const testimonialData = useSelector(
    (state) => state.homepageSlice.testimonials
  );

  const cardData = {
    tat_time: "Next Day",
    fasting_time: "12 Hours Fasting Required",
    recommended_age: "18-99 years",
    Availabe: "Availabe",
    home_collection: "available",
  };

  return (
    <>
      <div className="">
        <div className={lpstyles.container_banner}>
          <div className={`${lpstyles.container} mx_auto`}>
            <div className={lpstyles.desktoplogo}>
              <div className={lpstyles.logoRed}>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/69780ca3-4abe-4f88-a130-7a1f182ec0bd.webp"
                  width={150}
                  height={60}
                  alt="logo"
                />
              </div>
            </div>
            <div className={`${lpstyles.mobileView}`}>
              <div style={{ display: "flex" }}>
                <div className={lpstyles.redLogos_milinTest}>
                  <div className={lpstyles.leftSide_lp}>
                    <Image
                      src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/69780ca3-4abe-4f88-a130-7a1f182ec0bd.webp"
                      alt="transparentLOGO}"
                      width={150}
                      height={60}
                    />
                  </div>
                  <div className={lpstyles.rightSide_lp}>
                    <div className={lpstyles.top__bar}>
                      <p>No.1 Diagnostics Lab for me &amp; my family!</p>
                    </div>
                    <div className={lpstyles.bottom__bar}>
                      <span>~Gautam Gambhir</span>
                    </div>
                  </div>
                </div>
              </div>
              <Image
                src="https://redcliffelabs.com/static/media/Gambhi.b6915a86.webp"
                alt="gautam-gambhir"
                width={400}
                height={500}
                style={{
                  borderBottom: "solid 6px #e5184e!important",
                  borderRadius: "5px!important",
                }}
              />
            </div>

            <h1 className={`headingColor ${lpstyles.packageName}`}>
              Special Full Body Check Up ( Combo For 2 )
            </h1>

            <div className={`${lpstyles.lpformDiv} ${lpstyles.desktopView}`} onClick={()=>setPopUpTimeout("600000")}>
              <div className={lpstyles.Report__Params}>
                <div className={`${lpstyles.Report__Test} bg__blue`}>
                  <span>77</span>
                  <span>Tests</span>
                  {/* {results[0] && results[0].parameter > 1 ? "Tests" : "Test"} */}
                </div>
                <div className={lpstyles.Report__rightSide}>
                  <div
                    className={`${lpstyles.Report__Mrp} ${lpstyles.oldPrice}`}
                  >
                    <span>MRP</span>
                    <span
                      style={{
                        textDecoration: "line-through",
                        color: "#dcdcdc",
                      }}
                    >
                      &#8377; {"2499 "}
                    </span>
                  </div>

                  <div className={lpstyles.Report__offerPrice}>
                    <span>Offer Price</span>
                    &#8377; {"999"}
                  </div>
                </div>
              </div>
              <LpForm
                isLp={true}
                // emailType={emailer}
                butname={"SUBMIT"}
                buttonId={"LpTop"}
                formId={"LpTop"}
                packPrice={999}
                position={"Top"}
                CityList={cities}
                lpNumber={"931 126 1990"}
              />
            </div>
          </div>
        </div>
        <div className={`${lpstyles.lpformDiv} my-2 ${lpstyles.mobileView}`} onClick={()=>setPopUpTimeout("600000")}>
          <div className={lpstyles.Report__Params}>
            <div className={`${lpstyles.Report__Test} bg__blue`}>
              <span>77</span>
              Tests
            </div>
            <div className={lpstyles.Report__rightSide}>
              <div className={`${lpstyles.Report__Mrp} ${lpstyles.oldPrice}`}>
                <span>MRP</span>
                <span style={{ textDecoration: "line-through" }}>
                  &#8377; {"2499 "}
                </span>
              </div>

              <div className={lpstyles.Report__offerPrice}>
                <span>Offer Price</span>
                &#8377; {"999"}
              </div>
            </div>
          </div>
          <LpForm
            isLp={true}
            // emailType={emailer}
            buttonId={"LpTop"}
            butname={"SUBMIT"}
            formId={"LpTop"}
            packPrice={499}
            position={"Top"}
            CityList={cities}
            lpNumber={"931 126 1990"}
          />
        </div>
        <div
          className={`${lpstyles.container} ${lpstyles.desktopView}  ${lpstyles.positionRealtive} my-1 mx_auto`}
        >
          <div className={lpstyles.childContainer}>
            <h2 className="headingColor">Test Parameters</h2>
            <span>Now with 77 tests which includes</span>

            <p>
              {
                "CBC, Liver Function Test, Kidney Function Test, Lipid profile, Glucose Fasting, Urine(R/M)"
              }
            </p>
          </div>
        </div>
        {/* <div className={`${lpstyles.faqTitle} bg_light`}>
          <p className="normal_text">{"faq"}</p>
        </div> */}

        <div className={`${lpstyles.desktopView}`}>
          <div style={{ marginTop: "10rem" }}>
            <AvailableCard cardData={cardData} />
          </div>
        </div>

        <div className={lpstyles.newDivOffer}>
          <div className={`${lpstyles.childContainer} ${lpstyles.mobileView}`}>
            <h3 className={lpstyles.mobileestparams}>
              <h4>Test Parameters</h4>
              <span>
                Now with Now with 77 tests which includes <br/> CBC, Liver Function
                Test, Kidney Function Test, Lipid profile, Glucose Fasting,
                Urine(R/M)
              </span>
            </h3>

            {/* <p>{results[0].description}</p> */}

            <div className={`${lpstyles.mobile_benfits}`}>
              <div className={`${lpstyles.mobile_row}`}>
                <div className={`${lpstyles.benfits_cards}`}>
                  <h3>Get Reports in</h3>
                  <span>Next Day</span>
                </div>

                <div className={`${lpstyles.benfits_cards}`}>
                  <h3>Fasting Requirement</h3>
                  <span>12 Hour Fasting Required</span>
                </div>

                <div className={`${lpstyles.benfits_cards}`}>
                  <h3>Home Collection</h3>
                  <span>Availabe</span>
                </div>

                <div className={`${lpstyles.benfits_cards}`}>
                  <h3>Age Group</h3>
                  <span>18 - 19 Years</span>
                </div>
              </div>
            </div>
          </div>

          <div className={lpstyles.topSideDiv}>
            <div className={lpstyles.leftSide_offer}>
              <p>
                1 + 1 Offer{" "}
                <span className={`${lpstyles.span_blue} ${lpstyles.bold}`}>
                  {" "}
                  with{" "}
                </span>
                <span className={lpstyles.span_blue}>Redcliffe Labs</span>
              </p>
            </div>
            <div className={lpstyles.right_sideOfer}>
              <div className={lpstyles.innerBorder}>
                <p className={lpstyles.pintext_offr}>
                  Special Full Body Check up ( Combo for 2 )
                </p>
                <p className={lpstyles.pintext_offr}>
                  @ ₹999{" "}
                  <span className={lpstyles.span_blue}> BOOK 77 Tests</span>
                </p>
                <p className={lpstyles.span_blue}>
                  Which Include Liver, Kidney, Lipid, CBC, Urine(R/M) & Sugar
                </p>
              </div>
            </div>
          </div>
          <div className={lpstyles.BottomDiv}>
            <p className={lpstyles.span_blue}>CALL NOW</p>
            <a href={`tel:+91 931 126 1990`}>
              <button> 931 126 1990 </button>
            </a>
          </div>
        </div>
        {/* <div className={`${lpstyles.faqTitle} bg_light`}>
          <p className="normal_text">{"faq"}</p>
        </div> */}

        

        <WhychooseUs />
        <div style={{ marginTop: "5rem" }}>
          <SafetySteps />
        </div>
        <Featuredon />
        <GoogleReviews props={testimonialData} />
       

        {/* *FAQS */}
        <div className="FAQforLp container mx_auto my-3">
          <h1 className="h1style headSize"> {"Frequently Asked Questions"} </h1>

          <div>
            {FAQ?.length > 0 &&
              FAQ?.map((value, index) => (
                <div key={value.id}>
                  <FaqAccorComponent value={value} />
                </div>
              ))}
          </div>
        </div>
        <Footer footerTel="931 126 1990" showFixedFooter={true} time={popUpTimeout} />
        <div className={lpstyles.mobileFooterDiv}>
          <button id="MobFotterButton" onClick={scrollTop}>
            Book Now
          </button>
        </div>
      </div>
    </>
  );
}

export default Index;
