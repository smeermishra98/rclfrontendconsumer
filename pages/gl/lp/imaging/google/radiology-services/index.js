import React, { useEffect, useState } from "react";
import * as styles from "../../.././../lp/imaging/google/radiology-services/radiology.module.css";
import Calltoaction from "../../../../../../components/Lpcomponent/imagineComponent/CallToAction";
// import checked from "../../assets/checked.svg";
// import Header from "../../components/Header";
// import Footer from "../../components/Footer";
// import card1 from "../../../../src/Assets/newAsset/imaging/mri.svg"
import { WhychooseUs } from "../../../../../../components/Lpcomponent/component";
import { Mri_scan } from "../../../../../../components/Lpcomponent/imagineComponent/data";

// import mri from "../../assets/mri.png";
// import ptscan from "../../assets/ctscanImg.png";
// import ctscan from "../../assets/Outline-1.png";
// import ultraSound from "../../assets/phone.png";
// import mamography from "../../assets/mammography.png";
// import echo from "../../assets/soundAssi.png";
// import x_ray from "../../assets/x-ray.png";
// import TMT from "../../assets/TMT.png";

import Carousel from "react-multi-carousel";
// import Faq from "../../components/Faq";
import GoogleReviews from "../../../../../../components/GoogleReviews";
import { getTestimonials } from "../../../../../../src/slice/HomePageSlice";
import { useSelector, useDispatch } from "react-redux";
import FaqAccorComponent from "../../../../../../components/Lpcomponent/Faqcomponent";
// import { Modal } from "react-responsive-modal";
const mri = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/822030bb-64b5-4bef-be63-d871366087bd.svg";
const ptscan = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/3a9797c8-3b95-4655-bb72-ef8ef6b13904.svg";
const ctscan = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/c0f6b71f-866b-473b-ad4b-0d820002eb8a.svg";
const ultraSound =
"https://staticcdn.redcliffelabs.com/media/gallary-file/None/88f688df-3323-44f9-8b17-5f8670286552.svg";
const mamography =
"https://staticcdn.redcliffelabs.com/media/gallary-file/None/c77b1d65-2ba0-46a2-ab07-059aff06725a.svg";
const echo ="https://staticcdn.redcliffelabs.com/media/gallary-file/None/3c14c157-2b74-4676-aa77-face82f65aab.svg";
const x_ray = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/93a1b6c4-299f-424f-9dab-f2637fd69b19.svg";
const TMT = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/ef5f8e46-7873-4645-9208-b094f0148b2c.svg";



const responsiveOurService = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 5,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 5,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 4,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 2,
  },
};

const RadiologyServices = (props) => {
  let checked =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/c3f0b447-f604-45b2-9a0b-87dba0fd018f.svg";

  const dispatch = useDispatch();
  const [home, setHome] = useState(false);
  const [Lp_ImagingFaq, setLp_ImagineFaq] = useState([]);
  useEffect(() => {
    dispatch(getTestimonials());
  }, []);
  useEffect(() => {
    if (window.screen.width < 780) {
      setHome(true);
    } else {
      setHome(false);
    }
  }, []);
  const testimonialData = useSelector(
    (state) => state.homepageSlice.testimonials
  );
const [popUpTimeout, setPopUpTimeout] = useState(60000);
  return (
    <div>
      {/* <Header /> */}
      <div className={styles.lpImaging}>
        <div className={styles.lpImaginContainer}>
          <div className={styles.lpImgingLeftside}>
            <img
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/9f72807e-aec8-497c-8327-987bdfcd0b58.png"
              className={styles.imglpLogo}
            />

            <div className={styles.mobileBackground}>
              <div className={styles.imagingText}>
                <span className={styles.brightText}>ONE-STOP SOLUTION</span>
                <span className={styles.pinkText}>
                  {" "}
                  for all your imaging needs!
                </span>
                <span className={styles.subText}>
                  Imaging Diagnostic Services Now Under One Roof
                </span>
              </div>
              <div className={styles.ImagingpriceTag}>
                Starts From <span>₹600/-</span>
              </div>
            </div>
            <div className={styles.mri_card}>
              <div className={styles.lpImagingCard}>
                <img src={checked} alt="mri" />
                <span>PET Scan</span>
              </div>
              <div className={styles.lpImagingCard}>
                <img src={checked} alt="mri" />
                <span>MRI Scan</span>
              </div>
              <div className={styles.lpImagingCard}>
                <img src={checked} alt="mri" />
                <span>CT Scan</span>
              </div>
              <div className={styles.lpImagingCard}>
                <img src={checked} />
                <span>Ultrasound</span>
              </div>
              <div className={styles.lpImagingCard}>
                <img src={checked} alt="mri" />
                <span>Mammography</span>
              </div>
              <div className={styles.lpImagingCard}>
                <img src={checked} alt="mri" />
                <span>ECHO</span>
              </div>
              <div className={styles.lpImagingCard}>
                <img src={checked} alt="mri" />
                <span>X-Ray</span>
              </div>
              <div className={styles.lpImagingCard}>
                <img src={checked} alt="mri" />
                <span>TMT</span>
              </div>
            </div>
          </div>

          <div className={styles.lpImgingRightside}>
            <div className={styles.imagingSubmit}>
              <div className={styles.lpImagingFormDiv}>
                <form id="lpImagingFormDiv" onClick={()=>setPopUpTimeout("600000")}>
                  <div className={styles.form__div}>
                    <p
                      style={{
                        fontSize: "1.7rem",
                        color: "#FFFFFF",
                        marginBottom: "1.5rem",
                      }}
                    >
                      with the largest radiology network in India{" "}
                    </p>
                    <div>
                      <div className={`${styles.form__input} ${styles.numBox}`}>
                        <span className={styles.userIcon}>
                          <svg
                            stroke="currentColor"
                            fill="currentColor"
                            strokeWidth="0"
                            viewBox="0 0 496 512"
                            height="1em"
                            width="1em"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M248 8C111 8 0 119 0 256s111 248 248 248 248-111 248-248S385 8 248 8zm0 96c48.6 0 88 39.4 88 88s-39.4 88-88 88-88-39.4-88-88 39.4-88 88-88zm0 344c-58.7 0-111.3-26.6-146.5-68.2 18.8-35.4 55.6-59.8 98.5-59.8 2.4 0 4.8.4 7.1 1.1 13 4.2 26.6 6.9 40.9 6.9 14.3 0 28-2.7 40.9-6.9 2.3-.7 4.7-1.1 7.1-1.1 42.9 0 79.7 24.4 98.5 59.8C359.3 421.4 306.7 448 248 448z"></path>
                          </svg>
                        </span>
                        <div className={styles.inputDiv}>
                          <input
                            type="text"
                            style={{ border: "none" }}
                            placeholder="Enter Name"
                            value=""
                          />
                        </div>
                      </div>
                      <span className={styles.FormError}></span>
                      <div className={styles.displayNone} id="cityList"></div>
                    </div>

                    <div>
                      <div className={`${styles.form__input} ${styles.numBox}`}>
                        <span className={styles.numIcon}>+91</span>
                        <div className={styles.inputDiv}>
                          <input
                            type="text"
                            style={{ border: "none" }}
                            placeholder="Enter Phone Number"
                            required=""
                            value=""
                          />
                        </div>
                      </div>
                      <span className={styles.FormError}></span>
                    </div>

                    <div className={styles.citySelect}>
                      <span className={styles.locIcon}>
                        {" "}
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          strokeWidth="0"
                          viewBox="0 0 288 512"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M112 316.94v156.69l22.02 33.02c4.75 7.12 15.22 7.12 19.97 0L176 473.63V316.94c-10.39 1.92-21.06 3.06-32 3.06s-21.61-1.14-32-3.06zM144 0C64.47 0 0 64.47 0 144s64.47 144 144 144 144-64.47 144-144S223.53 0 144 0zm0 76c-37.5 0-68 30.5-68 68 0 6.62-5.38 12-12 12s-12-5.38-12-12c0-50.73 41.28-92 92-92 6.62 0 12 5.38 12 12s-5.38 12-12 12z"></path>
                        </svg>{" "}
                      </span>
                      <input
                        type="text"
                        style={{ border: "none" }}
                        placeholder="Enter City"
                        value=""
                      />
                    </div>

                    <div style={{ marginTop: "2rem" }}>
                      <div
                        className={`${styles.form__input} ${styles.lastInput}`}
                      >
                        <div
                          className={`${styles.lastInputDiv} ${styles.LInputDiv} ${styles.uploadText}`}
                        >
                          <input
                            style={{ height: "3rem", border: "none" }}
                            placeholder="Enter test name or upload prescription"
                            value=""
                          />
                          <label
                            style={{
                              display: "flex",
                              fontSize: "1.9rem",
                              color: "gray",
                            }}
                          >
                            <input
                              type="file"
                              hidden=""
                              id="upload"
                              style={{ border: "1px solid #000" }}
                              placeholder="Enter test name or upload prescription"
                            />
                            <div
                              style={{ width: "5rem" }}
                              className={`${styles.lastuserIcon} ${styles.uploadIcon}`}
                            >
                              <svg
                                stroke="currentColor"
                                fill="currentColor"
                                strokeWidth="0"
                                viewBox="0 0 16 16"
                                height="1em"
                                width="1em"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path d="M4.5 3a2.5 2.5 0 0 1 5 0v9a1.5 1.5 0 0 1-3 0V5a.5.5 0 0 1 1 0v7a.5.5 0 0 0 1 0V3a1.5 1.5 0 1 0-3 0v9a2.5 2.5 0 0 0 5 0V5a.5.5 0 0 1 1 0v7a3.5 3.5 0 1 1-7 0V3z"></path>
                              </svg>
                            </div>
                          </label>
                        </div>
                      </div>
                      <span className={styles.FormError}> </span>
                    </div>

                    <button
                      id="ImagingLpTop"
                      type="submit"
                      disabled=""
                      className={styles.disabled}
                    >
                      SUBMIT
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.imagine_Ourpackage_Lp}>
        <div className={styles.parentDivImagine}>
          <div className={styles.imagine_heading}>
            <h2 className={styles.textPink}>Our Services</h2>
            <span>All Imaging Services Under One Roof</span>
          </div>
          <div className="mobileImagineDiv">
            <div className={styles.imagineCardRow}>
              <div className={styles.react_multi_carousel_list}>
                <Carousel
                  swipeable={true}
                  draggable={false}
                  showDots={false}
                  responsive={responsiveOurService}
                  ssr={true}
                  infinite={true}
                  autoPlay={true}
                  autoPlaySpeed={2500}
                  transitionDuration={200}
                >
                  <div className={styles.cardImagine}>
                    <img src={mri} />
                    <span className={styles.textBlue}>MRI Scan</span>
                  </div>
                  <div className={styles.cardImagine}>
                    <img src={ptscan} />
                    <span className={styles.textBlue}>PET Scan</span>
                  </div>

                  <div className={styles.cardImagine}>
                    <img src={ctscan} />
                    <span className={styles.textBlue}>CT Scan</span>
                  </div>

                  <div className={styles.cardImagine}>
                    <img src={ultraSound} />
                    <span className={styles.textBlue}>Ultrasound</span>
                  </div>

                  <div className={styles.cardImagine}>
                    <img src={mamography} />
                    <span className={styles.textBlue}>Mammography</span>
                  </div>
                  <div className={styles.cardImagine}>
                    <img src={echo} />
                    <span className={styles.textBlue}>ECHO</span>
                  </div>
                  <div className={styles.cardImagine}>
                    <img src={x_ray} />
                    <span className={styles.textBlue}>X-Ray</span>
                  </div>
                  <div className={styles.cardImagine}>
                    <img src={TMT} />
                    <span className={styles.textBlue}>TMT</span>
                  </div>
                </Carousel>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.MobilePackageCard}>
        <p>Our Services</p>
        <span>All Imaging Service Under one roof</span>
        <div style={{margin:'2rem 0px'}}>
          <div className={styles.lpImagingCardServices}>
            <img src={mri} alt="mri" />
            <span>MRI Scan</span>
          </div>
          <div className={styles.lpImagingCardServices}>
            <img src={ptscan} alt="pet-scan" />
            <span>PET Scan</span>
          </div>
          <div className={styles.lpImagingCardServices}>
            <img src={ctscan} alt="ct-scan" />
            <span>CT Scan</span>
          </div>
          <div className={styles.lpImagingCardServices}>
            <img src={ultraSound} alt="ultrasound" />
            <span>Ultrasound</span>
          </div>
          <div className={styles.lpImagingCardServices}>
            <img src={mamography} alt="mamography" />
            <span>Mammography</span>
          </div>
          <div className={styles.lpImagingCardServices}>
            <img src={echo} alt="echo" />
            <span>ECHO</span>
          </div>
          <div className={styles.lpImagingCardServices}>
            <img src={x_ray} alt="x-ray" />
            <span>X-Ray</span>
          </div>
          <div className={styles.lpImagingCardServices}>
            <img src={TMT} alt="tmt" />
            <span>TMT</span>
          </div>
        </div>
      </div>

      <GoogleReviews props={testimonialData} />
      <br />
      <br />
      <WhychooseUs />
      <Calltoaction />

      {/*FAQ S*/}
      <div className="FAQforLp container mx_auto my-3">
        {Mri_scan?.length > 0 && (
          <h1 className="h1style headSize">
            {" "}
            {!home ? "Frequently Asked Questions" : "FAQs"}{" "}
          </h1>
        )}
        {Mri_scan?.length > 0 &&
          Mri_scan?.map((value, index) => (
            <div key={index}>
              <FaqAccorComponent value={value} />
            </div>
          ))}
      </div>
      <div className={styles.ImagineDiscalimer}>
        <span>
          Disclaimer: As per &quot;Pre-Natal Diagnostic Techniques (Regulation and
          prevention of Misuse) Act, 1994&quot;, our labs strictly does not determine
          the sex of the fetus.
        </span>
      </div>
    </div>
  );
};
export default RadiologyServices;
