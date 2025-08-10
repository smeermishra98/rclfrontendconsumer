import { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/router";

import Image from "next/image";
import { Modal, Box } from "@mui/material";
import Accordian from "../lp-pages/Accordian/Accordian";
import MostBookedPackage from "../LP6Comp/MostBookedPackage/MostBooked";
import Footer from "../../components/lp-pages/Footer/Footer";


import axios from "axios";

// import { getCityList } from "../../src/slice/citySlice";
import {
  getMMITokenNoAuth,
  getMMISuggestedLocations,
  selectMMILoading,
  selectMMIToken,
  selectMMISuggestedLocations,
} from "../../src/slice/mapMyIndiaSlice";
import {
  getGeofenceArea,
  resetGeofenceArea,
  selectGeofenceArea,
  selectGeofenceLoading,
  selectUserError,
  resetError,
} from "../../src/slice/userSlice";

import {
  verifyUserNumber,
  verifyUserNumberOnBlur,
  getFormattedNumber,
} from "../../components/Lpcomponent/FormValidationFunction";
import { RED_MMI_ADDRESS } from "../../shared/variables";

import { FaUserCircle, FaMapPin } from "react-icons/fa";
import { RiWhatsappFill } from "react-icons/ri";
import { CircularProgress } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CrossIcon from "../../assets/svg/crossIcon.svg";
import * as styles from "../LP6Comp/LP6Comp.module.css";
import styles2 from "./Lp6Locality.module.css";
import WhyChoose from "../WhyChooseLp/WhyChoose";
import PopupModal from "../PopupNotification/PopupModal";
import { useDeviceType } from "../../customHooks";
import PrivacyCheckbox from "../PrivacyCheckbox";
import { Hash256 } from "../../common/utils";
const LP6Locality = ({ cmsdata, sysdata, packageData, promotionalPackageName }) => {
  const deviceType = useDeviceType();
  const router = useRouter();
  const dispatch = useDispatch();
  const localityRef = useRef();

  const [userName, setUserName] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [searchedLocality, setSearchedLocality] = useState("");
  const [showMMISuggestion, setShowMMISuggestion] = useState(false);
  const [selectedLocality, setSelectedLocality] = useState(null);
  const [nameError, setNameError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [localityError, setLocalityError] = useState("");
  const [disable, setDisable] = useState(true);
  const [optin, setOptIn] = useState(true);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [openLocalityErrorModal, setOpenLocalityErrorModal] = useState(false);
  const [popUpTimeout, setPopUpTimeout] = useState(60000);
  const [displayPopUpModal, setDisplayPopUpModal] = useState(false);
  const [privacyCheckbox, setPrivacyCheckbox] = useState(true);

  // const citiesObj = useSelector((state) => state?.city?.navCities);
  // const cities = citiesObj?.cities ?? [];
  const MMILoading = useSelector(selectMMILoading);
  const MMIToken = useSelector(selectMMIToken);
  const geofenceLoading = useSelector(selectGeofenceLoading);
  const MMISuggestedLocations = useSelector(selectMMISuggestedLocations);
  const geofenceArea = useSelector(selectGeofenceArea);
  const userError = useSelector(selectUserError);

  useEffect(() => {
    if (cmsdata?.phone_number) {
      setDisplayPopUpModal(true);
    }

    // !cities?.length && dispatch(getCityList());
    !MMIToken && dispatch(getMMITokenNoAuth());

    let userInfo = JSON.parse(localStorage.getItem("userData"));
    if (userInfo) {
      setUserName(userInfo?.name);
      setUserPhone(userInfo?.phone);
    }

    // outsideClickHandler(localityRef.current, () => setShowMMISuggestion(false))
  }, []);

  useEffect(() => {
    if (!geofenceLoading && (geofenceArea || userError)) {
      // console.log("geofenceArea", geofenceArea);
      if (geofenceArea?.status && geofenceArea?.cityid) {
        setSearchedLocality(
          selectedLocality?.placeName + ", " + selectedLocality?.placeAddress
        );
        setShowMMISuggestion(false);
        setLocalityError("");
      } else {
        if (userError?.message.includes("timeout"))
          selectLocalityHandler(selectedLocality);
        else {
          if (userName && !nameError && userPhone && !phoneError)
            generateLead(false);
          setOpenLocalityErrorModal(true);
          setSelectedLocality(null);
        }
        dispatch(resetError());
        dispatch(resetGeofenceArea());
      }
    }
  }, [geofenceLoading]);

  const enableDisableSubmit = () => {
    if (
      userName === "" ||
      userPhone?.length < 10 ||
      selectedLocality === null ||
      geofenceLoading === true ||
      nameError !== "" ||
      phoneError !== "" ||
      !privacyCheckbox
    ) {
      !disable && setDisable(true);
    } else {
      disable && setDisable(false);
    }
  };

  const handleUserName = (e) => {
    setUserName(e.target.value);

    if (e.target.value == "") {
      setNameError("");
      return;
    }

    const characterRegex = /^([A-Za-z]+[ ]?)+$/;
    if (!e.target.value.match(characterRegex)) {
      setNameError("invalid user name");
    } else {
      setNameError("");
    }
  };

  const handlePhoneValidationOnBlur = () => {
    verifyUserNumberOnBlur(userPhone, setPhoneError, "withoutPrefix");
  };

  const handlePhoneChange = (e) => {
    const newNumber = e.target.value.replaceAll("-", "");
    if (newNumber.length <= 10) {
      verifyUserNumber(newNumber, setUserPhone, setPhoneError, "withoutPrefix");
    } else {
      e.target.value = getFormattedNumber(userPhone);
    }
  };

  const serachLocalityChangeHandler = (e) => {
    let newLocality = e.target.value;

    if (RED_MMI_ADDRESS.MMIGeolocationIntervalId) {
      clearInterval(RED_MMI_ADDRESS.MMIGeolocationIntervalId);
    }

    setSearchedLocality(newLocality);
    setShowMMISuggestion(false);
    setLocalityError("");

    if (newLocality !== "") {
      RED_MMI_ADDRESS.MMIGeolocationIntervalId = setTimeout(() => {
        dispatch(
          getMMISuggestedLocations({ searchText: newLocality, MMIToken })
        );
        setShowMMISuggestion(true);
      }, [500]);
    }
  };

  const selectLocalityHandler = (locality) => {
    setSelectedLocality(locality);
    dispatch(getGeofenceArea({ eloc: locality.eLoc }));
  };

  const clearLocalityHandler = () => {
    setSearchedLocality("");
    // setLocalityError("")
    setSelectedLocality(null);
    setShowMMISuggestion(false);
    dispatch(resetGeofenceArea());
  };

  const generateLead = async (isServiceable, id = "top/version5") => {
    const url = `${process.env.BASE_URL}${router?.asPath}`;
    const [path, query_param] = url.split("?");
    let urlToSend = "";
    if (query_param) {
      urlToSend = path + "/" + id + "?" + query_param;
    } else {
      urlToSend = path + "/" + id;
    }

    const packagePrice = cmsdata?.offer_price || sysdata?.package_city_prices?.offer_price || sysdata?.offer_price;
    const packageName = cmsdata?.name || sysdata?.name;
    let city = geofenceArea?.city_name || selectedLocality?.addressTokens?.city;
    let location =selectedLocality?.placeName + ", " + selectedLocality?.placeAddress;
    let body = {
      name: userName?.trim(),
      phone_no: userPhone,
      city: city?.trim(),
      location: location?.trim(),
      serviceable: isServiceable,
      optin: optin,
      source: cmsdata?.lead_source ? cmsdata?.lead_source : (deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web"),
      url: urlToSend,
      package_name: packageName,
      price: packagePrice?.toString(),
      optin_data_process: privacyCheckbox
    };

    axios.post(`${process.env.GENERATE_LEAD}generate-lead-by-user/`, body);

    window.dataLayer = window.dataLayer || [];

    await Hash256(userPhone).then((hash) =>
      window.dataLayer.push({ event: "ei_form_submit", ph256: `${hash}` })
    );

    // Add Moengage event
    const { version, ...moengageEvent } = body;
    window.Moengage?.track_event("generate_lead", {...moengageEvent, version: "v5" });
  };

  const submitHandler = (e, id) => {
    e.preventDefault();
    generateLead(true, id);
    setUserName("");
    setUserPhone("");
    setSearchedLocality("");
    setSelectedLocality(null);
    setOptIn(true);
    setOpenSuccessModal(true);

    let city = geofenceArea?.city_name || selectedLocality?.addressTokens?.city;

    const userData = {
      phone: userPhone,
      name: userName,
      city: city,
    };
    localStorage.setItem("userData", JSON.stringify(userData));
  };

  const getDiscount = (price1, price2) => {
    let disc = ((parseInt(price1) - parseInt(price2)) / parseInt(price1)) * 100;
    return Math.floor(disc);
  };

  enableDisableSubmit();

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
                  style={{ width: "100%" }}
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
                  width={500}
                  height={500}
                  priority={100}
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
                            {getDiscount(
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
                  {/* <Accordian data={cmsdata?.description ? cmsdata : sysdata} /> */}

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
                  {/* <form action="generateLead" onSubmit={generateLeadForm} id="LpForm"> */}
                  <form
                    id="LpForm"
                    className={styles.newLpTestForm}
                    onSubmit={(e) => submitHandler(e, "top/version5")}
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
                              onChange={handleUserName}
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
                              onChange={handlePhoneChange}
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

                      <div className={styles2.localityCont} ref={localityRef}>
                        <div
                          className={`${styles.citySelect} ${styles2.locInputCont}`}
                          style={{
                            filter:
                              selectedLocality &&
                              !geofenceLoading &&
                              geofenceArea?.status
                                ? "brightness(0.9)"
                                : "brightness(1)",
                          }}
                        >
                          <span
                            className={`${styles.locIcon} ${styles2.locIcon}`}
                          >
                            <FaMapPin />{" "}
                          </span>
                          <input
                            id="PKydt5tXuh"
                            type="text"
                            placeholder="Enter Locality"
                            onChange={serachLocalityChangeHandler}
                            value={searchedLocality}
                            className={styles2.localityInput}
                            onBlur={() => {
                              !selectedLocality &&
                                setLocalityError(
                                  "Please select locality from list"
                                );
                            }}
                            // autoComplete="do-not-autofill"
                            // autoComplete="new-password"
                            autoComplete="off"
                            disabled={!!selectedLocality}
                          />
                          <span
                            className={`${styles.FormError} ${styles.cityError}`}
                          >
                            {localityError}
                          </span>

                          {searchedLocality ? (
                            MMILoading ? (
                              <CircularProgress
                                size={15}
                                thickness={6}
                                style={{
                                  flexShrink: "0",
                                  color: "grey",
                                  marginLeft: "10px",
                                }}
                              />
                            ) : (
                              <CrossIcon
                                size={15}
                                thickness={6}
                                className={styles2.crossIcon}
                                onClick={clearLocalityHandler}
                              />
                            )
                          ) : null}

                          {/* {(searchedLocality && MMILoading) &&
                            <CircularProgress size={15} thickness={6} style={{ flexShrink: '0', color: 'grey', marginLeft: '10px' }} />
                          }

                          {(selectedLocality && !geofenceLoading && geofenceArea?.status) &&
                            <CrossIcon size={15} thickness={6} style={{ flexShrink: '0', color: 'grey', marginLeft: '10px', fontSize: '2rem', cursor: 'pointer' }} onClick={clearLocalityHandler} />
                          } */}
                        </div>

                        {!MMILoading &&
                        MMISuggestedLocations?.length &&
                        showMMISuggestion ? (
                          <div
                            className={styles2.suggestionsCont}
                            id="suggestionsCont"
                          >
                            {MMISuggestedLocations.filter(
                              (location) =>
                                !location?.type?.match(
                                  /(district)|(subdistrict)|(state)/i
                                )
                            ) //city | pincode
                              .map((location, index) => {
                                if (index < 5) {
                                  return (
                                    <div
                                      onClick={() =>
                                        selectLocalityHandler(location)
                                      }
                                      key={location.eLoc}
                                      className={styles2.suggestion}
                                      style={{
                                        background:
                                          selectedLocality &&
                                          selectedLocality?.eLoc !==
                                            location?.eLoc
                                            ? "#f0f0f0"
                                            : "white",
                                        pointerEvents: selectedLocality
                                          ? "none"
                                          : "all",
                                        color:
                                          selectedLocality &&
                                          selectedLocality?.eLoc !==
                                            location?.eLoc
                                            ? "gray"
                                            : "#0e3f6c",
                                      }}
                                    >
                                      <span>
                                        {location?.placeName +
                                          ", " +
                                          location?.placeAddress}
                                      </span>
                                      {selectedLocality?.eLoc ===
                                        location?.eLoc &&
                                        geofenceLoading && (
                                          <CircularProgress
                                            size={15}
                                            thickness={6}
                                            style={{
                                              flexShrink: "0",
                                              marginTop: "3px",
                                            }}
                                          />
                                        )}
                                    </div>
                                  );
                                }
                              })}
                          </div>
                        ) : null}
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
                      // width="100%"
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
          <MostBookedPackage packageData={packageData} promotionalPackageName={promotionalPackageName} />

          <WhyChoose data={cmsdata} />
          <div className={styles.footercontainer}>
          <PopupModal
              footerTel={cmsdata?.phone_number}
              time={popUpTimeout}
              hide={displayPopUpModal}
              free1={cmsdata?.free_collection == true ? "Free" : null}
            />
          </div>
          <Footer number={cmsdata?.phone_number} />
          {/* <ScrolltoTop /> */}
        </div>

        <Modal
          open={openSuccessModal}
          onClose={() => setOpenSuccessModal(false)}
        >
          <Box className={styles2.centre}>
            <div className={styles2.successMessageCont}>
              <p className={`${styles.leadMessage} ${styles2.successMessage}`}>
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
                className={styles2.closeIcon}
              />
            </div>

            {router.asPath.includes(`/sms-bigtrunk-screening-package-1`) && (
              <img
                src="https://bigtrunk.o18.click/p?o=19118589&m=3476&t=i"
                width="0px"
                height="0px"
              />
            )}

            {router.asPath.includes(`/fkm-vital-screening-package`) && (
              <iframe
                src={`https://track.woost.io/pixel?adid=63a19ed495804e31775ccb3c&txn_id=${new Date().getTime()}&sale_amount=${
                  cmsdata?.offer_price
                }`}
                scrolling="no"
                frameBorder="0"
                width="1"
                height="1"
              ></iframe>
            )}

            {router.asPath.includes(
              `cms-lp/FKM-full-body-checkup-vitamin-d`
            ) && (
              <iframe
                src={`https://track.woost.io/pixel?adid=63a19ed495804e31775ccb3c&txn_id=${new Date().getTime()}&sale_amount=${
                  cmsdata?.offer_price
                }`}
                scrolling="no"
                frameBorder="0"
                width="1"
                height="1"
              ></iframe>
            )}
          </Box>
        </Modal>

        <Modal
          open={openLocalityErrorModal}
          onClose={() => setOpenLocalityErrorModal(false)}
        >
          <Box className={styles2.centre}>
            <div className={styles2.errorLocalityMessage}>
              <span>We do not provide services at this location.</span>
              <button onClick={() => setOpenLocalityErrorModal(false)}>
                OK
              </button>
            </div>
          </Box>
        </Modal>
      </div>
      {/* <img src={cmsdata?.pixel_tag} /> */}
      <div
        className={styles.pixeltag}
        dangerouslySetInnerHTML={{
          __html: `${cmsdata?.body_pixel_tag}`,
        }}
      ></div>
    </div>
  );
};

export default LP6Locality;
