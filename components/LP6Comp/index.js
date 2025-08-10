import axios from "axios";
import Image from "next/legacy/image";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { FaMapPin, FaUserCircle } from "react-icons/fa";
import { RiWhatsappFill } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import { AiOutlineCloseCircle } from "react-icons/ai";
import Footer from "../../components/lp-pages/Footer/Footer";
import {
  getFormattedNumber,
  verifyUserNumber,
  verifyUserNumberOnBlur,
} from "../../components/Lpcomponent/FormValidationFunction";
import { getCityList } from "../../src/slice/citySlice";
import Accordian from "../lp-pages/Accordian/Accordian";
import * as styles from "./LP6Comp.module.css";
import MostBookedPackage from "./MostBookedPackage/MostBooked";
import Lp6UspCards from "./Lp6UspCrads/Lp6UspCards";
import WhyChoose from "../WhyChooseLp/WhyChoose";
import PopupModal from "../PopupNotification/PopupModal";
import { useDeviceType } from "../../customHooks";
import {
  getOtp,
  setVerifyOtpSliderstate,
  // selectVerifySlider,
  selectUserProfile,
  setloginSliderstate,
} from "../../src/slice/LoginPageSlice";
import ConsultationImg from "../../assets/images/consultation.png";
import { useCart } from "../../src/providers/cart";
import { Hash256 } from "../../common/utils";
import PrivacyCheckbox from "../PrivacyCheckbox";

function Lp2({ cmsdata, sysdata, packageData,promotionalPackageName }) {
  const deviceType = useDeviceType();
  const location = useRouter();
  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);
  const onOpenModal = () => setOpen(true);
  const onOpenModal2 = () => setOpen2(true);
  const onCloseModal2 = () => setOpen2(false);
  const [userName, setUserName] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [userCity, setUserCity] = useState("");
  const [loginInitiated, setLoginInitiated] = useState(false);
  const [cityError, setCityError] = useState("");
  const [nameError, setNameEror] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [displayCityList, setDisplayList] = useState(false);
  const [checked, setChecked] = useState("true");
  const [disable, setDisable] = useState(true);
  const [success, setSuccess] = useState("");
  const [optin, setOptIn] = useState(true);
  const [popUpTimeout, setPopUpTimeout] = useState(60000);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [privacyCheckbox, setPrivacyCheckbox] = useState(true);
  const [recommendedPackage, setRecommendedPackage] = useState(null);
  const dispatch = useDispatch();
  let citiesObj = useSelector((state) => state.city);
  let cities = citiesObj?.navCities;
  const userProfile = useSelector(selectUserProfile);
  const loginSlider = useSelector(setloginSliderstate);
  const router = useRouter();
  const { addPackageToCart } = useCart();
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
  }, [
    userName,
    userCity,
    userPhone,
    nameError,
    phoneError,
    cityError,
    privacyCheckbox,
  ]);

  useEffect(() => {
    setTimeout(() => {
      onOpenModal();
    }, 30000);
  }, []);

  useEffect(() => {
    dispatch(setloginSliderstate(false));
  }, [loginSlider]);

  useEffect(() => {
    if (loginInitiated) {
      setOpenSuccessModal(true);
    }
  }, [userProfile]);

  const setInputcity = (val) => {
    setUserCity(val);
    setDisplayList(false);
  };

  useEffect(() => {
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

  const packagePrice =
    cmsdata?.offer_price ||
    sysdata?.package_city_prices?.offer_price ||
    sysdata?.offer_price;
  const packageName = cmsdata?.name || sysdata?.name;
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
          url: url2,
          package_name: recommendedPackage?.name ?? packageName,
          price: recommendedPackage?.price?.toString() ?? packagePrice?.toString(),
          optin_data_process: privacyCheckbox,
        },
      };
      if (!phoneError && !nameError && !cityError) {
        const response = await axios.get(
          `${process.env.API_URL}/api/v1/booking/customer/completed-booking-exist/?phonenumber=${userPhone}`
        );

        if (
          response?.data?.status === true &&
          cmsdata?.lead_source === "google_lp"
        ) {
          await axios.post(
            `${process.env.GENERATE_LEAD}generate-lead-by-user/`,
            { ...data.body, is_repeat: true }
          );
          
          setLoginInitiated(true);
          window.userPhoneNumber = userPhone;
          const body = {
            phoneNumber: userPhone,
          };

          dispatch(getOtp(body));
          dispatch(setVerifyOtpSliderstate(true));
        } else {
          await axios.post(
            `${process.env.GENERATE_LEAD}generate-lead-by-user/`,
            data.body
          );
          setOpenSuccessModal(true);
        }
        // setUserName("");
        // setUserPhone("");
        // setUserCity("");
        setOptIn(true);
        onOpenModal2();
        localStorage.setItem("userData", JSON.stringify(userData));
      }

      window.dataLayer = window.dataLayer || [];

      await Hash256(userPhone).then((hash) =>
        window.dataLayer.push({ event: "ei_form_submit", ph256: `${hash}` })
      );

      // Add Moengage event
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
        url: url2,
        package_name: recommendedPackage?.name ?? packageName,
        price: recommendedPackage?.price?.toString() ?? packagePrice?.toString(),
      });
    }

    // if (!phoneError && !nameError && !cityError) {
    //   axios.post(
    //     `${process.env.GENERATE_LEAD}generate-lead-by-user/`,
    //     data.body
    //   );
    //   setUserName("");
    //   setUserPhone("");
    //   setUserCity("");
    //   setOptIn(true);
    //   onOpenModal2();
    //   setOpenSuccessModal(true);
    //   localStorage.setItem("userData", JSON.stringify(userData));
    // }

  };

  const discountHandler = (price1, price2) => {
    let disc = ((parseInt(price1) - parseInt(price2)) / parseInt(price1)) * 100;

    return Math.floor(disc);
  };

  const [displaypop, setDisplayPop] = useState(true);
  useEffect(() => {
    if (cmsdata?.phone_number) {
      setDisplayPop(true);
    } else {
      setDisplayPop(false);
    }
  }, [cmsdata]);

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

  const closeHandler = async () => {
    setOpenSuccessModal(false);
    if (loginInitiated === true) {
      await addPackageToCart(sysdata);

      router.push("/checkout");
    }
  };
  return (
    <div>
      <div className={styles.lp2}>
        <div className={styles.Newlpbg}>
          <div className={`${styles.lp2Container} ${styles.lp2ContainerCMS}`}>
            <div
              className={`${styles.left_sideLpnew} ${styles.left_sideLpnew_CMSLP6}`}
              style={{
                backgroundColor: cmsdata?.background_color
                  ? cmsdata?.background_color
                  : "#0E3F6C",
              }}
            >
              <div
                className={`${styles.bannerImage} ${styles.bannerImage_CMSLP6}`}
              >
                <Image
                  src={
                    cmsdata?.desktop_banner?.data?.attributes?.url
                      ? cmsdata?.desktop_banner?.data?.attributes?.url
                      : "https://staticcdn.redcliffelabs.com/media/gallary-file/None/b816a6a7-8ca8-4fed-9bce-b2f85fc93cd2.webp"
                  }
                  alt="profileimg"
                  width={600}
                  height={743}
                  // layout="fill"
                  objectFit="cover"
                />
              </div>
              <div className={`${styles.mobileImage} ${styles.mobileImageCMS}`}>
                <Image
                  src={
                    cmsdata?.mobile_banner?.data?.attributes?.url
                      ? cmsdata?.mobile_banner?.data?.attributes?.url
                      : "https://staticcdn.redcliffelabs.com/media/gallary-file/None/86512883-4212-48e2-974c-d66dea068bb1.webp"
                  }
                  alt="profileimg"
                  // width="100%"
                  // height="100%"
                  width={500}
                  height={500}
                />
              </div>
            </div>

            <div className={styles.right_sideLp2}>
              <div className={styles.right_sideLp3}>
                <div className={styles.right_sideLp2_backcolor}>
                  <div className={styles.whitebanner}>
                    <Image
                      src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/69780ca3-4abe-4f88-a130-7a1f182ec0bd.webp"
                      alt="logo"
                      width={100}
                      height={40}
                      // className={styles.whitebanner}
                    />
                  </div>
                  <div
                    className={`${styles.right_625px} ${styles.right_625px_CMSLP6}`}
                  >
                    <p
                      className={`${styles.lpmainTagHeading} ${styles.lpmainTagHeading_CMSLP6}`}
                    >
                      {cmsdata?.name ? cmsdata?.name : sysdata?.name}
                    </p>

                    <div className={styles.priceTag__parent}>
                      <div
                        className={`${styles.priceTag} ${styles.priceTag_CMSLP6}`}
                      >
                        <span>
                          ₹
                          <span style={{ textDecoration: "line-through" }}>
                            {cmsdata?.package_price
                              ? cmsdata?.package_price
                              : sysdata?.package_city_prices?.package_price
                              ? sysdata?.package_city_prices?.package_price
                              : sysdata?.package_price}
                          </span>
                        </span>
                        <span
                          style={{
                            fontWeight: "600",
                          }}
                        >
                          @&nbsp;₹
                          {cmsdata?.offer_price
                            ? cmsdata?.offer_price
                            : sysdata?.package_city_prices?.offer_price
                            ? sysdata?.package_city_prices?.offer_price
                            : sysdata?.offer_price}
                        </span>
                      </div>

                      <div className={styles.price__discount}>
                        <p>
                          Get <br />
                          <span>
                            {discountHandler(
                              cmsdata?.package_price
                                ? cmsdata?.package_price
                                : sysdata?.package_city_prices?.package_price
                                ? sysdata?.package_city_prices?.package_price
                                : sysdata?.package_price,
                              cmsdata?.offer_price
                                ? cmsdata?.offer_price
                                : sysdata?.package_city_prices?.offer_price
                                ? sysdata?.package_city_prices?.offer_price
                                : sysdata?.offer_price
                            )}
                            % OFF
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className={styles.scooterDiv}>
                      <span className={styles.test_included}>
                        <div className={styles.nabl_logo}>
                          <img
                            src="https://static-redcliffelabs.s3.amazonaws.com/media/gallary-file/None/f660e974-3176-4ccf-b48a-7ffd74e97b20.webp"
                            width="40px"
                            height="40px"
                            alt="scooter"
                          />{" "}
                        </div>
                        <div className={styles.nabl_text}>
                          NABL Recognized{" "}
                        </div>
                      </span>
                      <span className={styles.freHome}>
                        <div className={styles.scooter_image}>
                          <img
                            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/bce11af3-021f-4d59-8403-7fdd3ce49164.svg"
                            width="40px"
                            height="38px"
                            alt="scooter"
                          />{" "}
                        </div>
                        <div className={styles.free_home}>
                          {cmsdata?.free_collection == true ? "FREE" : null}{" "}
                          Home Sample Collection{" "}
                        </div>
                      </span>

                      {cmsdata?.free_report_consultation && (
                        <span className={styles.test_included}>
                          <div className={styles.nabl_logo}>
                            <Image
                              src={ConsultationImg}
                              width="40px"
                              height="40px"
                              alt="free consultation"
                            />
                          </div>
                          <div className={styles.nabl_text}>
                            FREE Report Consultation
                          </div>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className={styles.NewlpParameters}>
                  <Accordian
                    parameter={
                      cmsdata?.parameter
                        ? cmsdata.parameter
                        : sysdata?.parameter
                    }
                    description={
                      cmsdata?.description
                        ? cmsdata.description
                        : sysdata?.description
                    }
                  />
                </div>

                <div className={`${styles.lpNewForm_final} ${styles.fft}`}>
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
                      <div>
                        <div
                          className={`${styles.form__input} ${styles.numBox}`}
                        >
                          <span className={styles.userIcon}>
                            <FaUserCircle />
                          </span>
                          <div className={styles.inputDiv}>
                            <input
                              id="zywWhS7eKC"
                              // id="inputName"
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
                        <div
                          className={`${styles.form__input} ${styles.numBox}`}
                        >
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
                        <span
                          className={`${styles.FormError} ${styles.cityError}`}
                        >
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
                            style={{ width: "22px", height: "22px" }}
                            // defaultChecked={checked}
                          />
                          <RiWhatsappFill className={styles.wtsapIcon} /> Opt-in
                          for WhatsApp updates
                        </p>
                      </div>
                      <PrivacyCheckbox
                        privacyCheckbox={privacyCheckbox}
                        setPrivacyCheckbox={setPrivacyCheckbox}
                        className={styles.privacy}
                        textCss={{ fontSize: "14px", fontWeight: "400" }}
                      />
                      <button
                        id="LpTop"
                        type="submit"
                        disabled={disable}
                        className={
                          disable
                            ? styles.submitButton_disable
                            : styles.submitButton
                        }
                      >
                        Submit
                      </button>
                      <p className={styles.success}>{success}</p>
                      <p className={styles.disclamer}>*Prices are subject to change as per city</p>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
          <Lp6UspCards cmsdata={cmsdata} sysdata={sysdata} />
          {cmsdata?.test_details && (
            <div className={styles.upperSection_testDetails}>
              <div className={styles.testDetailsDivContainer}>
                <h3>TEST DETAILS</h3>
              </div>
              {cmsdata?.test_details}
            </div>
          )}
          <MostBookedPackage packageData={packageData} promotionalPackageName={promotionalPackageName} setRecommendedPackage={setRecommendedPackage} />

          <WhyChoose data={cmsdata} />
          <div className={styles.footercontainer}>
            <PopupModal
              footerTel={cmsdata?.phone_number}
              time={popUpTimeout}
              hide={displaypop}
              free1={cmsdata?.free_collection == true ? "Free" : null}
            />
          </div>
          <Footer number={cmsdata?.phone_number} />
        </div>

        {openSuccessModal && (
          <div className={styles.banner__success__modal__overlay}>
            <div className={styles.banner__success__modal__wrapper}>
              <div
                onClick={() => closeHandler()}
                className={styles.banner__modal__close__btn}
              >
                <AiOutlineCloseCircle size={22} />
              </div>
              <div className={styles.banner__success__modal__image}>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/3af06841-4937-4b9b-8c3a-c04ed73704c8.svg"
                  height={52}
                  width={54}
                  layout="intrinsic"
                  alt="success modal"
                />
              </div>
              {loginInitiated ? (
                <>
                  <h2>We’ve Got Your Request!</h2>
                  <p>You can book your slot now</p>
                </>
              ) : (
                <>
                  <p>
                    {cmsdata?.success_message
                      ? cmsdata?.success_message
                      : `We have received your information. We shall call you in few
                minutes to confirm the details. For any queries please call us at `}
                    {!cmsdata?.success_message && cmsdata?.phone_number && (
                      <a href={`tel:+91${cmsdata.phone_number}`}>
                        {cmsdata.phone_number + " "}
                      </a>
                    )}
                    {!cmsdata?.success_message && "- Team Redcliffe Labs"}
                  </p>
                  {cmsdata?.lead_success_link_text && cmsdata?.lead_success_link ? 
              <div className={styles.successLink}>
                <p>
                  {cmsdata?.lead_success_link_text}  
                  <a href={cmsdata?.lead_success_link}>{cmsdata?.lead_success_link?.replace(/^(http:\/\/|https:\/\/)/, '').replace(/\/$/, '')}
                  </a>
                </p>
              </div> : null}
                </>
              )}
            </div>
          </div>
        )}
      </div>
      <div
        className={styles.pixeltag}
        dangerouslySetInnerHTML={{
          __html: `${cmsdata?.body_pixel_tag}`,
        }}
      ></div>
    </div>
  );
}

export default Lp2;
