import React, { useState, useEffect, useRef } from "react";
import styles from "./lp10comp.module.css";
import GoogleReviews from "../../components/GoogleReviews";
import FaqAccorComponent from "../../components/Lpcomponent/Faqcomponent";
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
} from "../../components/Lpcomponent/FormValidationFunction";
import axios from "axios";
import { scrollToTop as Scroll } from "shared/utils";
import FeaturedOn from "../Lp8Comp/FeaturedOn/FeaturedOn";
import WhyChoose from "../WhyChooseLp/WhyChoose";
import { useDeviceType } from "../../customHooks";
import PrivacyCheckbox from "../PrivacyCheckbox";
import { Hash256 } from "../../common/utils";
function lp10({ cmsdata, sysdata }) {
  const deviceType = useDeviceType()
  const cities = useSelector((state) => state?.city?.navCities);
  const [open, setOpen] = useState(false);
  const onOpenModal = () => setOpen(true);
  const [disable, setDisable] = useState(true);
  const [mobile, setMobile] = useState(false);
  const [popUpTimeout, setPopUpTimeout] = useState(60000);
  const dispatch = useDispatch();
  const location = useRouter();
  const [open2, setOpen2] = useState(false);
  const onOpenModal2 = () => setOpen2(true);
  const [userName, setUserName] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [userCity, setUserCity] = useState("");
  const [cityError, setCityError] = useState("");
  const [nameError, setNameEror] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [displayCityList, setDisplayList] = useState(false);
  const [checked, setChecked] = useState("true");
  const [success, setSuccess] = useState("");
  const [optin, setOptIn] = useState(true);
  let citiesObj = useSelector((state) => state.city);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [privacyCheckbox, setPrivacyCheckbox] = useState(true);
  const packagePrice = cmsdata?.offer_price || sysdata?.package_city_prices?.offer_price || sysdata?.offer_price;
  const packageName = cmsdata?.name || sysdata?.name;
  const [showBtn, setShowBtn] = useState();
  const [show, setShow] = useState(false);
  const inputEl = useRef(null);
  const [age, setAge] = useState("");
  const [ageValidation, setAgeValidation] = useState({
    age: true,
  });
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
      age < 5 ||
      age > 110 || !age ||
      !privacyCheckbox
    ) {
      setDisable(true);
    } else {
      setDisable(false);
    }
  }, [userName, userCity, userPhone, nameError, phoneError, cityError, age, privacyCheckbox]);

  useEffect(() => {
    setTimeout(() => {
      onOpenModal();
    }, 30000);
  }, []);

  const setInputcity = (val) => {
    setUserCity(val);
    setDisplayList(false);
  };

  useEffect(() => {
    dispatch(getCityList());
    dispatch(getTestimonials());
  }, []);

  useEffect(() => {
    setTimeout(() => {
      onOpenModal();
    }, 60000);
  }, []);

  const testimonialData = useSelector(
    (state) => state.homepageSlice.testimonials
  );

  useEffect(() => {
    window.screen.width > 780 ? setMobile(true) : setMobile(false);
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

  const generateLeadForm = async (e, id) => {
    e.preventDefault();
    if(verifyUserNumberOnBlur(userPhone, setPhoneError, "withoutPrefix")){
    const lp_url = `${process.env.BASE_URL}${location?.asPath}`;
    const [path, query_param] = lp_url.split("?");
    let url2 = "";
    if (query_param) {
      url2 = path + "/" + id + "?" + query_param;
    } else {
      url2 = path + "/" + id;
    }
    const data = {
      body: {
        name: userName?.trim(),
        phone_no: userPhone,
        city: userCity?.trim(),
        optin: optin,
        source: cmsdata?.lead_source ? cmsdata?.lead_source : (deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web"),
        url: url2,
        package_name: packageName,
        price: packagePrice?.toString(),
        age: age,
        optin_data_process: privacyCheckbox
      },
    };

    if (!phoneError && !nameError && !cityError && ageValidation.age) {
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
      setOptIn(true);
      onOpenModal2();
      setAge("");
      setOpenSuccessModal(true);
      localStorage.setItem("userData", JSON.stringify(userData));
    }

    // Add Moengage event
    window.Moengage?.track_event("generate_lead",{
        version: "v5",
        name: userName,
        phone_no: userPhone,
        city: userCity,
        optin: optin,
        source: cmsdata?.lead_source ? cmsdata?.lead_source : (deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web"),
        url: url2,
        package_name: packageName,
        price: packagePrice?.toString(),
        age: age,
    })
  }
  };
  const userData = {
    phone: userPhone,
    name: userName,
    city: userCity,
    age: age,
  };
  useEffect(() => {
    let userInfo = JSON.parse(localStorage.getItem("userData"));
    if (userInfo) {
      setUserName(userInfo?.name);
      setUserPhone(userInfo?.phone);
      setUserCity(userInfo?.city);
      setAge(userInfo?.age);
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

  const verifyAge = (type) => {
    if (type === "age") {
      if (parseInt(age) < 5 || parseInt(age) > 110) {
        setAgeValidation((prev) => ({
          ...prev,
          age: false,
        }));
      }
    }
  };

  return (
    <>
      <div className={styles.thyroidLP}>
        <div className={`${styles.thyroidContainer} ${styles["flex-prop"]}`}>
          <div className={styles.LeftThyroid}>
            <div className={styles.imageContainer}>
              <div className={styles.imageContainer_desktop}>
                <Image
                  src={
                    cmsdata?.desktop_banner?.data?.attributes?.url
                      ? cmsdata?.desktop_banner?.data?.attributes?.url
                      : "https://staticcdn.redcliffelabs.com/media/gallary-file/None/7d0c471a-2447-43e1-8ea6-9caab57745d2.webp"
                  }
                  alt="banner"
                  width={1000}
                  height={500}
                />
              </div>
              <div className={styles.imageContainerMob}>
                <Image
                  src={
                    cmsdata?.mobile_banner?.data?.attributes?.url
                      ? cmsdata?.mobile_banner?.data?.attributes?.url
                      : "https://staticcdn.redcliffelabs.com/media/gallary-file/None/7d0c471a-2447-43e1-8ea6-9caab57745d2.webp"
                  }
                  alt="banner"
                  width={400}
                  height={200}
                />
              </div>

              <div className={`${styles.packDetail} ${styles["d-flex-lp"]}`}>
                <div className={styles.details_pack}>
                  <span>Clinically Reliable <br/> Lab  Tests</span>
                </div>
                <div className={styles.details_pack}>
                  <span>On Time Sample Collection</span>
                </div>
                <div className={styles.details_pack}>
                  <span>Trained & Skilled Medical Professionals</span>
                </div>
                <div className={styles.details_pack}>
                  <span>End-to-End Booking Assistance</span>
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
                onClick={() => setPopUpTimeout("600000")}
              >
                <div className={styles.form__div}>
                  <h4>
                    {cmsdata?.form_title
                      ? cmsdata?.form_title
                      : "Book Free Health Consultation with Our Health Advisor"}
                  </h4>
                  <div>
                    <div className={`${styles.form__input} ${styles.numBox}`}>
                      <span className={styles.userIcon}>
                        <FaUserCircle />
                      </span>
                      <div className={styles.inputDiv}>
                        <input
                          id="zywWhS7eKC"
                          // id="inputName"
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
                          value={
                            userPhone
                          }
                          style={{ border: "none" }}
                        />
                      </div>
                    </div>
                    <span className={styles.FormError}>{phoneError}</span>
                  </div>

                  <div className={styles.citySelect}>
                    <span className={styles.locIcon}>
                      <FaMapPin />{" "}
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

                  <div>
                    <div className={`${styles.form__input} ${styles.ageBox}`}>
                      <span className={styles.numIcon}>
                        <Image
                          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/529d894a-f1ef-4b16-b3a5-3a780b3e890b.svg"
                          width={20}
                          height={20}
                          alt="age svg"
                        />
                      </span>
                      <div className={styles.inputDiv}>
                        <input
                          id="zn19vtwW13"
                          type="text"
                          required
                          placeholder="Enter Age"
                          maxLength={3}
                          value={age}
                          min="5"
                          max="110"
                          onChange={(e) => setAge(e.target.value)}
                          onBlur={() => verifyAge("age")}
                          onFocus={() => {
                            setAgeValidation((prev) => ({
                              ...prev,
                              age: true,
                            }));
                          }}
                          style={{ border: "none" }}
                        />
                      </div>
                    </div>
                    <span className={styles.FormError}>
                      {!ageValidation.age &&
                        "Please Enter Age Between 5 To 110"}
                    </span>
                  </div>

                  <div className={styles.LP_opt_Div}>
                    <p>
                      <input
                        value={optin}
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
                    divCss={{ marginBottom: "0px" }}
                  />

                  <button
                    id="lp8_button"
                    type="submit"
                    disabled={disable}
                    className={
                      disable
                        ? styles.submitButton_disable
                        : styles.submitButton
                    }
                  >
                    Request a Callback
                  </button>
                  <p className={styles.success}>{success}</p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`${styles.testDetails} ${styles.thyroidContainer} ${styles.smartThyeoid}`}
      ></div>
      <div className={styles.thyroidDiv}>
        <WhyChoose data={cmsdata} />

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
        <GoogleReviews props={testimonialData} />

        <div className={styles.lp8_comp_faq_container}>
          {sysdata?.faq?.length > 0 && (
            <h1 className={styles.lp8_comp_faq}>Frequently Asked Questions</h1>
          )}

          {sysdata?.faq &&
            JSON.parse(sysdata?.faq)?.length > 0 &&
            JSON.parse(sysdata?.faq)?.map((value, index) => (
              <div key={index}>
                <FaqAccorComponent value={value} />
              </div>
            ))}
        </div>
      </div>

      <div className={styles.disclaimerLp}>
        <p>
          Disclaimer: As per "Pre-Natal Diagnostic Techniques (Regulation and
          prevention of Misuse) Act, 1994", our labs strictly does not determine
          the sex of the fetus.
        </p>
      </div>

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
                : `Thank You! You will get a Callback from Our Health Advisor shortly - Team Redcliffe Labs`}
                <CloseIcon
                onClick={() => setOpenSuccessModal(false)}
                className={styles.closeIcon}
              />
            </p>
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

export default lp10;
