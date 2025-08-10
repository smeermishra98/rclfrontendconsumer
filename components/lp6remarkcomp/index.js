import React, { useState, useEffect } from "react";
import * as styles from "./lp6remark.module.css";
import Footer from "../lp-pages/Footer/Footer";
import { FaUserCircle } from "react-icons/fa";
import { FaMapPin } from "react-icons/fa";
import { RiWhatsappFill } from "react-icons/ri";
import { BiMessageRoundedDetail, BiTimeFive } from "react-icons/bi";
import { useSelector, useDispatch } from "react-redux";
import { getCityList } from "../../src/slice/citySlice";
import Image from "next/image";
import CloseIcon from "@mui/icons-material/Close";
import { Modal, Box } from "@mui/material";
import { useRouter } from "next/router";
import {
  verifyUserNumber,
  verifyUserNumberOnBlur,
  getFormattedNumber,
} from "../Lpcomponent/FormValidationFunction";
import axios from "axios";
import Accordian from "../lp-pages/Accordian/Accordian";
import MostBookedPackage from "../LP6Comp/MostBookedPackage/MostBooked";
import WhyChoose from "../WhyChooseLp/WhyChoose";
import PopupModal from "../PopupNotification/PopupModal";
import { useDeviceType } from "../../customHooks";
import PrivacyCheckbox from "../PrivacyCheckbox";
import { Hash256 } from "../../common/utils";
function Lp6({ cmsdata, sysdata, packageData, promotionalPackageName }) {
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
  const [cityError, setCityError] = useState("");
  const [nameError, setNameEror] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [displayCityList, setDisplayList] = useState(false);
  const [remark, setRemark] = useState("");
  const [remarkError, setRemarkError] = useState("");
  const [checked, setChecked] = useState("true");
  const [disable, setDisable] = useState(true);
  const [success, setSuccess] = useState("");
  const [optin, setOptIn] = useState(true);
  const [popUpTimeout, setPopUpTimeout] = useState(60000);
  const dispatch = useDispatch();
  let citiesObj = useSelector((state) => state.city);
  let cities = citiesObj?.navCities;
  const [timing, settiming] = useState("");
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [privacyCheckbox, setPrivacyCheckbox] = useState(true);

  useEffect(() => {
    if (userPhone == "" || phoneError != "" || !privacyCheckbox) {
      setDisable(true);
    } else {
      setDisable(false);
    }
  }, [userPhone, phoneError, privacyCheckbox]);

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

  const handelremark = (e) => {
    setRemark(e.target.value);
    if (e.target.value.length > 1000) {
      setRemarkError("You can only add upto 1000 characters.");
    } else {
      setRemarkError("");
    }
  };

  const handeltiming = (e) => {
    settiming(e.target.value);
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

  const packagePrice = cmsdata?.offer_price || sysdata?.package_city_prices?.offer_price || sysdata?.offer_price;
  const packageName = cmsdata?.name || sysdata?.name;

  const timeConverter = (timing) => {
    const [time, modifier] = timing.split(" ");
    let [hours, minutes] = time.split(":");
    if (hours === "12") {
      hours = "00";
    }
    if (modifier === "PM") {
      hours = parseInt(hours, 10) + 12;
    }
    return `${hours}:${minutes}`;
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

    let data = {
      body: {
        name: userName?.trim(),
        phone_no: userPhone,
        city: userCity?.trim(),
        optin: optin,
        source: cmsdata?.lead_source ? cmsdata?.lead_source : (deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web"),
        url: url2,
        package_name: packageName,
        price: packagePrice?.toString(),
        message: remark,
        time_slot: timeConverter(timing),
        optin_data_process: privacyCheckbox
      },
    };

    //Remove undefined values from the body object
    for (const key in data?.body) {
      if (!data?.body[key] || data?.body[key] === ":undefined") {
        delete data?.body[key];
      }
    }
    if (!phoneError && !nameError && !cityError && !remarkError) {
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
      setRemark("");
      settiming("");
      setOpenSuccessModal(true);
      localStorage.setItem("userData", JSON.stringify(userData));
    }

    // Add Moengage event
    window.Moengage?.track_event("generate_lead", {
version: "v5",
      name: userName,
      phone_no: userPhone,
      city: userCity,
      optin: optin,
      source: cmsdata?.lead_source ? cmsdata?.lead_source : (deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web"),
      url: url2,
      package_name: packageName,
      price: packagePrice?.toString(),
      message: remark,
      time_slot: timeConverter(timing),
    });
  }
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
  const timingslot = [
    "6:00 AM",
    "6:30 AM",
    "7:00 AM",
    "7:30 AM",
    "8:00 AM",
    "8:30 AM",
    "9:00 AM",
    "9:30 AM",
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "12:30 PM",
    "1:00 PM",
    "1:30 PM",
    "2:00 PM",
    "2:30 PM",
    "3:00 PM",
    "3:30 PM",
    "4:00 PM",
    "4:30 PM",
    "5:00 PM",
    "5:30 PM",
    "6:00 PM",
    "6:30 PM",
    "7:00 PM",
    "7:30 PM",
    "8:00 PM",
    "8:30 PM",
    "9:00 PM",
    "9:30 PM",
    "10:00 PM",
  ];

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
                  objectFit="cover"
                  style={{ width: "100%" }}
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
                  width={500}
                  height={500}
                  style={{ width: "100%" }}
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
                              ? cmsdata?.package_price : sysdata?.package_city_prices?.package_price ? sysdata?.package_city_prices?.package_price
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
                            ? cmsdata?.offer_price : sysdata?.package_city_prices?.offer_price ? sysdata?.package_city_prices?.offer_price
                            : sysdata?.offer_price}
                        </span>
                      </div>

                      <div className={styles.price__discount}>
                        <p>
                          Get <br />
                          <span>
                            {discountHandler(
                              cmsdata?.package_price
                                ? cmsdata?.package_price : sysdata?.package_city_prices?.package_price ? sysdata?.package_city_prices?.package_price
                                : sysdata?.package_price,
                              cmsdata?.offer_price
                                ? cmsdata?.offer_price : sysdata?.package_city_prices?.offer_price ? sysdata?.package_city_prices?.offer_price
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
                            width="50px"
                            height="50px"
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
                            width="47px"
                            height="45px"
                            alt="scooter"
                          />{" "}
                        </div>
                        <div className={styles.free_home}>
                          {cmsdata?.free_collection == true ? "FREE" : null}{" "}
                          Home Sample Collection{" "}
                        </div>
                      </span>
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
                        {" "}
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

                      <div className={styles.lp6remark_remark_box}>
                        <div
                          className={`${styles.form__input} ${styles.numBox}`}
                        >
                          <span className={styles.userIcon}>
                            <BiMessageRoundedDetail />
                          </span>
                          <div className={styles.inputDiv}>
                            <input
                              id="zywWhS7eKC"
                              type="text"
                              placeholder="Do you have any requests?"
                              onChange={handelremark}
                              value={remark}
                              style={{ border: "none" }}
                            />
                          </div>
                        </div>
                        <span className={styles.FormError}>{remarkError}</span>
                      </div>

                      <div className={styles.lp6remark_timing_box}>
                        <div
                          className={`${styles.form__input} ${styles.numBox}`}
                        >
                          <span className={styles.userIcon}>
                            <BiTimeFive />
                          </span>
                          <div className={styles.inputDiv}>
                            <select
                              id="zywWhS7eKC"
                              type="text"
                              onChange={handeltiming}
                              value={timing}
                              style={{ border: "none" }}
                            >
                              <option value="" disabled selected>
                                Preferred Call Back Time Slot
                              </option>
                              {timingslot.map((item) => {
                                return (
                                  <>
                                    <option value={item}>{item}</option>
                                  </>
                                );
                              })}
                            </select>
                          </div>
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
                          />
                          <RiWhatsappFill className={styles.wtsapIcon} /> Opt-in
                          for WhatsApp updates
                        </p>
                      </div>
                      <PrivacyCheckbox 
                        privacyCheckbox={privacyCheckbox} 
                        setPrivacyCheckbox={setPrivacyCheckbox} 
                        textCss={{ fontSize: "14px", fontWeight: "400", color: "#858585" }}
                        divCss={{ marginBottom: "20px" }}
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
                        SUBMIT
                      </button>
                      <p className={styles.success}>{success}</p>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>

          <div className={`${styles.newCardslp} ${styles.lpCard1024}`}>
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
                      {cmsdata?.tat_time
                        ? cmsdata?.tat_time
                        : sysdata?.tat_time}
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
                      // width="100%"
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
                    <span className={styles.mainHeading}>
                      Sample Collection
                    </span>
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
                        : sysdata?.recommended_age}
                    </span>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
          <MostBookedPackage packageData={packageData} promotionalPackageName={promotionalPackageName} />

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

        <Modal
          open={openSuccessModal}
          onClose={() => setOpenSuccessModal(false)}
        >
          <Box className={styles.centreModal}>
            <div className={styles.successMessageCont}>
              <p className={`${styles.leadMessage} ${styles.successMessage}`}>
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
              <CloseIcon
                onClick={() => setOpenSuccessModal(false)}
                className={styles.closeIcon}
              />
            </div>
          </Box>
        </Modal>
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

export default Lp6;
