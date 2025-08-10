import React, { useState, useEffect, useRef } from "react";
import styles from "./Lp8InstaPageV2.module.css";
import GoogleReviews from "../GoogleReviews";
import FaqAccorComponent from "../Lpcomponent/Faqcomponent";
import { getTestimonials } from "../../src/slice/HomePageSlice";
import CloseIcon from "@mui/icons-material/Close";
import { Modal, Box } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { getCityList } from "../../src/slice/citySlice";
import Image from "next/legacy/image";
import { useRouter } from "next/router";
import { FaUserCircle } from "react-icons/fa";
import { FaMapPin } from "react-icons/fa";
import { RiWhatsappFill } from "react-icons/ri";
import {
  verifyUserNumber,
  verifyUserNumberOnBlur,
  getFormattedNumber,
} from "../Lpcomponent/FormValidationFunction";
import axios from "axios";
import FooterLpNew from "../FooterLpNew";
import { Scroll } from "../Scrolltotop/scroll";
import FeaturedOn from "../Lp8Comp/FeaturedOn/FeaturedOn";
import WhyChoose from "../WhyChooseLp/WhyChoose";
import { useDeviceType } from "../../customHooks";
import { Radio } from "@mui/material";
import GuideForInsta from "./GuideForInsta/GuideForInsta";
import PrivacyCheckbox from "../PrivacyCheckbox";
import Link from "next/link";
import { Hash256 } from "../../common/utils";
function Lp8InstaPage({
  cmsdata,
  sysdata,
  testimonialsData,
  packageData,
  promotionalPackageName,
  numberLabCityData,
}) {
  const deviceType = useDeviceType();
  const cities = useSelector((state) => state?.city?.navCities);
  const [open, setOpen] = useState(false);
  const [disable, setDisable] = useState(true);
  const dispatch = useDispatch();
  const router = useRouter();
  const [open2, setOpen2] = useState(false);
  const onOpenModal2 = () => setOpen2(true);
  const onCloseModal2 = () => setOpen2(false);
  const [userName, setUserName] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [userCity, setUserCity] = useState("");
  const [cityError, setCityError] = useState("");
  const [nameError, setNameEror] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [displayCityList, setDisplayList] = useState(false);
  const [success, setSuccess] = useState("");
  const [optin, setOptIn] = useState(false);
  const [showBtn, setShowBtn] = useState();
  const [show, setShow] = useState(false);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [privacyCheckbox, setPrivacyCheckbox] = useState(true);
  const [notselectedPackage, setNotselectedPackage] = useState(false);
  const inputEl = useRef(null);
  const onButtonClick = () => {
    inputEl.current.focus();
  };

  useEffect(() => {
    if (userData) {
      setShow(true);
    }
  }, []);

  useEffect(() => {
    if (
      userName == "" ||
      userCity == "" ||
      userPhone == "" ||
      nameError != "" ||
      phoneError != "" ||
      cityError != "" ||
      !privacyCheckbox
    ) {
      setDisable(true);
    } else {
      setDisable(false);
    }
  }, [userName, userCity, userPhone, nameError, phoneError, cityError, privacyCheckbox]);

  const setInputcity = (val) => {
    setUserCity(val);
    setDisplayList(false);
  };

  const testimonialData = useSelector(
    (state) => state.homepageSlice.testimonials
  );

  useEffect(() => {
    dispatch(getTestimonials());
    dispatch(getCityList());
  }, []);

  const handelUserName = (e) => {
    setUserName(e.target.value);
    const characterRegex = /^([A-Za-z]+[ ]?)+$/;
    setNameEror("");
    if (!e.target.value.match(characterRegex)) {
      setNameEror("invalid user name");
    }
    if (e.target.value == "") {
      setNameEror("");
    }
  };

  const handlePhoneValidationOnBlur = () => {
    verifyUserNumberOnBlur(userPhone, setPhoneError, "withoutPrefix");
  };

  //HANDEL USEPHONE FUNCTION BELOW THIS COMMENT 1
  const handelPhoneChange = (e) => {
    const newNumber = e.target.value.replaceAll("-", "");
    if (newNumber.length <= 10) {
      verifyUserNumber(newNumber, setUserPhone, setPhoneError, "withoutPrefix");
    } else {
      e.target.value = getFormattedNumber(userPhone);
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

  const handlePackageChange = (e) => {
    let packData = packageData?.find(
      (pack) => Number(pack?.id) === Number(e.target.value)
    );
    setSelectedPackage(packData);
  };

  const generateLeadForm = async (e, id) => {
    e.preventDefault();
    if (!selectedPackage) {
      setNotselectedPackage(true);
      return;
    }
    const package_Name = selectedPackage?.name;
    const package_Price = selectedPackage?.price;

    if (verifyUserNumberOnBlur(userPhone, setPhoneError, "withoutPrefix")) {
      const lp_url = `${process.env.BASE_URL}${router?.asPath}`;
      const [path, query_param] = lp_url.split("?");
      let url2 = "";
      if (query_param) {
        url2 = path + "/" + id + "?" + query_param;
      } else {
        url2 = path + "/" + id;
      }
      let data = {
        body: {
          name: userName?.trim(),
          phone_no: userPhone,
          city: userCity?.trim(),
          optin: optin,
          source: cmsdata?.lead_source
            ? cmsdata?.lead_source
            : deviceType === "mobile"
              ? "Ecommerce-mWeb"
              : "Ecommerce-Web",
          url: url2,
          package_name: package_Name?.trim(),
          price: package_Price?.replaceAll("₹", "").trim(),
          optin_data_process: privacyCheckbox
        },
      };
      if (!phoneError && !nameError && !cityError) {
        axios.post(
          `${process.env.GENERATE_LEAD}generate-lead-by-user/`,
          data.body
        );
        window.dataLayer = window.dataLayer || [];

        await Hash256(userPhone).then((hash) =>
          window.dataLayer.push({ event: "ei_form_submit", ph256: `${hash}` })
        );
        setUserName("");
        setUserPhone("");
        setUserCity("");
        setOptIn(false);
        setSelectedPackage();
        setOpenSuccessModal(true);
        setNotselectedPackage(null);
        localStorage.setItem("userData", JSON.stringify(userData));
      }
      const { version, ...moengageEvent } = data.body;
      window.Moengage?.track_event("generate_lead", {
        ...moengageEvent,
        version: "v5",
      });
    }
  };

  const userData = {
    phone: userPhone,
    name: userName,
    city: userCity,
  };
  useEffect(() => {
    let userInfo = JSON.parse(localStorage.getItem("userData"));
    if (userInfo) {
      setUserName(userInfo?.name);
      setUserPhone(userInfo?.phone);
      setUserCity(userInfo?.city);
    }
  }, []);

  useEffect(() => {
    if (typeof window !== undefined) {
      window.addEventListener("scroll", () => {
        if (window.scrollY > 750) {
          setShowBtn(true);
        } else {
          setShowBtn(false);
        }
      });
    }
  }, []);

  var faqData = [];
  try {
    if (testimonialsData?.faq) {
      faqData = testimonialsData?.faq;
    } else if (sysdata?.faq) {
      faqData = JSON.parse(sysdata?.faq);
    } else {
      faqData = [];
    }
  } catch (error) {
    faqData = [];
  }

  return (
    <>
      <div className={styles.header}>
        <Image
          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/03414158-3ba9-4dfb-9064-568f1109a7ea.png"
          alt="redcliffelabs logo"
          width={105}
          height={45}
          style={{ width: "100%", height: "100%" }}
          priority
        />
      </div>
      <div className={styles.thyroidLP}>
        <div className={`${styles.thyroidContainer} ${styles["flex-prop"]}`}>
          <div className={styles.LeftThyroid}>
            <div className={styles.imageContainer}>
              <div className={styles.imageContainer_desktop}>
                <div className={styles.lp8insta_heading}>
                  {promotionalPackageName !== ""
                    ? promotionalPackageName
                    : "Select your health package"}
                </div>
                <div className={styles.lp8insta_box_container}>
                  {packageData?.map((item, index) => {
                    return (
                      <label
                        className={styles.lp8insta_package_box}
                        key={index}
                      >
                        <div className={styles.lp8insta_radio_box}>
                          <Radio
                            onChange={handlePackageChange}
                            value={item?.id}
                            checked={selectedPackage?.id === item?.id}
                            sx={{
                              flexShrink: 0,
                              padding: "0",
                              "&.Mui-checked": {
                                color: "#0E3F6C",
                              },
                              "& .MuiSvgIcon-root": {
                                fontSize: "24px",
                              },
                              zIndex: 1,
                            }}
                          />
                          {/* <div className={styles.Lp8InstaPage_price_mobile}>
                            ₹ {item?.price}
                          </div> */}
                        </div>

                        <div className={styles.lp8insta_map_box}>
                          <div className={styles.Lp8InstaPage_packagename}>
                            {item?.name}
                          </div>
                          {item?.parameter && (
                            <div className={styles.Lp8InstaPage_tests}>
                              Tests
                              <p className={styles.Lp8InstaPage_Parameter}>
                                {item?.parameter}
                              </p>
                            </div>
                          )}
                          <div className={styles.Lp8InstaPage_price_desktop}>
                            ₹ {item?.package_city_prices ? item?.package_city_prices?.offer_price : item?.offer_price}
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className={styles.RightThyroid}>
            <div className={styles.baseDivLp}>
              <form
                id="LpForm"
                className={styles.newLpTestForm}
                onSubmit={(e) => generateLeadForm(e, "top/version5")}
              >
                <div className={styles.form__div}>
                  {selectedPackage ? (
                    <h4>{`You are booking`}</h4>
                  ) : (
                    <h4>
                      {cmsdata?.form_title
                        ? cmsdata?.form_title
                        : "Book Your Test"}
                    </h4>
                  )}
                  <p>{selectedPackage?.name}</p>
                  <div>
                    <div className={`${styles.form__input} ${styles.numBox}`}>
                      <span className={styles.userIcon}>
                        <FaUserCircle />
                      </span>
                      <div className={styles.inputDiv}>
                        <input
                          id="zywWhS7eKC"
                          ref={inputEl}
                          type="text"
                          placeholder="Enter Name"
                          onChange={handelUserName}
                          value={userName}
                          style={{ border: "none" }}
                        />
                      </div>
                    </div>
                    <span className={styles.FormError}>{nameError}</span>
                  </div>

                  <div>
                    <div className={`${styles.form__input} ${styles.numBox}`}>
                      <span className={styles.numIcon}>+91</span>
                      <div className={styles.inputDiv}>
                        <input
                          id="zn19vtwW13"
                          type="text"
                          placeholder="Enter Phone Number"
                          required
                          onChange={handelPhoneChange}
                          onBlur={handlePhoneValidationOnBlur}
                          value={userPhone}
                          style={{ border: "none" }}
                        />
                      </div>
                    </div>
                    <span className={styles.FormError}>{phoneError}</span>
                  </div>

                  <div className={styles.citySelect}>
                    {/* <span className={styles.locIcon}>
                      <FaMapPin />
                    </span> */}
                    <span className={styles.userIcon}>
                      <FaMapPin />
                    </span>
                    <input
                      id="PKydt5tXuh"
                      type="text"
                      placeholder="Enter City"
                      onChange={handelCityChange}
                      value={userCity?.replaceAll("_", " ")}
                    />
                    <span className={`${styles.FormError} ${styles.cityError}`}>
                      {cityError}
                    </span>
                    <div
                      className={
                        userCity && userCity !== ""
                          ? styles.newcityList
                          : styles.displayNone
                      }
                      id="cityList"
                    >
                      {userCity !== "" && !cityError && cities?.cities
                        ? cities.cities
                          .filter((name) => {
                            if (userCity == "") {
                              return name;
                            } else if (
                              name
                                .toLowerCase()
                                .includes(userCity?.toLowerCase())
                            ) {
                              return name;
                            }
                          })
                          .map((values, ind) => {
                            if (ind < 2) {
                              return (
                                <>
                                  <div
                                    onClick={() => setInputcity(values)}
                                    key={ind}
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

                  <div className={styles.LP_opt_Div}>
                    <p>
                      <input
                        value={!optin}
                        onChange={() => {
                          setOptIn(!optin);
                        }}
                        checked={optin}
                        type="checkbox"
                        style={{ width: "22px", height: "22px" }}
                      />
                      <RiWhatsappFill className={styles.wtsapIcon} /> Opt-in for
                      WhatsApp updates
                    </p>
                  </div>
                  <PrivacyCheckbox
                    privacyCheckbox={privacyCheckbox}
                    setPrivacyCheckbox={setPrivacyCheckbox}
                    textCss={{ fontSize: "14px", fontWeight: "400", color: "#858585" }}
                    divCss={{ marginBottom: "20px" }}
                  />

                  <button
                    id="lp8-package"
                    type="submit"
                    disabled={disable}
                    className={
                      disable
                        ? styles.submitButton_disable
                        : styles.submitButton
                    }
                  >
                    SUBMIT
                  </button>
                  <p className={styles.success}>{success}</p>
                </div>
              </form>
            </div>
          </div>

          <div className={`${styles.packDetail} ${styles["d-flex-lp"]}`}>
            <div className={styles.details_pack}>
              <span>One-Stop Diagnostic Service Provider</span>
            </div>
            <div className={styles.details_pack}>
              <span>{`${numberLabCityData?.tests_menu} Routine & Specialized Tests`}</span>
            </div>
            <div className={styles.details_pack}>
              <span>Trusted Lab By 50k+ Doctors</span>
            </div>
            <div className={styles.details_pack}>
              <span>{`${numberLabCityData?.cities} Cities Served Across The Country`}</span>
            </div>
          </div>
        </div>
      </div>

      {/* <GuideForInsta /> */}
      {/* SHOWING ADDITIONAL DETAILS */}
      <div
        className={`${styles.testDetails} ${styles.thyroidContainer} ${styles.smartThyeoid}`}
      >
        <div className={styles.upperSection_thyroid}>
          <div className={styles.thyroidDivContainer}>
            <h3>TEST DETAILS</h3>
          </div>
          {cmsdata?.description ? (
            cmsdata?.description
          ) : (
            <p style={{ color: "#666", margin: '20px 0' }}>
              When you are looking to get the thyroid test , then it is
              recommended to pick renowned services like Redcliffe Labs. Reason
              being is that we have been in the diagnostic service for years and
              have integrated the team of professionals having years of
              experience. Your tests will be performed under the best and
              advanced technology. Test reports are delivered on time and
              accuracy is ensured by following the strict NABL guidelines.
            </p>
          )}
        </div>
        <div className={styles.lowerSection}>
          <div className={styles.NewlpDivRow}>
            {cmsdata?.tat_time || sysdata?.tat_time ? (
              <div className={`${styles.lpcards} ${styles.lpcardsCMS}`}>
                <div
                  className={`${styles.card__imglp} ${styles.card__imglpCMS}`}
                >
                  <Image
                    // width="100%"
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-images/None/ac337b36-2d09-4dff-81e9-4de9ad5e805e.webp"
                    }
                    alt="Get Reports"
                    width={52}
                    height={52}
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>Get Reports in</span>
                  <span className={styles.redHeading}>
                    {cmsdata?.tat_time ? cmsdata?.tat_time : sysdata?.tat_time}
                  </span>
                </div>
              </div>
            ) : null}

            {cmsdata?.fasting_time || sysdata?.tat_time ? (
              <div className={`${styles.lpcards} ${styles.lpcardsCMS}`}>
                <div
                  className={`${styles.card__imglp} ${styles.card__imglpCMS}`}
                >
                  <Image
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-images/None/9744cfba-3b7d-478e-b33d-cb4a82a2404b.webp"
                    }
                    alt="fasting time"
                    width={52}
                    height={52}
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>
                    Fasting Requirement
                  </span>
                  <span className={styles.redHeading}>
                    {cmsdata?.fasting_time
                      ? cmsdata?.fasting_time
                      : sysdata?.fasting_time}
                  </span>
                </div>
              </div>
            ) : null}
            {sysdata?.sample ? (
              <div className={`${styles.lpcards} ${styles.lpcardsCMS}`}>
                <div
                  className={`${styles.card__imglp} ${styles.card__imglpCMS}`}
                >
                  <Image
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-images/None/3f2cc36c-46ba-4f3b-a0be-9e2a4691f317.webp"
                    }
                    alt="Sample collection"
                    // width="100%"
                    width={52}
                    height={52}
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>Sample Collection</span>
                  <span className={styles.redHeading}>{sysdata.sample}</span>
                </div>
              </div>
            ) : null}
            {cmsdata?.home_collection || sysdata?.home_collection ? (
              <div className={`${styles.lpcards} ${styles.lpcardsCMS}`}>
                <div
                  className={`${styles.card__imglp} ${styles.card__imglpCMS}`}
                >
                  <Image
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-images/None/3f2cc36c-46ba-4f3b-a0be-9e2a4691f317.webp"
                    }
                    alt="Home collection"
                    // width="100%"
                    width={52}
                    height={52}
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>Home Collection</span>
                  <span className={styles.redHeading}>
                    {cmsdata?.home_collection == true
                      ? "Available"
                      : cmsdata?.home_collection == false
                        ? "Not Available"
                        : "Available"}
                  </span>
                </div>
              </div>
            ) : null}
            {cmsdata?.recommended_age || sysdata?.recommended_age ? (
              <div className={`${styles.lpcards} ${styles.lpcardsCMS}`}>
                <div
                  className={`${styles.card__imglp} ${styles.card__imglpCMS}`}
                >
                  <Image
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-images/None/94275e49-7aaf-4718-ae5c-02564223b533.webp"
                    }
                    alt="age"
                    // width="100%"
                    width={52}
                    height={52}
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>Age Group</span>
                  <span className={styles.redHeading}>
                    {cmsdata?.recommended_age
                      ? cmsdata?.recommended_age
                      : sysdata?.recommended_age}
                  </span>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
      <div className={styles.thyroidDiv}>
        <WhyChoose cmsdata={cmsdata} />

        <div className={styles.book_test}>
          <div className={styles.book_test_content}>
            <div className={styles.book_test_image}>
              <Image
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/b0268e52-8763-461d-9ea2-60e273ff46d3.png"
                width={50}
                height={50}
              />
            </div>
            <div className={styles.book_test_heading}>
              <h1>Get the best Health Packages</h1>
            </div>
            <button className={styles.book_test_btn} onClick={() => Scroll()}>
              BOOK TEST NOW
            </button>
          </div>
        </div>
        <FeaturedOn />
        <GoogleReviews
          props={
            testimonialsData?.testimonials
              ? testimonialsData?.testimonials
              : testimonialData
          }
        />

        <div className={styles.lp8_comp_faq_container}>
          {faqData && faqData.length > 0 && (
            <h1 className={styles.lp8_comp_faq}>Frequently Asked Questions</h1>
          )}

          {faqData &&
            faqData?.map((value, index) => (
              <div key={index}>
                <FaqAccorComponent value={value} />
              </div>
            ))}
        </div>
      </div>

      {/***FIXED FOOTER */}
      <div className={styles.disclaimerLp}>
        <p>
          Disclaimer: As per "Pre-Natal Diagnostic Techniques (Regulation and
          prevention of Misuse) Act, 1994", our labs strictly does not determine
          the sex of the fetus.
        </p>
      </div>
      {/* <Fixedfooter /> */}
      <FooterLpNew cmsdata={cmsdata} />
      {showBtn && (
        <div className={styles.bottom__button__conatiner}>
          <button
            id="lp8_scroll_btn"
            onClick={() => onButtonClick()}
            className={styles.bottom__button}
          >
            Book Now
          </button>
        </div>
      )}

      <Modal open={openSuccessModal} onClose={() => setOpenSuccessModal(false)}>
        <Box className={styles.centreModal}>
          <div className={styles.successMessageCont}>
            <p className={`${styles.leadMessage} ${styles.successMessage}`}>
              {cmsdata?.success_message
                ? cmsdata?.success_message
                : `We have received your information. We shall call you in few minutes
           to confirm the details. Team Redcliffe Labs`}
              <CloseIcon
                onClick={() => setOpenSuccessModal(false)}
                className={styles.closeIcon}
              />
            </p>
          </div>
        </Box>
      </Modal>

      <Modal
        open={notselectedPackage}
        onClose={() => setNotselectedPackage(false)}
      >
        <Box className={styles.centreModal}>
          <div className={styles.lp8insta_successMessageCont}>
            <div className={styles.lp8insta_danger}>⚠️ Uh oh!</div>
            <p
              className={`${styles.lp8insta_leadMessage} ${styles.lp8successMessage}`}
            >
              Please select your health package
            </p>
            <button
              id="not_lp8-package"
              className={styles.lp8insta_closeIcon}
              onClick={() => setNotselectedPackage(false)}
            >
              Okay!
            </button>
          </div>
        </Box>
      </Modal>
      <div
        className={styles.pixeltag}
        dangerouslySetInnerHTML={{
          __html: `${cmsdata?.body_pixel_tag}`,
        }}
      ></div>
    </>
  );
}

export default Lp8InstaPage;

{
  /* <div
        className={`${styles.testDetails} ${styles.thyroidContainer} ${styles.smartThyeoid}`}
      >
        <div className={styles.upperSection_thyroid}>
          <div className={styles.thyroidDivContainer}>
            <h3>TEST DETAILS</h3>
          </div>
          {cmsdata?.description ? (
            cmsdata?.description
          ) : (
            <p style={{ color: "#666666" }}>
              When you are looking to get the thyroid test , then it is
              recommended to pick renowned services like Redcliffe Labs. Reason
              being is that we have been in the diagnostic service for years and
              have integrated the team of professionals having years of
              experience. Your tests will be performed under the best and
              advanced technology. Test reports are delivered on time and
              accuracy is ensured by following the strict NABL guidelines.
            </p>
          )}
        </div>
        <div className={styles.lowerSection}>
          <div className={styles.NewlpDivRow}>
            {cmsdata?.tat_time || sysdata?.tat_time ? (
              <div className={`${styles.lpcards} ${styles.lpcardsCMS}`}>
                <div
                  className={`${styles.card__imglp} ${styles.card__imglpCMS}`}
                >
                  <Image
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-images/None/ac337b36-2d09-4dff-81e9-4de9ad5e805e.webp"
                    }
                    alt="Get Reports"
                    width={52}
                    height={52}
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>Get Reports in</span>
                  <span className={styles.redHeading}>
                    {cmsdata?.tat_time ? cmsdata?.tat_time : sysdata?.tat_time}
                  </span>
                </div>
              </div>
            ) : null}

            {cmsdata?.fasting_time || sysdata?.tat_time ? (
              <div className={`${styles.lpcards} ${styles.lpcardsCMS}`}>
                <div
                  className={`${styles.card__imglp} ${styles.card__imglpCMS}`}
                >
                  <Image
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-images/None/9744cfba-3b7d-478e-b33d-cb4a82a2404b.webp"
                    }
                    alt="fasting time"
                    width={52}
                    height={52}
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>
                    Fasting Requirement
                  </span>
                  <span className={styles.redHeading}>
                    {cmsdata?.fasting_time
                      ? cmsdata?.fasting_time
                      : sysdata?.fasting_time}
                  </span>
                </div>
              </div>
            ) : null}
            {sysdata?.sample ? (
              <div className={`${styles.lpcards} ${styles.lpcardsCMS}`}>
                <div
                  className={`${styles.card__imglp} ${styles.card__imglpCMS}`}
                >
                  <Image
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-images/None/3f2cc36c-46ba-4f3b-a0be-9e2a4691f317.webp"
                    }
                    alt="Sample collection"
                    width={52}
                    height={52}
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>Sample Collection</span>
                  <span className={styles.redHeading}>{sysdata.sample}</span>
                </div>
              </div>
            ) : null}
            {cmsdata?.home_collection || sysdata?.home_collection ? (
              <div className={`${styles.lpcards} ${styles.lpcardsCMS}`}>
                <div
                  className={`${styles.card__imglp} ${styles.card__imglpCMS}`}
                >
                  <Image
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-images/None/3f2cc36c-46ba-4f3b-a0be-9e2a4691f317.webp"
                    }
                    alt="Home collection"
                    width={52}
                    height={52}
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>Home Collection</span>
                  <span className={styles.redHeading}>
                    {cmsdata?.home_collection == true
                      ? "Available"
                      : cmsdata?.home_collection == false
                      ? "Not Available"
                      : "Available"}
                  </span>
                </div>
              </div>
            ) : null}
            {cmsdata?.recommended_age || sysdata?.recommended_age ? (
              <div className={`${styles.lpcards} ${styles.lpcardsCMS}`}>
                <div
                  className={`${styles.card__imglp} ${styles.card__imglpCMS}`}
                >
                  <Image
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-images/None/94275e49-7aaf-4718-ae5c-02564223b533.webp"
                    }
                    alt="age"
                    width={52}
                    height={52}
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>Age Group</span>
                  <span className={styles.redHeading}>
                    {cmsdata?.recommended_age
                      ? cmsdata?.recommended_age
                      : sysdata?.recommended_age}{" "}
                    years
                  </span>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div> */
}
