import React, { useState, useEffect } from "react";
import styles from "./AllergyLp.module.css";
import Image from "next/image";
import { useSelector, useDispatch } from "react-redux";
import {
  verifyUserNumber,
  verifyUserNumberOnBlur,
  getFormattedNumber,
} from "../../components/Lpcomponent/FormValidationFunction";
import axios from "axios";
import { useRouter } from "next/router";
import { getCityList } from "../../src/slice/citySlice";
import { RiWhatsappFill } from "react-icons/ri";
import WhyBook from "./WhyBook/WhyBook";
import FaqAllergy from "./FaqAllergy.js/FaqAllergy";
import TestName from "./TestName/TestName";
import CloseIcon from "@mui/icons-material/Close";
import { Modal, Box } from "@mui/material";
import DoctorsSayingCard from "./DoctorsSayingCard/DoctorsSayingCard";
import { useDeviceType } from "../../customHooks";
import PrivacyCheckbox from "../PrivacyCheckbox/index";
import { Hash256 } from "../../common/utils";
const AllergyLp = ({
  cmsdata,
  sysdata,
  packageParams,
  testimonialsData,
  packageData,
}) => {
  const [open, setOpen] = useState(false);
  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);
  const cities = useSelector((state) => state?.city?.navCities);
  const [disable, setDisable] = useState(true);
  const dispatch = useDispatch();
  const router = useRouter();
  const [userName, setUserName] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [userCity, setUserCity] = useState("");
  const [cityError, setCityError] = useState("");
  const [nameError, setNameEror] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [displayCityList, setDisplayList] = useState(false);
  const [optin, setOptIn] = useState(true);
  const isMobile = useDeviceType() === "mobile";
  const packagePrice =
    cmsdata?.offer_price ||
    sysdata?.package_city_prices?.offer_price ||
    sysdata?.offer_price;
  const packageName = cmsdata?.name || sysdata?.name;
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [privacyCheckbox, setPrivacyCheckbox] = useState(true);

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

  const generateLeadForm = async (e, id) => {
    e.preventDefault();
    if (verifyUserNumberOnBlur(userPhone, setPhoneError, "withoutPrefix")) {
      const lp_url = `${process.env.BASE_URL}${router?.asPath}`;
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
            : isMobile
            ? "Ecommerce-mWeb"
            : "Ecommerce-Web",
          url: url2,
          package_name: packageName,
          price: packagePrice?.toString(),
          optin_data_process: privacyCheckbox,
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
        onOpenModal();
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
        source: cmsdata?.lead_source
          ? cmsdata?.lead_source
          : isMobile
          ? "Ecommerce-mWeb"
          : "Ecommerce-Web",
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

  const discountHandler = (price1, price2) => {
    let disc = ((parseInt(price1) - parseInt(price2)) / parseInt(price1)) * 100;
    return Math.floor(disc);
  };

  var faqData = [];
  try {
    if (sysdata?.faq) {
      faqData = JSON.parse(sysdata?.faq);
    } else {
      faqData = [];
    }
  } catch (error) {
    faqData = [];
  }

  const parameterCount = cmsdata?.parameter
    ? cmsdata?.parameter
    : sysdata?.parameter;

  return (
    <section className={styles.allergylp_container}>
      <div className={styles.allergylp_header}>
        <div className={styles.allergylp_header_logo}>
          <Image
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/762d53ff-c9ea-45e1-ab34-2b75f0bb0754.webp"
            width={121}
            height={47}
            alt="logo"
            style={{ height: "100%", width: "100%" }}
          />
        </div>
      </div>
      <div
        className={styles.allergylp_container_max}
        style={
          !isMobile
            ? {
                backgroundColor: cmsdata?.background_color
                  ? cmsdata?.background_color
                  : "#DBF5F9",
              }
            : {}
        }
      >
        <div className={styles.AllergyLp_all_content_div}>
          <div
            className={styles.allergylp_container_box}
            style={
              isMobile
                ? {
                    backgroundColor: cmsdata?.background_color
                      ? cmsdata?.background_color
                      : "#DBF5F9",
                  }
                : {}
            }
          >
            <div className={styles.allergylp_usp}>
              {packageData?.package_json?.map((item, index) => (
                <div className={styles.allergylp_usp_box} key={index}>
                  <div className={styles.allergylp_svg}>
                    {/* <Taxbenfit /> */}
                    <Image
                      src={item.image}
                      width={40}
                      height={40}
                      quality={100}
                      alt="usp name"
                    />
                  </div>
                  <div className={styles.allergylp_usp_content}>
                    <span>{item.heading}</span>
                    <p>{item.content}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.allergylp_image_price}>
              <div className={styles.allergylp_desktp_image}>
                <Image
                  src={
                    cmsdata?.desktop_banner?.data?.attributes?.url
                      ? cmsdata?.desktop_banner?.data?.attributes?.url
                      : "https://staticcdn.redcliffelabs.com/media/gallary-file/None/9a550d9b-2e57-4cec-92b3-15edd655d74e.png"
                  }
                  width={394}
                  height={406}
                  quality={100}
                  alt="desktop image"
                  style={{ height: "100%", width: "100%" }}
                />
              </div>
              <div className={styles.allergylp_mobile_image}>
                <div className={styles.allergylp_image_box}>
                  <Image
                    src={
                      cmsdata?.mobile_banner?.data?.attributes?.url
                        ? cmsdata?.mobile_banner?.data?.attributes?.url
                        : "https://staticcdn.redcliffelabs.com/media/gallary-file/None/3207a487-3136-4071-bf2d-0ec8c73158ce.png"
                    }
                    width={175}
                    height={180}
                    quality={100}
                    alt="mobile image"
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <button className={styles.allergylp_disscount_btn}>
                  Save{" "}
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
                  %
                </button>
              </div>
              <div className={styles.allergylp_container_mrp_offer}>
                <div className={styles.allergylp_mrp_container}>
                  <div className={styles.allergylp_mrp}>
                    <p>MRP</p>
                    <span>
                      ₹
                      {cmsdata?.package_price
                        ? cmsdata?.package_price
                        : sysdata?.package_city_prices?.package_price
                        ? sysdata?.package_city_prices?.package_price
                        : sysdata?.package_price}
                    </span>
                  </div>
                  <div className={styles.allergylp_offerprice}>
                    <p>Offer Price</p>
                    <span>
                      ₹
                      {cmsdata?.offer_price
                        ? cmsdata?.offer_price
                        : sysdata?.package_city_prices?.offer_price
                        ? sysdata?.package_city_prices?.offer_price
                        : sysdata?.offer_price}
                    </span>
                  </div>
                </div>

                <div className={styles.allergylp_package_name}>
                  <span className={styles.allergylp_name}>
                    {cmsdata?.name ? cmsdata?.name : sysdata?.name}
                  </span>
                  <p className={styles.allergylp_Parameters}>
                    Covers {parameterCount}{" "}
                    {+parameterCount === 1 ? "Parameter" : "Parameters"}
                  </p>
                </div>
                <button className={styles.allergylp_disscount_btn_desktop}>
                  Save{" "}
                  {discountHandler(
                    cmsdata?.package_price
                      ? cmsdata?.package_price
                      : sysdata?.package_price,
                    cmsdata?.offer_price
                      ? cmsdata?.offer_price
                      : sysdata?.offer_price
                  )}
                  %
                </button>
              </div>
            </div>
          </div>

          <div className={styles.allergylp_form_container}>
            <span className={styles.allergylp_form_text}>
              {cmsdata?.form_title
                ? cmsdata?.form_title
                : "Let Us Help You Out"}
            </span>
            <form onSubmit={(e) => generateLeadForm(e, "top/version5")}>
              <div className={styles.allergylp_form_box}>
                <label className={styles.allergylp_form_name}>Name*</label>
                <input
                  type="text"
                  placeholder="Enter Name"
                  required
                  className={styles.allergylp_form_inputField}
                  onChange={handelUserName}
                  value={userName}
                />
                <span className={styles.FormError}>{nameError}</span>
              </div>
              <div className={styles.allergylp_form_box}>
                <label className={styles.allergylp_form_name}>
                  Phone Number*
                </label>
                <input
                  type="text"
                  placeholder="Enter Phone Number"
                  required
                  className={styles.allergylp_form_inputField}
                  onChange={handelPhoneChange}
                  onBlur={handlePhoneValidationOnBlur}
                  value={userPhone}
                />
                <span className={styles.FormError}>{phoneError}</span>
              </div>
              <div className={styles.allergylp_form_box}>
                <label className={styles.allergylp_form_name}>City*</label>
                <input
                  type="text"
                  placeholder="Enter City"
                  required
                  className={styles.allergylp_form_inputField}
                  onChange={handelCityChange}
                  value={userCity?.replaceAll("_", "")}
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
                  {userCity !== "" && !cityError && cities?.cities
                    ? cities.cities
                        .filter((name) => {
                          if (userCity == "") {
                            return name;
                          } else if (
                            name.toLowerCase().includes(userCity?.toLowerCase())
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
                  />
                  <RiWhatsappFill className={styles.wtsapIcon} /> Opt-in for
                  WhatsApp updates
                </p>
              </div>
              <PrivacyCheckbox
                privacyCheckbox={privacyCheckbox}
                setPrivacyCheckbox={setPrivacyCheckbox}
              />
              <div className={styles.allergylp_form_box}>
                <button
                  id="Allergay lp"
                  disabled={disable}
                  className={
                    disable
                      ? styles.allergylp_disable_btn
                      : styles.allergylp_form_btn
                  }
                >
                  Book now
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <DoctorsSayingCard testimonialData={testimonialsData?.testimonials} />
      <WhyBook />
      {packageParams?.length >= 1 && (
        <div className={styles.testname_container_box}>
          <div className={styles.textname_heading_content}>
            <span className={styles.testname_heading}>Test Parameters :</span>
          </div>
        </div>
      )}
      {packageParams?.length >= 1 && (
        <div id="parameter">
          <div className={styles.acc_div}>
            {packageParams &&
              packageParams?.map((allData, index) => {
                return <TestName key={index} data={allData} />;
              })}
          </div>
        </div>
      )}

      <div className={styles.allergylp_faq_container}>
        {faqData.length > 0 && (
          <>
            <div className={styles.AllergyLp_faq_question}>
              <h1 className={styles.faq_heading}>
                {"Frequently Asked Questions"}
              </h1>
              <p className={styles.faq_sub_heading}>
                Helps you know your test better
              </p>
            </div>
          </>
        )}
        {faqData && <FaqAllergy faqData={faqData} />}
      </div>
      <Modal open={openSuccessModal} onClose={() => setOpenSuccessModal(false)}>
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

      <div
        className={styles.pixeltag}
        dangerouslySetInnerHTML={{
          __html: `${cmsdata?.body_pixel_tag}`,
        }}
      ></div>
    </section>
  );
};

export default AllergyLp;
