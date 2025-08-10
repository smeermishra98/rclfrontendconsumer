import React, { useState, useEffect } from "react";
import styles from "./lp2.module.css";
import FooterLp from "../../components/FooterLp";
import { FaUserCircle } from "react-icons/fa";
import { FaMapPin } from "react-icons/fa";
import { RiWhatsappFill } from "react-icons/ri";
import { useSelector, useDispatch } from "react-redux";
import { getCityList } from "../../src/slice/citySlice";
import { generateLead } from "../../src/slice/HomePageSlice";
import { store } from "../../src/store";
import { unwrapResult } from "@reduxjs/toolkit";
import { getLpdata } from "../../src/slice/Lp9Slice";
import { fetchLpPackageDetail } from "../../src/slice/LpPageSlice";
import Image from "next/legacy/image";
import Modal from "react-responsive-modal";
import { WhychooseUs } from "../../components/Lpcomponent/component";
import { scrollToTop as Scroll} from "shared/utils" ;
import ScrolltoTop from "../../components/Scrolltotop/ScrolltoTop";
import { useRouter } from "next/router";
import { useDeviceType } from "../../customHooks";
import {
  verifyUserNumber,
  verifyUserNumberOnBlur,
  getFormattedNumber,
} from "../../components/Lpcomponent/FormValidationFunction";
// import { Modal } from "react-responsive-modal";

function Lp6({ packageDetail }) {
  const location = useRouter();
  const deviceType = useDeviceType();
  // const packageDetail = lpdata?.results?.at[0]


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
  const [displayCityList, setDisplayList] = useState(true);
  const [checked, setChecked] = useState("true");
  const [disable, setDisable] = useState(true);
  const [success, setSuccess] = useState("");
  const [optin, setOptIn] = useState(true);
  const [string, setString] = useState(false);
  const [popUpTimeout, setPopUpTimeout] = useState(60000);

  const dispatch = useDispatch();
  let citiesObj = useSelector((state) => state.city);
  let cities = citiesObj?.navCities;
  const router = useRouter();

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

  useEffect(() => {
    const data = dispatch(fetchLpPackageDetail());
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

  const validatePhoneNumber = () => {
    let phoneno = /^\d{10}$/;
    if (userPhone == "") {
      setPhoneError("");
    } else if (!userPhone.match(phoneno) || parseInt(userPhone[0]) < 6) {
      setPhoneError("Enter a valid number");
      return false;
    } else {
      return true;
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

  const handelSubmitForm = (e) => {
    e.preventDefault();
    const data = {
      body: {
        name: userName,
        phone_no: userPhone,
        city: userCity,
        optin: optin,
        source: deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web",
        url: `https://redcliffelabs.com${router?.asPath}/top`,
      },
    };
    if(userPhone.length == 10){
    dispatch(generateLead(data));
    setUserName("");
    setUserPhone("");
    setUserCity("");
    setOptIn(true);
    onOpenModal2();
    }
  };

  useEffect(() => {
    const thePath = router.asPath;
    thePath.includes("sisters") ? setString(false) : setString(true);
  }, []);

  const getCustomBackground = (slug) => {
    if (slug.includes(`/sisters-special-care-package`)) {
      return {
        src: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/385449ef-e1fb-413d-bf23-abe66782fdbd.jpg",
        width: 700,
        height: 800,
      };
    }
    if (slug.includes(`/brothers-special-care-package`)) {
      return {
        src: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/5eb11315-2943-4f7d-b697-48881ba9810a.jpg",
        width: 700,
        height: 800,
      };
    }
    return null;
  };

  const customBackground = getCustomBackground(router.asPath);

  return (
    <div>
      <div className={styles.lp2}>
        <div className={styles.Newlpbg}>
          <div className={`${styles.lp2Container} ${styles.lp2Container2}`}>
            {customBackground ? (
              <Image
                src={customBackground.src}
                alt="profileimg"
                width={customBackground.width}
                height={customBackground.height}
              />
            ) : (
              <div
                className={`${styles.left_sideLpnew} ${styles.left_sideLpnewContainer}`}
              >
                <div className={`${styles.newBrand} ${styles.newBrand2}`}>
                  <Image
                    width={150}
                    height={50}
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/6666d24d-f9ef-44e3-8aa7-5230252a55c7.webp"
                    alt="LOGO"
                  />
                </div>
                <div
                  className={`${styles.left_625px_New_Adlp2}  ${styles.left_625px_restore} ${styles.lp6ImgPosition} `}
                >
                  <Image
                    src="https://redcliffelabs.com/static/media/ring.4e634c9e.svg"
                    width={0}
                    height={0}
                    layout="fill"
                    className={styles.ring}
                  />
                  <Image
                    src="https://redcliffelabs.com/static/media/Ellipse524.6423ff58.svg"
                    className={styles.bblurr}
                    width={0}
                    height={0}
                    layout="fill"
                  />
                  <Image
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/d7264053-09ec-4147-9fca-1d08f4544fc4.png"
                    alt="profileimg"
                    width={500}
                    height={500}
                    layout="fill"
                  />
                </div>
              </div>
            )}
            <div className={styles.right_sideLp2}>
              <span className={styles.moblogo}>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/69780ca3-4abe-4f88-a130-7a1f182ec0bd.webp"
                  width={120}
                  height={50}
                  className={styles.whitebanner}
                />
              </span>
              <div className={styles.right_625px}>
                <p className={styles.lpmainTagHeading}>{packageDetail?.name}</p>
                <div className={styles.priceTag}>
                  {packageDetail &&
                  packageDetail.package_price &&
                  packageDetail.offer_price ? (
                    <div>
                      <span style={{ fontSize: "2.5rem", color: "lightgray" }}>
                        ₹&nbsp;
                        <span
                          style={{
                            textDecoration: "line-through",
                            color: "lightgray",
                          }}
                        >
                          {packageDetail?.package_price}
                        </span>
                      </span>
                      <span style={{ fontSize: "3rem", fontWeight: "700" }}>
                        &ensp;@₹&nbsp; {packageDetail?.offer_price}
                      </span>
                    </div>
                  ) : (
                    <div></div>
                  )}
                </div>
                <div className={styles.scooterDiv}>
                  <span className={styles.test_included}>
                    {location.pathname.includes("/smart-full-body-checkup")
                      ? 71
                      : packageDetail && packageDetail.parameter
                      ? packageDetail.parameter
                      : null}{" "}
                    tests included{" "}
                  </span>
                  <span className={styles.freHome}>
                    FREE Home Sample Collection{" "}
                    <img
                      src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/19c06991-ff6d-4925-81a6-6505f3e60ea3.svg"
                      width="90px"
                      alt="scooter"
                    />
                  </span>
                </div>
                <div className={styles.NewlpParameters}>
                  <h5>Test Parameters</h5>
                  <p className={styles.parameterFont}>
                    Now with{" "}
                    {location.pathname.includes("/smart-full-body-checkup")
                      ? 71
                      : packageDetail && packageDetail.parameter
                      ? packageDetail.parameter
                      : null}{" "}
                    tests which includes{" "}
                  </p>
                  <p className={styles.paraDesc}>
                    {packageDetail && packageDetail.description
                      ? packageDetail.description
                      : null}
                  </p>
                </div>
                <div className={`${styles.lpNewForm_final} ${styles.fft}`}>
                  <form
                    action="generateLead"
                    onSubmit={handelSubmitForm}
                    onClick={() => setPopUpTimeout("600000")}
                    id="LpForm"
                  >
                    <div className={styles.form__div}>
                      <h4>Book Your Test</h4>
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
                              // onFocus={() => setOpenIt(true)}
                              // onFocus={handleFocus}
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
                                userPhone !== ""
                                  ? getFormattedNumber(userPhone)
                                  : ""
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
                          value={userCity}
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
                          <RiWhatsappFill className={styles.wtsapIcon} /> Opt-in
                          for WhatsApp updates
                        </p>
                      </div>

                      <button
                        id="LpTop"
                        type="submit"
                        disabled={disable ? "disabled" : ""}
                        className={
                          disable ? "disabled submitButton" : "submitButton"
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
              {packageDetail?.tat_time ? (
                <div className={styles.lpcards}>
                  <div className={styles.card__imglp}>
                    <Image
                      src={
                        "https://staticcdn.redcliffelabs.com/media/gallary-images/None/ac337b36-2d09-4dff-81e9-4de9ad5e805e.webp"
                      }
                      alt="reports"
                      width={52}
                      height={52}
                    />
                  </div>
                  <div className={styles.card__contentlp}>
                    <span className={styles.mainHeading}>Get Reports in</span>
                    <span className={styles.redHeading}>
                      {packageDetail?.tat_time}
                    </span>
                  </div>
                </div>
              ) : null}
              {packageDetail && packageDetail.fasting_time ? (
                <div className={styles.lpcards}>
                  <div className={styles.card__imglp}>
                    <Image
                      src={
                        "https://staticcdn.redcliffelabs.com/media/gallary-images/None/9744cfba-3b7d-478e-b33d-cb4a82a2404b.webp"
                      }
                      // width="100%"
                      alt="fasting"
                      width={52}
                      height={52}
                    />
                  </div>
                  <div className={styles.card__contentlp}>
                    <span className={styles.mainHeading}>
                      {" "}
                      Fasting Requirement
                    </span>
                    <span className={styles.redHeading}>
                      {packageDetail.fasting_time}
                    </span>
                  </div>
                </div>
              ) : null}
              {/**sample information */}
              {packageDetail && packageDetail.sample ? (
                <div className={styles.lpcards}>
                  <div className={styles.card__imglp}>
                    <Image
                      src={
                        "https://staticcdn.redcliffelabs.com/media/gallary-images/None/3f2cc36c-46ba-4f3b-a0be-9e2a4691f317.webp"
                      }
                      alt="Sample"
                      // width="100%"
                      width={52}
                      height={52}
                    />
                  </div>
                  <div className={styles.card__contentlp}>
                    <span className={styles.mainHeading}>
                      Sample Collection
                    </span>
                    <span className={styles.redHeading}>
                      {packageDetail.sample}
                    </span>
                  </div>
                </div>
              ) : null}

              {/**Home collection packDetail.home_collection */}
              {packageDetail && packageDetail.home_collection ? (
                <div className={styles.lpcards}>
                  <div className={styles.card__imglp}>
                    <Image
                      src="https://redcliffelabs.com/static/media/homeCar.ee268592.svg"
                      alt="home"
                      width={52}
                      height={52}
                    />
                  </div>
                  <div className={styles.card__contentlp}>
                    <span className={styles.mainHeading}>Home Collection</span>
                    <span className={styles.redHeading}>Available</span>
                  </div>
                </div>
              ) : null}

              {packageDetail && packageDetail.recommended_age ? (
                <div className={styles.lpcards}>
                  <div className={styles.card__imglp}>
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
                      {packageDetail.recommended_age}
                    </span>
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          <div className={styles.topSelling_product}>
            <div className={styles.content_div}>
              <h2 className={styles.allHeadings}>Our Most Booked Packages</h2>
              <div className={styles.selling_cards}>
                <div className={styles.topCards}>
                  <h4 className={styles.topCardsh4}>
                    Smart Plus Full Body Checkup
                  </h4>
                  <div className={styles.cardContentSelling}>
                    <p className={styles.parameters}>
                      {" "}
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        version="1.2"
                        baseProfile="tiny"
                        viewBox="0 0 24 24"
                        height="1em"
                        width="1em"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M16.972 6.251c-.967-.538-2.185-.188-2.72.777l-3.713 6.682-2.125-2.125c-.781-.781-2.047-.781-2.828 0-.781.781-.781 2.047 0 2.828l4 4c.378.379.888.587 1.414.587l.277-.02c.621-.087 1.166-.46 1.471-1.009l5-9c.537-.966.189-2.183-.776-2.72z"></path>
                      </svg>
                      Total no.of Tests - 83
                    </p>
                    <span
                      className={styles.spanMrp}
                      style={{ textDecoration: "line-through" }}
                    >
                      MRP: ₹2499
                    </span>
                    <div className={styles.price}>
                      <span className={styles.spanPrice}>
                        Starts from{" "}
                        <span style={{ color: "rgb(49, 204, 176)" }}>₹999</span>
                      </span>
                    </div>
                    <button
                      className={styles.topCardsButon}
                      onClick={() => Scroll()}
                    >
                      Book Now
                    </button>
                  </div>
                </div>

                <div className={styles.topCards}>
                  <h4 className={styles.topCardsh4}>
                    Advance Full Body Checkup
                  </h4>
                  <div className={styles.cardContentSelling}>
                    <p className={styles.parameters}>
                      {" "}
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        version="1.2"
                        baseProfile="tiny"
                        viewBox="0 0 24 24"
                        height="1em"
                        width="1em"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M16.972 6.251c-.967-.538-2.185-.188-2.72.777l-3.713 6.682-2.125-2.125c-.781-.781-2.047-.781-2.828 0-.781.781-.781 2.047 0 2.828l4 4c.378.379.888.587 1.414.587l.277-.02c.621-.087 1.166-.46 1.471-1.009l5-9c.537-.966.189-2.183-.776-2.72z"></path>
                      </svg>
                      Total no.of Tests - 88
                    </p>
                    <span
                      className={styles.spanMrp}
                      style={{ textDecoration: "line-through" }}
                    >
                      MRP: ₹4299
                    </span>
                    <div className={styles.price}>
                      <span className={styles.spanPrice}>
                        Starts from{" "}
                        <span style={{ color: "rgb(49, 204, 176)" }}>
                          ₹1349
                        </span>
                      </span>
                    </div>
                    <button
                      className={styles.topCardsButon}
                      onClick={() => Scroll()}
                    >
                      Book Now
                    </button>
                  </div>
                </div>

                <div className={styles.topCards}>
                  <h4 className={styles.topCardsh4}>
                    Advance Plus Full Body Checkup
                  </h4>
                  <div className={styles.cardContentSelling}>
                    <p className={styles.parameters}>
                      {" "}
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        version="1.2"
                        baseProfile="tiny"
                        viewBox="0 0 24 24"
                        height="1em"
                        width="1em"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M16.972 6.251c-.967-.538-2.185-.188-2.72.777l-3.713 6.682-2.125-2.125c-.781-.781-2.047-.781-2.828 0-.781.781-.781 2.047 0 2.828l4 4c.378.379.888.587 1.414.587l.277-.02c.621-.087 1.166-.46 1.471-1.009l5-9c.537-.966.189-2.183-.776-2.72z"></path>
                      </svg>
                      Total no.of Tests - 92
                    </p>
                    <span
                      className={styles.spanMrp}
                      style={{ textDecoration: "line-through" }}
                    >
                      MRP: ₹5999
                    </span>
                    <div className={styles.price}>
                      <span className={styles.spanPrice}>
                        Starts from{" "}
                        <span style={{ color: "rgb(49, 204, 176)" }}>
                          ₹1999
                        </span>
                      </span>
                    </div>
                    <button
                      className={styles.topCardsButon}
                      onClick={() => Scroll()}
                    >
                      Book Now
                    </button>
                  </div>
                </div>

                <div className={styles.topCards}>
                  <h4 className={styles.topCardsh4}>
                    Liver Function Test (LFT)
                  </h4>
                  <div className={styles.cardContentSelling}>
                    <p className={styles.parameters}>
                      {" "}
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        version="1.2"
                        baseProfile="tiny"
                        viewBox="0 0 24 24"
                        height="1em"
                        width="1em"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M16.972 6.251c-.967-.538-2.185-.188-2.72.777l-3.713 6.682-2.125-2.125c-.781-.781-2.047-.781-2.828 0-.781.781-.781 2.047 0 2.828l4 4c.378.379.888.587 1.414.587l.277-.02c.621-.087 1.166-.46 1.471-1.009l5-9c.537-.966.189-2.183-.776-2.72z"></path>
                      </svg>
                      Total no.of Tests - 1
                    </p>
                    <span
                      className={styles.spanMrp}
                      style={{ textDecoration: "line-through" }}
                    >
                      MRP: ₹800
                    </span>
                    <div className={styles.price}>
                      <span className={styles.spanPrice}>
                        Starts from{" "}
                        <span style={{ color: "rgb(49, 204, 176)" }}>₹400</span>
                      </span>
                    </div>
                    <button
                      className={styles.topCardsButon}
                      onClick={() => Scroll()}
                    >
                      Book Now
                    </button>
                  </div>
                </div>

                <div className={styles.topCards}>
                  <h4 className={styles.topCardsh4}>Healthy Heart Package</h4>
                  <div className={styles.cardContentSelling}>
                    <p className={styles.parameters}>
                      {" "}
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        version="1.2"
                        baseProfile="tiny"
                        viewBox="0 0 24 24"
                        height="1em"
                        width="1em"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M16.972 6.251c-.967-.538-2.185-.188-2.72.777l-3.713 6.682-2.125-2.125c-.781-.781-2.047-.781-2.828 0-.781.781-.781 2.047 0 2.828l4 4c.378.379.888.587 1.414.587l.277-.02c.621-.087 1.166-.46 1.471-1.009l5-9c.537-.966.189-2.183-.776-2.72z"></path>
                      </svg>
                      Total no.of Tests - 56
                    </p>
                    <span
                      className={styles.spanMrp}
                      style={{ textDecoration: "line-through" }}
                    >
                      MRP: ₹2499
                    </span>
                    <div className={styles.price}>
                      <span className={styles.spanPrice}>
                        Starts from{" "}
                        <span style={{ color: "rgb(49, 204, 176)" }}>
                          ₹1099
                        </span>
                      </span>
                    </div>
                    <button
                      className={styles.topCardsButon}
                      onClick={() => Scroll()}
                    >
                      Book Now
                    </button>
                  </div>
                </div>

                <div className={styles.topCards}>
                  <h4 className={styles.topCardsh4}>
                    Kidney Function Test (KFT)
                  </h4>
                  <div className={styles.cardContentSelling}>
                    <p className={styles.parameters}>
                      {" "}
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        version="1.2"
                        baseProfile="tiny"
                        viewBox="0 0 24 24"
                        height="1em"
                        width="1em"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M16.972 6.251c-.967-.538-2.185-.188-2.72.777l-3.713 6.682-2.125-2.125c-.781-.781-2.047-.781-2.828 0-.781.781-.781 2.047 0 2.828l4 4c.378.379.888.587 1.414.587l.277-.02c.621-.087 1.166-.46 1.471-1.009l5-9c.537-.966.189-2.183-.776-2.72z"></path>
                      </svg>
                      Total no.of Tests - 10
                    </p>
                    <span
                      className={styles.spanMrp}
                      style={{ textDecoration: "line-through" }}
                    >
                      MRP: ₹1560
                    </span>
                    <div className={styles.price}>
                      <span className={styles.spanPrice}>
                        Starts from{" "}
                        <span style={{ color: "rgb(49, 204, 176)" }}>₹399</span>
                      </span>
                    </div>
                    <button
                      className={styles.topCardsButon}
                      onClick={() => Scroll()}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <WhychooseUs />
          <FooterLp footerTel="898 898 8585" time={popUpTimeout} />
          <ScrolltoTop />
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
              We have received your information. We shall call you in few
              minutes to confirm the details. For any queries please call us at{" "}
              <a href="tel:+91-898 898 8585" style={{ color: "#0000ff" }}>
                898 898 8585
              </a>{" "}
              - Team Redcliffe Labs
            </p>
          </div>
        </Modal>

        {/* <PopUpNotificationModal /> */}
      </div>
      {/* <Footer /> */}
    </div>
  );
}

export async function getServerSideProps(context) {
  const data = {
    slug: context?.params?.slug,
  };

  const lpdataResp = await store.dispatch(getLpdata(data));
  const lpdata = unwrapResult(lpdataResp);
  return {
    props: {
      packageDetail: lpdata?.results[0],
    },
  };
}

export default Lp6;
