import React, { useEffect, useState } from "react";
import * as styles from "../../pages/lp7/lp7.module.css";
// import Header from "../../components/Header";
import Image from "next/legacy/image";
import { store } from "../../src/store";
import {
  WhychooseUs,
  SafetySteps,
  Featuredon,
} from "../../components/Lpcomponent/component";
import Apointment from "../../components/Apointment/Apointment";
import { FaUserCircle } from "react-icons/fa";
import { FaMapPin } from "react-icons/fa";
import Modal from "react-responsive-modal";
import GoogleReviews from "../../components/GoogleReviews";
import { unwrapResult } from "@reduxjs/toolkit";
import { getLpdata } from "../../src/slice/Lp9Slice";
import { fetchLpPackageDetail } from "../../src/slice/LpPageSlice";
import { useSelector, useDispatch } from "react-redux";
import { getTestimonials } from "../../src/slice/HomePageSlice";
import { getCityList } from "../../src/slice/citySlice";
import { generateLead } from "../../src/slice/HomePageSlice";
import { useRouter } from "next/router";
import PopUpNotificationModal from "../../components/PopUpNotificationModal/PopUpNotificationModal";
import FaqAccorComponent from "../../components/Lpcomponent/Faqcomponent";
// import Footer, { Fixedfooter } from "../../pages/lp5/LpFooter";
// import { Modal } from "react-responsive-modal";
import {
  verifyUserNumber,
  verifyUserNumberOnBlur,
  getFormattedNumber,
} from "../../components/Lpcomponent/FormValidationFunction";

function Lp7({ packageDetail }) {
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

  const location = useRouter();
  // const packageDetail = lpdata?.results?.at[0]


  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);
  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);
  const onOpenModal2 = () => setOpen2(true);
  const onCloseModal2 = () => setOpen2(false);
  const [userName, setUsername] = useState("");
  const [nameError, setNameError] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [userCity, setUserCity] = useState("");
  const [cityError, setCityError] = useState("");
  const [disable, setDisable] = useState("true");
  const [displayCityList, setDisplayList] = useState(true);
  const [mobile, setMobile] = useState(false);
  const [popUpTimeout, setPopUpTimeout] =useState(60000);
  const dispatch = useDispatch();
  let citiesObj = useSelector((state) => state.city);
  let cities = citiesObj?.navCities;

  const setInputcity = (val) => {
    setUserCity(val);
    setDisplayList(false);
  };

  const scrollTop = () => {
    window.scroll({
      top: 340,
      left: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    dispatch(getCityList());
  }, []);

  useEffect(() => {
    if (
      userName == "" ||
      userCity == "" ||
      userPhone == "" ||
      nameError != "" ||
      phoneError != "" ||
      cityError != ""
    ) {
      setDisable(true);
    } else {
      setDisable(false);
    }

  }, [userName, userCity, userPhone, nameError, phoneError, cityError]);

  useEffect(() => {
    dispatch(getCityList());
    dispatch(getTestimonials());
  }, []);

  useEffect(() => {
    const data = dispatch(fetchLpPackageDetail());
  }, []);

  const handelUserName = (e) => {
    // setshowPopUp()
    setUsername(e.target.value);
    const characterRegex = /^([A-Za-z]+[ ]?)+$/;
    setNameError("");
    if (!e.target.value.match(characterRegex)) {
      setNameError("invalid user name");
    }
    if (e.target.value == "") {
      setNameError("");
    }
  };

  const handlePhoneValidationOnBlur = () => {
    verifyUserNumberOnBlur(userPhone, setPhoneError, "withoutPrefix");
  };

  //HANDEL USEPHONE FUNCTION BELOW THIS COMMENT 1
  const handelPhoneChange = (e) => {
    // setUserPhone(e.target.value);
    // setPhoneEror("");
    const newNumber = e.target.value.replaceAll("-", "");
    if (newNumber.length <= 10) {
      verifyUserNumber(newNumber, setUserPhone, setPhoneError, "withoutPrefix");
    } else {
      e.target.value = getFormattedNumber(userPhone);
    }
  };
  const validatePhoneNumber = () => {
    let phoneno = /^\d{10}$/;
    if (userPhone == "") {
      setPhoneError("");
    } else if (
      !userPhone.match(phoneno) ||
      parseInt(userPhone[0]) < 6 ||
      userPhone.length < 10
    ) {
      setPhoneError("Enter a valid number");
    } else {
      setPhoneError("");
    }
  };

  const handelCityChange = (e) => {
    setUserCity(e.target.value);
    const characterRegex = /^([A-Za-z]+[ ]?)+$/;
    setCityError("");
    if (!e.target.value.match(characterRegex)) {
      setCityError("invalid city name");
    }
    if (e.target.value == "") {
      setCityError("");
    }
    setDisplayList(true);
  };

  const handelSubmitForm = (e) => {
    e.preventDefault();
    const data = {
      body: {
        name: userName,
        phone_no: userPhone,
        city: userCity,
        message: "",
        source: "google_lp",
        url: "https://redcliffelabs.com" + location?.asPath,
      },
    };

    dispatch(generateLead(data));
    setUsername("");
    setUserPhone("");
    setUserCity("");
    onOpenModal2();
  };

  const testimonialData = useSelector(
    (state) => state.homepageSlice.testimonials
  );

  return (
    <div>
      {/* <Header /> */}
      <div className={styles.lp7}>
        <div className={styles.lp7Main}>
          <div className={styles.mobileViewHeader}>
            <span style={{ padding: "1rem 2rem" }}>
              <Image
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/69780ca3-4abe-4f88-a130-7a1f182ec0bd.webp"
                width={140}
                height={50}
                alt="logo"
                style={{ margin: "0px 3rem" }}
              />
            </span>
          </div>
          <div className={styles.MobileBaneer}>
            <div>
              <div className={`${styles.lp7Leftside} ${styles.flex1}`}>
                <div className={styles.packContainer}>
                  <h1>{packageDetail?.name}</h1>
                  <h4 className={styles.testParams_New}>
                    Test Parameters :
                    {location.pathname.includes("/smart-full-body-checkup")
                      ? 71
                      : packageDetail && packageDetail.parameter
                      ? packageDetail.parameter
                      : null}{" "}
                    {packageDetail?.parameter == 1 ? "Test" : "Tests"}
                  </h4>
                  <p className={styles.pacDesc}>
                    {packageDetail && packageDetail.description
                      ? packageDetail.description
                      : null}
                  </p>
                </div>
              </div>
              <div className={styles.CardInfo}>
                <div className={styles.packMobileCard}>
                  <Image
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/d152d70c-9b73-4a04-bf4a-d715784d2177.svg"
                    width={16}
                    height={16}
                    alt="get-reports"
                  />
                  <span className={styles.tatDetails}>
                    <span
                      style={{
                        color: "#a2a2a2",
                        fontSize: "14px",
                        fontWeight: "normal",
                      }}
                    >
                      Get Reports in
                    </span>
                    <span style={{ fontWeight: "bold" }}> Next Day</span>
                  </span>
                </div>
              </div>
              <div className={styles.CardInfo}>
                <div className={styles.packMobileCard}>
                  <Image
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/d152d70c-9b73-4a04-bf4a-d715784d2177.svg"
                    width={16}
                    height={16}
                    alt="no-fasting"
                  />
                  <span className={styles.tatDetails}>
                    <span
                      style={{
                        color: "#a2a2a2",
                        fontSize: "14px",
                        fontWeight: "normal",
                      }}
                    >
                      Fasting Required
                    </span>
                    <span style={{ fontWeight: "bold" }}>
                      {" "}
                      No Fasting Required
                    </span>
                  </span>
                </div>
              </div>
              <div className={styles.CardInfo}>
                <div className={styles.packMobileCard}>
                  <Image
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/d152d70c-9b73-4a04-bf4a-d715784d2177.svg"
                    width={16}
                    height={16}
                    alt="available"
                  />
                  <span className={styles.tatDetails}>
                    <span
                      style={{
                        color: "#a2a2a2",
                        fontSize: "14px",
                        fontWeight: "normal",
                      }}
                    >
                      Home Colection
                    </span>
                    <span style={{ fontWeight: "bold" }}> Available</span>
                  </span>
                </div>
              </div>

              <div className={styles.CardInfo}>
                <div className={styles.packMobileCard}>
                  <Image
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/d152d70c-9b73-4a04-bf4a-d715784d2177.svg"
                    width={16}
                    height={16}
                    alt="age-group"
                  />
                  <span className={styles.tatDetails}>
                    <span
                      style={{
                        color: "#a2a2a2",
                        fontSize: "14px",
                        fontWeight: "normal",
                      }}
                    >
                      Age Group
                    </span>
                    <span style={{ fontWeight: "bold" }}> 18-99</span>
                  </span>
                </div>
              </div>
            </div>

            <div className={styles.SubmitFormLp}>
              <div className={styles.lpFormTop}>
                <div className={styles.blueDiv}>
                  <span>
                    {location.pathname.includes("/smart-full-body-checkup")
                      ? 71
                      : packageDetail && packageDetail.parameter
                      ? packageDetail.parameter
                      : null}{" "}
                  </span>
                  <span>Tests </span>
                </div>
                <div className={`${styles.Mrp} ${styles.nextChild}`}>
                  <span> MRP</span>
                  <span style={{ textDecoration: "line-through" }}>
                    ₹{packageDetail?.package_price}
                  </span>
                </div>
                <div className={`${styles.offer} ${styles.nextChild}`}>
                  <span>Offer Price</span>
                  <span style={{ fontWeight: "800" }}>
                    ₹{packageDetail?.offer_price}
                  </span>
                </div>
              </div>
              <div className={styles.BookTest}>
                <span style={{ marginLeft: "2rem" }}>Book Your Test</span>
                <div className={styles.freeSample}>
                  With{" "}
                  <span style={{ fontWeight: "600" }}>
                    {" "}
                    &nbsp; HOME SAMPLE COLLECTION
                  </span>
                </div>
              </div>
              <div className={styles.mobileDivForm}>
                <form
                  onSubmit={handelSubmitForm}
                  className={styles.lpform7}
                  id="LpForm"
                  onClick={()=>setPopUpTimeout("600000")}
                >
                  <div className={styles.lpInput}>
                    <div className={styles.inputTop}>
                      <span className={styles.userIcon}>
                        <FaUserCircle />
                      </span>
                      <input
                        id="zywWhS7eKC"
                        placeholder="Enter Name"
                        onChange={handelUserName}
                        value={userName}
                        required
                      />
                    </div>
                    <span className={styles.FormError}>{nameError}</span>
                  </div>
                  <div className={styles.lpInput}>
                    <div className={styles.inputTop}>
                      <span
                        className={styles.d_flex}
                        style={{ fontSize: "14px" }}
                      >
                        +91
                      </span>
                      <input
                        id="zn19vtwW13"
                        type="text"
                        placeholder="Enter Phone Number"
                        onChange={handelPhoneChange}
                        onBlur={handlePhoneValidationOnBlur}
                        value={
                          userPhone !== "" ? getFormattedNumber(userPhone) : ""
                        }
                        required
                      />
                    </div>
                    <span className={styles.FormError}>{phoneError}</span>
                  </div>
                  <div className={styles.lpInput}>
                    <div className={styles.inputTop}>
                      <span className={styles.locIcon}>
                        <FaMapPin />{" "}
                      </span>
                      <input
                        id="PKydt5tXuh"
                        placeholder="Enter City"
                        onChange={handelCityChange}
                        value={userCity}
                      />
                      <span className={styles.FormError}>{cityError}</span>
                      <div
                        className={
                          userCity && userCity !== ""
                            ? styles.newcityList
                            : styles.displayNone
                        }
                        id="cityList"
                      >
                        {userCity !== "" && !cityError && cities.cities
                          ? cities.cities
                              .filter((name) => {
                                if (userCity == "") {
                                  return name;
                                } else if (
                                  name
                                    .toLowerCase()
                                    .includes(userCity.toLowerCase())
                                ) {
                                  return name;
                                }
                              })
                              .map((values, index) => {
                                if (index < 2) {
                                  return (
                                    <>
                                      <div
                                        onClick={() => setInputcity(values)}
                                        key={index}
                                        className={
                                          displayCityList
                                            ? `${styles.cityListVal}`
                                            : `${styles.displayNone}`
                                        }
                                      >
                                        <span>{values}</span>
                                      </div>
                                    </>
                                  );
                                }
                              })
                          : null}
                      </div>
                    </div>
                    <span className={styles.error}></span>
                    <div className={styles.displayNone} id="cityList"></div>
                  </div>
                  <button
                    id="LpTop"
                    type="submit"
                    disabled={disable}
                    className={disable ? styles.disabled_btn : styles.submt_btn}
                  >
                    Book Test Now
                  </button>
                </form>
              </div>
            </div>
          </div>

          <div className={styles.lp7container}>
            <div
              className={`${styles.lp7Leftside} ${styles.hideMobile} ${styles.flex1}`}
            >
              <div className={styles.packContainer}>
                <h1>{packageDetail?.name}</h1>

                <h4 className={styles.testParams}>
                  Test Parameters :
                  {location.pathname.includes("/smart-full-body-checkup")
                    ? 71
                    : packageDetail && packageDetail.parameter
                    ? packageDetail.parameter
                    : null}{" "}
                  {packageDetail?.parameter == 1 ? "Test" : "Tests"}
                </h4>

                <p className={styles.pacDesc}>
                  {packageDetail && packageDetail.description
                    ? packageDetail.description
                    : null}
                </p>

                <div
                  className={`${styles.lp7paarentForm} ${styles.hideMobile}`}
                >
                  <div className={styles.packagePrice}>
                    {packageDetail &&
                    packageDetail.package_price &&
                    packageDetail.offer_price ? (
                      <div>
                        <span className={styles.Mrplp7}>
                          @ ₹{packageDetail?.package_price}
                        </span>
                        <span className={styles.OfferPricelp7}>
                          ₹{packageDetail?.offer_price}
                        </span>
                      </div>
                    ) : (
                      <div></div>
                    )}
                  </div>
                  <form
                    onSubmit={handelSubmitForm}
                    className={styles.lpform7}
                    id="LpFrom"
                    onClick={()=>setPopUpTimeout("600000")}
                  >
                    <div className={styles.lpInput}>
                      <div className={styles.inputTop}>
                        <span className={styles.userIcon}>
                          <FaUserCircle />
                        </span>
                        <input
                          id="zywWhS7eKC"
                          type="text"
                          placeholder="Enter Name"
                          onChange={handelUserName}
                          value={userName}
                          required
                        />
                      </div>
                      <span className={styles.FormError}>{nameError}</span>
                    </div>
                    <div className={styles.lpInput}>
                      <div className={styles.inputTop}>
                        <span
                          className={styles.d_flex}
                          style={{ fontSize: "14px" }}
                        >
                          +91
                        </span>
                        <input
                          id="zn19vtwW13"
                          placeholder="Enter Phone Number"
                          onChange={handelPhoneChange}
                          onBlur={() => validatePhoneNumber()}
                          value={userPhone}
                          required
                        />
                      </div>
                      <span className={styles.FormError}>{phoneError}</span>
                    </div>
                    <div className={styles.lpInput}>
                      <div className={styles.inputTop}>
                        <span className={styles.locIcon}>
                          <FaMapPin />{" "}
                        </span>
                        <input
                          id="PKydt5tXuh"
                          placeholder="Enter City"
                          onChange={handelCityChange}
                          value={userCity}
                        />
                        <span className={styles.FormError}>{cityError}</span>
                        <div
                          className={
                            userCity && userCity !== ""
                              ? styles.newcityList
                              : styles.displayNone
                          }
                          id="cityList"
                        >
                          {userCity !== "" && !cityError && cities.cities
                            ? cities.cities
                                .filter((name) => {
                                  if (userCity == "") {
                                    return name;
                                  } else if (
                                    name
                                      .toLowerCase()
                                      .includes(userCity.toLowerCase())
                                  ) {
                                    return name;
                                  }
                                })
                                .map((values, index) => {
                                  if (index < 2) {
                                    return (
                                      <>
                                        <div
                                          onClick={() => setInputcity(values)}
                                          key={index}
                                          className={
                                            displayCityList
                                              ? `${styles.cityListVal}`
                                              : `${styles.displayNone}`
                                          }
                                        >
                                          <span>{values}</span>
                                        </div>
                                      </>
                                    );
                                  }
                                })
                            : null}
                        </div>
                      </div>
                      <span className={styles.error}></span>
                      <div className={styles.displayNone} id="cityList"></div>
                    </div>

                    {/* <button
                      id="LpTop"
                      type="submit"
                      disabled=""
                      className={`${styles.disabled} ${styles.submitButton}`}
                      style={{ width: "100%" }}
                    >
                      Book Test Now
                    </button> */}
                    <button
                      id="LpTop"
                      type="submit"
                      disabled={disable}
                      className={
                        disable ? styles.disabled_btn : styles.submt_btn
                      }
                    >
                      Book Test Now
                    </button>
                  </form>
                </div>
              </div>
            </div>

            <div className={`${styles.lp7RightSide} ${styles.flex1}`}>
              <div className={`${styles.redLogo} ${styles.hideMobile}`}>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/a0f82e2b-5cee-4694-a972-2514e9bd3694.svg"
                  width={140}
                  height={50}
                  alt="logo"
                />
              </div>
              <div className={styles.lpimageContainer_New}>
                <img
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/8b364f1e-f4ac-4d66-bb31-c0526de71a25.png"
                  alt="banner"
                  width="100%"
                  height="100%"
                />
              </div>
            </div>
          </div>
          <div className={styles.spaceContiner}></div>
          <div className={`${styles.newCardslp} ${styles.hideMobile}`}>
            <div className={styles.NewlpDivRow}>
              <div className={styles.lpcards}>
                <div className={styles.card__imglp}>
                  <Image
                    width={52}
                    height={52}
                    src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/ac337b36-2d09-4dff-81e9-4de9ad5e805e.webp"
                    alt="get-reports"
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>Get Reports in</span>
                  <span className={styles.redHeading}>Next Day</span>
                </div>
              </div>

              <div className={styles.lpcards}>
                <div className={styles.card__imglp}>
                  <Image
                    width={52}
                    height={52}
                    src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/9744cfba-3b7d-478e-b33d-cb4a82a2404b.webp"
                    alt="fasting-required"
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>
                    Fasting Requirement
                  </span>
                  <span className={styles.redHeading}>
                    12 Hours Fasting Required
                  </span>
                </div>
              </div>

              <div className={styles.lpcards}>
                <div className={styles.card__imglp}>
                  <Image
                    width={52}
                    height={52}
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/365b77d0-1404-4a54-ba19-5dec81bec29c.svg"
                    alt="home-collection"
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>Home Collection</span>
                  <span className={styles.redHeading}>Available</span>
                </div>
              </div>

              <div className={styles.lpcards}>
                <div className={styles.card__imglp}>
                  <Image
                    width={52}
                    height={52}
                    src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/94275e49-7aaf-4718-ae5c-02564223b533.webp"
                    alt="age-group"
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>Age Group</span>
                  <span className={styles.redHeading}>18-99 years</span>
                </div>
              </div>
            </div>
          </div>

          <WhychooseUs />
          <br />
          <br />
          <SafetySteps safetyColor="#e5184e" />
          <Apointment
            parentPath="lpPage"
            img={
              "https://staticcdn.redcliffelabs.com/media/gallary-images/None/76164f75-aed7-4ac1-a401-c23961ee59e7.webp"
            }
            butname="BOOK TEST NOW"
          />
          <Featuredon />
          <GoogleReviews props={testimonialData} />

          {/* <Faq /> */}
          {/**FAQS */}
          <div className="FAQforLp container mx_auto my-3">
            {faq?.length > 0 && (
              <h1 className="h1style headSize">
                {" "}
                {mobile
                  ? "Frequently Asked Questions"
                  : "Frequently Asked Questions"}{" "}
              </h1>
            )}
            {faq?.length > 0 &&
              faq?.map((value, index) => (
                <div key={index}>
                  <FaqAccorComponent value={value} />
                </div>
              ))}
          </div>
        </div>
        <br />
        {/* <FooterLp /> */}
        {/* <Footer footerTel="898 898 8585" time={popUpTimeout} /> */}
        {/* <div className={`${styles.desktopView}`}>
          <Fixedfooter />
        </div>
        <div className={styles.mobileFooterDiv}>
          <button id="MobFotterButton" onClick={scrollTop}>
            Book Now
          </button>
        </div> */}
        {/* <ScrolltoTop /> */}
      </div>

      <Modal
        open={open2}
        onClose={onCloseModal2}
        center
        classNames={{
          overlay: "customOverlay",
          modal: `${styles.modalpop2}`,
        }}
      >
        <div className={styles.message}>
          <p className={styles.leadMessage}>
            We have received your information. We shall call you in few minutes
            to confirm the details. For any queries please call us at{" "}
            <a href="tel:+91-898 898 8585" style={{ color: "#0000ff" }}>
              898 898 8585
            </a>{" "}
            - Team Redcliffe Labs
          </p>
        </div>
      </Modal>

      {/* Notification popup */}
      <PopUpNotificationModal time={popUpTimeout}/>
    </div>
  );
}

export async function getServerSideProps(context) {
  const data = {
    slug: context?.params?.Lp7Slug,
  };

  const lpdataResp = await store.dispatch(getLpdata(data));
  const lpdata = unwrapResult(lpdataResp);
  return {
    props: {
      packageDetail: lpdata?.results[0],
    },
  };
}

export default Lp7;
