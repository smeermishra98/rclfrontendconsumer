import axios from "axios";
import Image from "next/legacy/image";
import { useRouter } from "next/router";
import React, { useEffect, useRef, useState } from "react";
import { FaMapPin, FaUserCircle } from "react-icons/fa";
import { RiWhatsappFill } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import CommonFactor from "./CommonFactor";
import FaqAccorComponent from "../Lpcomponent/Faqcomponent";
import {
  getFormattedNumber,
  verifyUserNumber,
  verifyUserNumberOnBlur,
} from "../Lpcomponent/FormValidationFunction";
import { scrollToTop as Scroll } from "shared/utils";
import { getCityList } from "../../src/slice/citySlice";
import { getTestimonials } from "../../src/slice/HomePageSlice";
import styles from "./Lp8Comp.module.css";
import { Modal, Box } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useDeviceType } from "../../customHooks";
import CommonDiseases from "./CommonDiseases";
import HealthAndHeart from "./HealthAndHeart";
import RecentlyViewed from "../homepageV5/PackagesCarousel/PackagesCarousel";
import PrivacyCheckbox from "../PrivacyCheckbox";
import { Hash256 } from "../../common/utils";
const commonFactor = [
  {
    id: 1,
    image:
      "https://static-redcliffelabs.s3.amazonaws.com/media/gallary-file/None/ba84ff64-3548-4d4f-b8ae-3770b1302d02.svg",
    content: "Unhealthy Diet",
  },
  {
    id: 2,
    image:
      "https://static-redcliffelabs.s3.amazonaws.com/media/gallary-file/None/81179f1f-3eb8-48a8-ab3c-9a6a8a69989f.svg",
    content: "Sedentary Lifestyle",
  },
  {
    id: 3,
    image:
      "https://static-redcliffelabs.s3.amazonaws.com/media/gallary-file/None/6349a8c9-2f6a-4816-8a11-658b058da273.svg",
    content: "Alcohol/Smoking",
  },
  {
    id: 4,
    image:
      "https://static-redcliffelabs.s3.amazonaws.com/media/gallary-file/None/7b1a6a5a-ef2a-4df7-becb-dc917943504e.svg",
    content: "High Cholesterol",
  },
  {
    id: 5,
    image:
      "https://static-redcliffelabs.s3.amazonaws.com/media/gallary-file/None/f830df02-6a60-476c-a561-9f85f037b3e7.svg",
    content: "Diabetes",
  },
  {
    id: 6,
    image:
      "https://static-redcliffelabs.s3.amazonaws.com/media/gallary-file/None/d1c86e30-d1d6-49a7-aaba-880e94e4e50f.svg",
    content: "Family history",
  },
  {
    id: 7,
    image:
      "https://static-redcliffelabs.s3.amazonaws.com/media/gallary-file/None/838dca95-2cca-4d1c-96b5-c695d10a5504.svg",
    content: "Obesity",
  },
];

const signSymptoms = [
  {
    id: 1,
    image:
      "https://static-redcliffelabs.s3.amazonaws.com/media/gallary-file/None/23757e7a-f9f1-4fa4-8d8c-9f94b3e8467d.svg",
    content: "Nausea & Fatigue",
  },
  {
    id: 2,
    image:
      "https://static-redcliffelabs.s3.amazonaws.com/media/gallary-file/None/0fa6b934-cad1-4090-a6b3-7f9f9c5d6aa2.svg",
    content: "Shortness of Breath",
  },
  {
    id: 3,
    image:
      "https://static-redcliffelabs.s3.amazonaws.com/media/gallary-file/None/815ce86d-7f87-4c94-871c-1ab6cdc646f6.svg",
    content: "Pressure or Tightness around the chest",
  },
  {
    id: 4,
    image:
      "https://static-redcliffelabs.s3.amazonaws.com/media/gallary-file/None/e479b4ab-3aa2-4ba6-860d-1437abcef555.svg",
    content: "Unbearable Chest Pain",
  },
  {
    id: 5,
    image:
      "https://static-redcliffelabs.s3.amazonaws.com/media/gallary-file/None/d0244ab2-7638-404e-bf7f-188e7bed4f27.svg",
    content: "Numbness and weakness in limbs",
  },
  {
    id: 6,
    image:
      "https://static-redcliffelabs.s3.amazonaws.com/media/gallary-file/None/a6ffbac9-0e18-4272-8581-12d23d2d65ae.svg",
    content: "Pain in the upper abdomen, shoulders, and more",
  },
];

const HealthyHeart = ({ cmsdata, sysdata, numberLabCityData, packageData,promotionalPackageName }) => {
  const deviceType = useDeviceType();
  const cities = useSelector((state) => state?.city?.navCities);
  const [open, setOpen] = useState(false);
  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);
  const [disable, setDisable] = useState(true);
  const [mobile, setMobile] = useState(false);
  const [popUpTimeout, setPopUpTimeout] = useState(60000);
  const dispatch = useDispatch();
  const location = useRouter();
  const [open2, setOpen2] = useState(false);
  const onOpenModal2 = () => setOpen2(true);
  const onCloseModal2 = () => setOpen2(false);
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
  const packagePrice =
    cmsdata?.offer_price ||
    sysdata?.package_city_prices?.offer_price ||
    sysdata?.offer_price;
  const packageName = cmsdata?.name || sysdata?.name;
  const [showBtn, setShowBtn] = useState();
  const [show, setShow] = useState(false);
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

  const getquery = () => {
    if (location.asPath.includes("cms-lp/pharmacy-vital-screening-package")) {
      return location.query.partner_code;
    }
  };

  const generateLeadForm = async (e, id) => {
    e.preventDefault();
    if (verifyUserNumberOnBlur(userPhone, setPhoneError, "withoutPrefix")) {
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
          source: cmsdata?.lead_source
            ? cmsdata?.lead_source
            : deviceType === "mobile"
            ? "Ecommerce-mWeb"
            : "Ecommerce-Web",
          partner_code: getquery(),
          url: url2,
          package_name: packageName,
          price: packagePrice?.toString(),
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
        setOptIn(true);
        onOpenModal2();
        setOpenSuccessModal(true);
        localStorage.setItem("userData", JSON.stringify(userData));
      }
      window.Moengage?.track_event("generate_lead", {
        version: "v5",
        name: userName,
        phone_no: userPhone,
        city: userCity,
        optin: optin,
        source: cmsdata?.lead_source
          ? cmsdata?.lead_source
          : deviceType === "mobile"
          ? "Ecommerce-mWeb"
          : "Ecommerce-Web",
        partner_code: getquery(),
        url: url2,
        package_name: packageName,
        price: packagePrice?.toString(),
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

  return (
    <>
      <div className={styles.thyroidLP}>
        <div className={`${styles.thyroidContainer}`}>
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
                  //  layout="fill"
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
                      : "Book Your Test"}
                  </h4>
                  <p>
                    {cmsdata?.form_sub_title
                      ? cmsdata?.form_sub_title
                      : "Select from our range of 3600+ tests"}
                  </p>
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
                          value={userPhone}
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

                  <div className={styles.LP_opt_Div}>
                    <p>
                      <input
                        value={optin}
                        onChange={() => {
                          setOptIn(!optin);
                        }}
                        checked={optin}
                        type="checkbox"

                        // defaultChecked={checked}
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
                    id="lp8_button"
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
              <span>
                {" "}
                {`${numberLabCityData?.tests_menu} Routine & Specialized Tests`}
              </span>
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

      {packageData && (
        <div className={styles.package_carousal_container}>
          <RecentlyViewed
            data={{
              head: promotionalPackageName || "",
              subHead: "",
              packages: packageData || [],
            }}
            deviceType={deviceType}
            page="healthy_heart"
          />
        </div>
      )}

      <HealthAndHeart data={cmsdata?.description} />
      {sysdata?.faq?.length > 0 && (
        <div className={styles.thyroidDiv}>
          <div className={styles.lp8_comp_faq_container}>
            <h1 className={styles.lp8_comp_faq}>Frequently Asked Questions</h1>
            {sysdata?.faq &&
              JSON.parse(sysdata?.faq)?.length > 0 &&
              JSON.parse(sysdata?.faq)?.map((value, index) => (
                <div key={index}>
                  <FaqAccorComponent value={value} />
                </div>
              ))}
          </div>
        </div>
      )}

      <CommonFactor
        header={"Signs and Symptoms of Heart Risks"}
        description={
          "The signs and symptoms of heart disorders vary significantly based on underlying cause, age, and gender. Men usually face chest pain, while women come across several other symptoms like nausea, shortness of breath, and more, followed by chest pain. Some of the common indications of the Heart risks are:"
        }
        cardData={signSymptoms}
        backgroundColor={"#FAFAFA"}
      />

      <CommonFactor
        header={"Common Factors/Causes Increasing Heart Risks"}
        description={
          "Multiple factors increase the risk of heart disorders, including lifestyle factors, diet, and underlying medical conditions. Some of the most common risks that can be handled include the following:"
        }
        cardData={commonFactor}
      />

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

      <CommonDiseases />

      {/* <div className={styles.disclaimerLp}>
        <p>
          Disclaimer: As per "Pre-Natal Diagnostic Techniques (Regulation and
          prevention of Misuse) Act, 1994", our labs strictly does not determine
          the sex of the fetus.
        </p>
      </div> */}
      {/* <FooterLpNew cmsdata={cmsdata} />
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
      )} */}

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

      <div
        className={styles.pixeltag}
        dangerouslySetInnerHTML={{
          __html: `${cmsdata?.body_pixel_tag}`,
        }}
      ></div>
    </>
  );
};

export default HealthyHeart;
