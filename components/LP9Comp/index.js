import React, { useEffect, useState } from "react";
import Image from "next/image";
import * as styles from "./LP9Comp.module.css";
import CloseIcon from "@mui/icons-material/Close";
import { Modal, Box } from "@mui/material";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { getCityList } from "../../src/slice/citySlice";
import axios from "axios";
import {
  verifyUserNumber,
  verifyUserNumberOnBlur,
  getFormattedNumber,
} from "../../components/Lpcomponent/FormValidationFunction";
import ScrolltoTop from "../../components/Scrolltotop/ScrolltoTop";
import ValueLeafScript from "./ValueLeafScript";
import PopupModal from "../PopupNotification/PopupModal";
import { useDeviceType } from "../../customHooks";
import PrivacyCheckbox from "../PrivacyCheckbox";
import { Hash256 } from "../../common/utils";
function LP9Comp({ cmsdata, sysdata, phone, numberLabCityData}) {
  const deviceType = useDeviceType();
  const location = useRouter();
  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);
  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);
  const onOpenModal2 = () => setOpen2(true);
  const onCloseModal2 = () => setOpen2(false);
  const [popUpTimeout, setPopUpTimeout] = useState(60000);
  const [userName, setUserName] = useState("");
  const [nameError, setNameError] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [userPhoneForLead, setUserPhoneForLead] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [userCity, setUserCity] = useState("");
  const [cityError, setCityError] = useState("");
  const [displayCityList, setDisplayList] = useState(false);
  const [optin, setOptIn] = useState(false);
  const [disable, setDisable] = useState("true");
  const [open3, setOpen3] = useState(false);
  const onOpenModal3 = () => setOpen3(true);
  const onCloseModal3 = () => setOpen3(false);
  const [string, setString] = useState(false);
  const [privacyCheckbox, setPrivacyCheckbox] = useState(true);
  const packagePrice = cmsdata?.offer_price || sysdata?.package_city_prices?.offer_price || sysdata?.offer_price;
  const packageName = cmsdata?.name || sysdata?.name;
  const [leadSource, setLeadSource] = useState("");
  const dispatch = useDispatch();
  let citiesObj = useSelector((state) => state.city);
  let cities = citiesObj?.navCities;
  const [openSuccessModal, setOpenSuccessModal] = useState(false);

  useEffect(() => {
    const data = dispatch(getCityList());
  }, []);

  useEffect(() => {
    if (
      userName == "" ||
      userCity == "" ||
      userPhone == "" ||
      nameError != "" ||
      cityError != "" ||
      phoneError != "" ||
      !privacyCheckbox
    ) {
      setDisable(true);
    } else {
      setDisable(false);
    }
  }, [userName, userCity, userPhone, nameError, cityError, phoneError, privacyCheckbox]);

  const scrollTop = () => {
    window.scroll(0, 0);
  };
  const setInputcity = (val) => {
    setUserCity(val);
    setDisplayList(false);
  };

  const getLeadSource = () => {
    if (location.asPath.includes("sms11/vital-screening-package")) {
      return "value_leaf";
    } else if (location.asPath.includes("sms/vital-screening-package")) {
      return "sms_lp";
    } else if (location.asPath.includes("fb/vital-screening-package")) {
      return "facebook_lp";
    } else if (cmsdata?.lead_source) {
      return cmsdata?.lead_source;
    } else {
      return (deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web");
    }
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
        optin: optin,
        city: userCity?.trim(),
        source: getLeadSource(),
        // source: cmsdata?.lead_source || deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web",
        url: url2,
        package_name: packageName,
        price: packagePrice?.toString(),
        optin_data_process: privacyCheckbox
      },
    };

    // dispatch(generateLead(data));
    if (!phoneError && !nameError && !cityError) {
      axios.post(
        `${process.env.GENERATE_LEAD}generate-lead-by-user/`,

        data.body
      );
      window.dataLayer = window.dataLayer || [];

      await Hash256(userPhone).then((hash) =>
        window.dataLayer.push({ event: "ei_form_submit", ph256: `${hash}` })
      );
      setUserPhoneForLead(userPhone);

      setUserName("");
      setUserPhone("");
      setUserCity("");
      setOptIn(false);
      onCloseModal();
      onOpenModal2();
      setOpenSuccessModal(true);
      localStorage.setItem("userData", JSON.stringify(userData));
    }

    // Add Moengage event
    window.Moengage?.track_event("generate_lead",{
      version: "v5",
      name: userName,
      phone_no: userPhone,
      optin: optin,
      city: userCity,
      source: getLeadSource(),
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

  const handelPhoneChange = (e) => {
    const newNumber = e.target.value.replaceAll("-", "");
    if (newNumber.length <= 10) {
      verifyUserNumber(newNumber, setUserPhone, setPhoneError, "withoutPrefix");
    } else {
      e.target.value = getFormattedNumber(userPhone);
    }
  };

  const handlePhoneValidationOnBlur = () => {
    verifyUserNumberOnBlur(userPhone, setPhoneError, "withoutPrefix");
  };

  const handelUserName = (e) => {
    setUserName(e.target.value);
    const characterRegex = /^([A-Za-z]+[ ]?)+$/;
    setNameError("");
    if (!e.target.value.match(characterRegex)) {
      setNameError("invalid user name");
    }
    if (e.target.value == "") {
      setNameError("");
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

  const urlHandler = () => {
    const value = location.query;
    const urlSlug = value.slug;
    let v = "";
    for (let i in value) {
      if (value[i] !== "slug") {
      }
    }
  };

  urlHandler();

  const getSrcForLead = () => {
    let url = `https://lms.fmsmedia.in/trk/pxl?c=142&lid=${userPhoneForLead}&mobile=${userPhoneForLead}`;
    if (location.query?.utm_source)
      url += `&utm_source=${location.query?.utm_source}`;
    if (location.query?.utm_medium)
      url += `&utm_medium=${location.query?.utm_medium}`;
    if (location.query?.op1) url += `&op1=${location.query?.op1}`;
    // &utm_source={}&utm_medium=medium&op1=op1
    return url;
  };

  // const location = useRouter();
  const [mobNumber, setMobNumber] = useState("");
  const [displayNumber, setDisplayNumber] = useState(true);
  const [smscash, setSmsCash] = useState(true);
  const [displayPopup, setDisplayPopUp] = useState(true);
  const [taxBenefit, setTaxBenefit] = useState(true);
  const [notTxtBenefit, setNotTxtBenefit] = useState(false);
  const [displaynum, setDisplayNum] = useState(true);
  const [displaypop, setDisplayPop] = useState(true);
  useEffect(() => {
    if (cmsdata?.phone_number) {
      setDisplayPop(true);
    } else {
      setDisplayPop(false);
    }
  }, [cmsdata]);

  useEffect(() => {
    if (cmsdata?.phone_number) {
      setDisplayNum(true);
    } else {
      setDisplayNum(false);
    }
  }, [cmsdata]);

  useEffect(() => {
    if (typeof window !== undefined) {
      if (
        window.location.pathname ===
          "/campaign/sms11/vital-screening-package" ||
        window.location.pathname === "/campaign/sms/vital-screening-package" ||
        window.location.pathname === "/campaign/fb/vital-screening-package"
      ) {
        setTaxBenefit(true);
        setNotTxtBenefit(true);
      } else setTaxBenefit(false);
    }
  }, []);

  useEffect(() => {
    if (location?.asPath.includes("/sms11/vital-screening-package")) {
      setDisplayNumber(
        location?.asPath.includes("/sms11/vital-screening-package")
          ? false
          : true
      );
      setDisplayPopUp(false);
    } else if (location?.asPath.includes("/fb/vital-screening-package")) {
      setDisplayNumber(
        location?.asPath.includes("/fb/vital-screening-package") ? false : true
      );
      setDisplayPopUp(false);
    } else if (
      location?.asPath.includes("/cms-lp/value-leaf-vital-screening-package")
    ) {
      setDisplayNumber(
        location?.asPath.includes("/cms-lp/value-leaf-vital-screening-package")
          ? false
          : true
      );
      setDisplayPopUp(false);
    } else if (location?.asPath.includes("/sms/vital-screening-package")) {
      setDisplayNumber(
        location?.asPath.includes("/sms/vital-screening-package") ? true : false
      );
      setSmsCash(false);
    }
  }, []);

  const phoneNumberIs = () => {
    let pNumber;
    if (phone === null) {
      pNumber = "";
    } else if (phone !== "" && typeof phone === "number") {
      pNumber = phone;
    } else if (cmsdata?.phone_number) {
      pNumber = cmsdata?.phone_number;
    }
    return pNumber;
  };

  useEffect(() => {
    setMobNumber(phoneNumberIs());
  }, []);

  const getCustomBackground = (slug) => {
    if (slug.includes(`/fb/vital-screening-package`)) {
      return {
        src: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/c321007a-6797-47b2-aed4-c393e32ed22b.webp",
        src2: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/32c49622-2a44-40a6-a46d-4054d6579d37.webp",
      };
    }
    if (slug.includes(`/sms/vital-screening-package`)) {
      return {
        src: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/c321007a-6797-47b2-aed4-c393e32ed22b.webp",
        src2: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/32c49622-2a44-40a6-a46d-4054d6579d37.webp",
      };
    }
    if (slug.includes(`/sms11/vital-screening-package`)) {
      return {
        src: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/c321007a-6797-47b2-aed4-c393e32ed22b.webp",
        src2: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/32c49622-2a44-40a6-a46d-4054d6579d37.webp",
      };
    }
    return null;
  };
  const customBackground = getCustomBackground(location.asPath);

  return (
    <>
      {location.asPath.includes("cms-lp/value-leaf-vital-screening-package") ? (
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
              window._tfa = window._tfa || [];
              window._tfa.push({notify: 'event', name: 'page_view', id: 1306230});
              !function (t, f, a, x) {
                     if (!document.getElementById(x)) {
                        t.async = 1;t.src = a;t.id=x;f.parentNode.insertBefore(t, f);
                     }
              }(document.createElement('script'),
              document.getElementsByTagName('script')[0],
              '//cdn.taboola.com/libtrc/unip/1306230/tfa.js',
              'tb_tfa_script');`,
          }}
        ></script>
      ) : null}
      {location.asPath.includes("/sms11/") ? <ValueLeafScript /> : null}
      {location.asPath.includes("/value-leaf-vital-screening-package") ? (
        <ValueLeafScript />
      ) : null}
      <div className={`${styles.newLpMainCont} ${styles.newLpMainCont2}`}>
        <div className={styles.newLpImg}>
          <img
            className={styles.lpNewBg}
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/1a1d2020-eaae-48e9-abd4-7a44d702b71c.svg"
            alt="background image"
            loading="lazy"
          />
          <img
            className={styles.lpNewBgMob}
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/dc5cb5a4-a20e-4e9e-9ad3-84bf9111748e.webp"
            alt=""
            loading="lazy"
          />
          <img
            className={`${styles.lpNewLogo} ${styles.lpNewLogoCMS}`}
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/582e819f-3f54-4a26-971e-daafdb1b7fb9.webp"
            alt="logo"
          />
          {displayNumber && displaynum ? (
            <a
              className={`${styles.lpNewTelNum} ${styles.lpNewTelNumCMS}`}
              href={`tel:+91${
                // phone ? cmsdata?.phone_number : "898 898 8585"
                mobNumber
              }`}
            >
              <div className={styles.LpnewCallUsAt}>Call us at</div>
              <div className={styles.lpNewCallUsNumber}>
                {mobNumber}
                {/* {phone ? cmsdata?.phone_number : "898 898 8585"} */}
              </div>
            </a>
          ) : null}
        </div>
        <div className={styles.lpNewContainer}>
          <div className={styles.lpNewContainerRight}>
            <div className={styles.lpNewTestHead}>
              {cmsdata?.name ? cmsdata?.name : sysdata?.name}
            </div>
            <div className={styles.lpNewTestPrice}>
              <div className={styles.lpNewTestPackagePrice}>
                <span style={{ fontWeight: "500" }}>
                  ₹
                  {cmsdata?.offer_price
                    ? cmsdata?.offer_price : sysdata?.package_city_prices?.offer_price ? sysdata?.package_city_prices?.offer_price
                    : sysdata?.offer_price}
                </span>
              </div>
              <div className={styles.lpNewTestOfferPrice}>
                <span style={{ fontWeight: "500" }}>
                  <s>
                    ₹
                    {cmsdata?.package_price
                      ? cmsdata?.package_price : sysdata?.package_city_prices?.package_price ? sysdata?.package_city_prices?.package_price
                      : sysdata?.package_price}
                  </s>
                </span>
              </div>
            </div>

            <div className={styles.lpNewTestPrams}>
              <p className={styles.lpNewTestPramHead}>
                {/* {cmsdata?.parameter == 1 || sysdata?.parameter == 1} Included */}
                <span className={styles.test_included_par}>
                  {cmsdata?.parameter ? cmsdata?.parameter : sysdata?.parameter}{" "}
                  {cmsdata?.parameter == 1 || sysdata?.parameter == 1
                    ? "Test only"
                    : "Tests  Included "}
                </span>
              </p>

              <p className={styles.lpNewTestPramDesc}>
                {cmsdata?.description
                  ? cmsdata?.description
                  : sysdata?.description}
              </p>
            </div>

            <form
              id="LpForm"
              className={styles.newLpTestForm}
              onSubmit={(e) => {
                generateLeadForm(e, "top/version5");
                if (
                  location.asPath.includes(
                    `cms-lp/value-leaf-vital-screening-package`
                  )
                ) {
                  window._tfa.push({
                    notify: "event",
                    name: "leadredcliffe",
                    id: 1306230,
                  });
                }
              }}
              onClick={() => setPopUpTimeout("600000")}
            >
              <div className={styles.newLpTestFormInputCont}>
                <div className={styles.newLpTestFormInput}>
                  <Image
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/de5c916f-3432-4214-958d-455b9d2e282f.webp"
                    alt="Phone"
                    width={13}
                    height={15}
                  />
                  <input
                    required
                    type="text"
                    placeholder="Enter Your Mobile Number*"
                    onChange={handelPhoneChange}
                    onBlur={() => handlePhoneValidationOnBlur()}
                    value={userPhone}
                    style={{ border: "none" }}
                  />
                </div>
                <span className={styles.FormError}>{phoneError}</span>
                <div className={styles.newLpTestFormInput}>
                  <Image
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c0acc595-6380-464d-9254-223b37688072.webp"
                    alt="Name"
                    width={15}
                    height={15}
                  />
                  <input
                    required
                    type="text"
                    placeholder="Enter Your Name*"
                    onChange={handelUserName}
                    value={userName}
                  />
                </div>
                <span className={styles.FormError}>{nameError}</span>
                <div className={styles.newLpTestFormInput}>
                  <Image
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/ef978da8-5738-45d8-af48-16485c4b8a9d.webp"
                    alt="City"
                    width={15}
                    height={15}
                  />
                  <input
                    id="PKydt5tXuh"
                    type="text"
                    placeholder="Enter Your City*"
                    onChange={handelCityChange}
                    value={userCity?.replaceAll("_", " ")}
                  />
                  <div
                    className={
                      userCity && userCity !== ""
                        ? styles.newcityList
                        : styles.displayNone
                    }
                    id="cityList"
                  >
                    {userCity !== "" && userCity && !cityError && cities?.cities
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
                <span className={styles.FormError}>{cityError}</span>
                <PrivacyCheckbox 
                    privacyCheckbox={privacyCheckbox} 
                    setPrivacyCheckbox={setPrivacyCheckbox} 
                    textCss={{ fontSize: "14px", fontWeight: "400" }}
                    divCss={{ marginBottom: "20px" }}
                    inputCss={{ filter: "brightness(1.5)" }}
                  />
                <button
                  id="submit_btn_lp9"
                  type="submit"
                  disabled={disable}
                  className={disable ? styles.disabled_btn : styles.submt_btn}
                  // onClick={onOpenModal}
                >
                  Get A Call Now
                </button>
              </div>
            </form>
          </div>

          <div
            className={`${styles.lpNewContainerLeft} ${styles.lpNewContainerLeftCMS}`}
          >
            {customBackground ? (
              <img src={customBackground.src} alt="profileimg" loading="lazy" />
            ) : (
              <img
                src={
                  cmsdata?.desktop_banner?.data?.attributes?.url
                    ? cmsdata?.desktop_banner?.data?.attributes?.url
                    : // "https://staticcdn.redcliffelabs.com/media/gallary-file/None/40c468f3-0dba-47f4-ac45-345d71677039.png"
                      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/c321007a-6797-47b2-aed4-c393e32ed22b.webp"
                }
                alt=""
                loading="lazy"
                // width={505}
                // height={500}
              />
            )}

            {!taxBenefit ? (
              <>
                {/* <div
                  className={`${styles.instantCashbackDiv} ${styles.instantCashbackDivCMS}`}
                >
                  <div className={styles.instantCashbackTxt}>
                    <img
                      src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/f975a755-cafc-417d-afd0-3a2e654d4272.svg"
                      alt=""
                      loading="lazy"
                      // width={30}
                      // height={40}
                    />
                    Instant Cashback*
                  </div>
                  <div className={styles.instantCashback300}>Rs. 3000/-</div>
                </div> */}
              </>
            ) : (
              <>
                {notTxtBenefit ? (
                  <>
                    <div className={styles.camp_tax}>
                      <div className={styles.camp_tax2}>
                        <div className={styles.taxPol}>
                          <img
                            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c4b98f38-d23c-4454-b5ee-9d774a716160.png"
                            alt="100% Tax Benifit"
                            style={{ width: "3rem ", marginRight: "1rem" }}
                          />
                          <div>
                            100<span style={{ fontSize: "2rem" }}>%</span>
                          </div>
                          &nbsp; Tax Benefit
                        </div>
                      </div>
                    </div>
                  </>
                ) : null}
              </>
            )}
          </div>
        </div>

        {/* >>>>>>Display in Mobile View Only */}
        <div className={styles.lpNewContainerMob}>
          <div className={styles.lpNewMobLeft}>
            <div className={styles.newLpPackageHeadMob}>
              <div className={styles.lpNewTestHeadMob}>
                {cmsdata?.name ? cmsdata?.name : sysdata?.name}
              </div>

              <div className={styles.lpNewTestPriceMob}>
                <div className={styles.lpNewTestPackagePriceMob}>
                  <span style={{ fontWeight: "500" }}>
                    ₹
                    {cmsdata?.offer_price
                      ? cmsdata?.offer_price
                      : sysdata?.offer_price}
                  </span>
                </div>
                <div className={styles.lpNewTestOfferPriceMob}>
                  <span style={{ fontWeight: "500" }}>
                    <s>
                      ₹
                      {cmsdata?.package_price
                        ? cmsdata?.package_price
                        : sysdata?.package_price}
                    </s>
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.lpNewMobRight}>
            {customBackground ? (
              <img
                src={customBackground.src2}
                alt="Mobile banner"
                loading="lazy"
              />
            ) : (
              <img
                src={
                  cmsdata?.mobile_banner?.data?.attributes?.url
                    ? cmsdata?.mobile_banner?.data?.attributes?.url
                    : // "https://staticcdn.redcliffelabs.com/media/gallary-file/None/61870ae9-bd7f-4eb5-8cd7-20b89ff056ba.png"
                      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/32c49622-2a44-40a6-a46d-4054d6579d37.webp"
                }
                alt="Mobile banner"
                loading="lazy"
              />
            )}
          </div>
        </div>
        {!taxBenefit ? (
          <>
            {/* <div className={styles.lpnewCashbackMob}>
              <div className={styles.lpNewCahbackTxtMob}>
                <img
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/f975a755-cafc-417d-afd0-3a2e654d4272.svg"
                  alt=""
                  loading="lazy"
                />
                Instant Cashback*
              </div>
              <div style={{ fontWeight: "900" }} className={styles.lpNew300Mob}>
                Rs.300/-
              </div>
            </div> */}
          </>
        ) : (
          <>
            {notTxtBenefit ? (
              <>
                <div className={styles.taxPol2}>
                  <img
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c4b98f38-d23c-4454-b5ee-9d774a716160.png"
                    alt="100% Tax Benifit"
                    style={{ width: "3rem ", marginRight: "1rem" }}
                  />
                  <div>
                    100<span style={{ fontSize: "2rem" }}>%</span>
                  </div>
                  &nbsp; Tax Benefit
                </div>
              </>
            ) : null}
          </>
        )}

        <div className={styles.lpNewTestPramsMob}>
          <p className={styles.lpNewTestPramHead}>
            {/* {cmsdata?.parameter == 1 || sysdata?.parameter == 1} Included */}

            <span className={styles.test_included_par}>
              {cmsdata?.parameter ? cmsdata?.parameter : sysdata?.parameter}{" "}
              {cmsdata?.parameter == 1 || sysdata?.parameter == 1
                ? "Test only"
                : "Tests  Included "}
            </span>
          </p>
          <p className={styles.lpNewTestPramDesc}>
            {cmsdata?.description ? cmsdata?.description : sysdata?.description}
          </p>
        </div>
        <div className={styles.newLpGreenCardCont}>
          <div className={styles.newLpGreenCard}>
            <img
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/19d6a90c-118d-4df3-ad3d-9d08d4266987.webp"
              alt=""
              loading="lazy"
              width={50}
              height={50}
            />
            <div className={styles.newLpGreenCardTxt}>
              <div className={styles.greenCardMainTxt}>
                {cmsdata?.free_collection == true ? "FREE" : null} Home Sample
                Collection
              </div>
              <div className={styles.greenCardSubTxt}>
                from your office or home
              </div>
            </div>
          </div>
          <div className={styles.newLpGreenCard}>
            <img
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/e8abb996-ca6a-4e7f-870c-fe600a25e428.webp"
              alt=""
              loading="lazy"
            />
            <div className={styles.newLpGreenCardTxt}>
              <div className={styles.greenCardMainTxt}>
                Free Report Consultation
              </div>
              <div className={styles.greenCardSubTxt}>get expert feedback</div>
            </div>
          </div>
          <div className={styles.newLpGreenCard}>
            <img
              className={styles.lpNewActualReport}
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/9beb42a2-1752-482a-8a8a-17959630e7d2.webp"
              alt=""
              loading="lazy"
              //   width={50}
              //   height={52}
            />
            <div className={styles.newLpGreenCardTxt}>
              <div className={styles.greenCardMainTxt}>
                Get 100% Accurate Reports*
              </div>
              <div className={styles.greenCardSubTxt}>
                from our high-tech labs
              </div>
            </div>
          </div>
          <div className={styles.newLpGreenCard}>
            <img
              className={styles.newLpBloodTest}
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/24cae7ff-fccc-4a17-a863-406c30f29101.webp"
              alt=""
              loading="lazy"
            />
            <div className={styles.newLpGreenCardTxt}>
              <div
                style={{ paddingRight: "20px" }}
                className={styles.greenCardMainTxt}
              >
               {`${numberLabCityData} Routine Tests`}
              </div>
              <div className={styles.greenCardSubTxt}>
                available in our labs
              </div>
            </div>
          </div>
        </div>

        <div className={styles.lpNewMobFooter}>
          <div onClick={onOpenModal} className={styles.lpNewMobFooterInput}>
            <img
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/e04adca6-379b-49e3-a3b0-9d5e8dcc0a95.png"
              alt=""
              loading="lazy"
            />
            <input
              type="text"
              readOnly
              placeholder="Enter Your Mobile Number*"
            />
          </div>
          <button onClick={onOpenModal}>Get A Call Now</button>
        </div>
        <Modal
          open={open}
          onClose={onCloseModal}
          classNames={{
            overlay: "LpNewModalOverlay",
            modal: `${styles.LpNewModal}`,
          }}
          focusTrapped={false}
        >
          <form
            id="bottom"
            onSubmit={(e) => {
              generateLeadForm(e, "bottom/version5");
              if (
                location.asPath.includes(
                  `cms-lp/value-leaf-vital-screening-package`
                )
              ) {
                window._tfa.push({
                  notify: "event",
                  name: "leadredcliffe",
                  id: 1306230,
                });
              }
            }}
            onClick={() => setPopUpTimeout("600000")}
            className={styles.lpModalFormCont}
          >
            <div
              className={`${styles.newLpTestFormInput} ${styles.newLpTestFormInputModal}`}
            >
              <Image
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/de5c916f-3432-4214-958d-455b9d2e282f.webp"
                alt="Phone"
                width={15}
                height={25}
              />
              <input
                required
                type="text"
                placeholder="Enter Your Mobile Number*"
                onChange={handelPhoneChange}
                onBlur={() => handlePhoneValidationOnBlur()}
                value={userPhone}
                style={{ border: "none" }}
              />
            </div>
            <span className={styles.FormError}>{phoneError}</span>

            <div
              className={`${styles.newLpTestFormInput} ${styles.newLpTestFormInputModal}`}
            >
              <Image
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c0acc595-6380-464d-9254-223b37688072.webp"
                alt="Name"
                width={15}
                height={18}
              />
              <input
                required
                type="text"
                placeholder="Enter Your Name*"
                onChange={handelUserName}
                value={userName}
              />
            </div>
            <span className={styles.FormError}>{nameError}</span>

            <div
              className={`${styles.newLpTestFormInput} ${styles.newLpTestFormInputModal}`}
            >
              <Image
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/ef978da8-5738-45d8-af48-16485c4b8a9d.webp"
                alt="City"
                width={15}
                height={15}
              />
              <input
                id="PKydt5tXuh"
                type="text"
                placeholder="Enter Your City*"
                onChange={handelCityChange}
                value={userCity?.replaceAll("_", " ")}
              />
              <div
                className={
                  userCity && userCity !== ""
                    ? styles.newcityList
                    : styles.displayNone
                }
                id="cityList"
              >
                {userCity !== "" && userCity && !cityError && cities?.cities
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
            <span className={styles.FormError}>{cityError}</span>
            <PrivacyCheckbox 
                privacyCheckbox={privacyCheckbox} 
                setPrivacyCheckbox={setPrivacyCheckbox} 
                textCss={{ fontSize: "14px", fontWeight: "400" }}
                divCss={{ marginBottom: "20px" }}
                inputCss={{ filter: "brightness(1.5)" }}
              />
            <button
              id="submit_btn_lp9_mob"
              type="submit"
              disabled={disable}
              className={disable ? styles.disabled_btn : styles.submt_btn}
            >
              Get A Call Now
            </button>
          </form>
        </Modal>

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
                {!cmsdata?.success_message && mobNumber && (
                  <a
                    href={`tel:+91${
                      // phone ? cmsdata?.phone_number : "898 898 8585"
                      mobNumber
                    }`}
                    style={{ color: "#0000ff" }}
                  >
                    {/* {phone ? cmsdata?.phone_number : "898 898 8585"} */}
                    {mobNumber}
                  </a>
                )}{" "}
                {!cmsdata?.success_message && "- Team Redcliffe Labs"}
              </p>
              <CloseIcon
                onClick={() => setOpenSuccessModal(false)}
                className={styles.closeIcon}
              />
            </div>

            {location.asPath.includes(
              `/fms-campaign-vital-screening-package-2`
            ) && (
              <iframe
                src={getSrcForLead()}
                scrolling="no"
                frameBorder="0"
                width="1"
                height="1"
              ></iframe>
            )}
            {location.asPath.includes(
              `sms_big_trunk-vital-screening-package`
            ) && (
              <img
                src="https://bigtrunk.o18.click/p?o=19118589&m=3476&t=i"
                width="0px"
                height="0px"
              />
            )}
            {location.asPath.includes(
              `sms_geo_ads_media-vital-screening-package`
            ) && (
              <img
                src={`https://geoads74.gotrackier.com/pixel?adid=63341c845c34192748277d52&sub1=${new Date().getTime()}`}
              />
            )}
            {location.asPath.includes(`sms_dn_vital-screening-package`) && (
              <iframe
                src={`https://dnectar.gotrackier.com/pixel?adid=634133f090805014d814167c&txn_id=${userPhoneForLead}`}
                scrolling="no"
                frameBorder="0"
                width="1"
                height="1"
              ></iframe>
            )}
            {location.asPath.includes(`sms_whi_vital-screening-package`) && (
              <iframe
                src="https://tracking.salesleaf.com/aff_l?offer_id=2947&adv_sub=SUB_ID"
                scrolling="no"
                frameBorder="0"
                width="1"
                height="1"
              ></iframe>
            )}
            {location.asPath.includes(`sms11/vital-screening-package`) ||
              (`/cms-lp/value-leaf-vital-screening-package` && (
                <iframe
                  src={`https://tracking.salesleaf.com/aff_goal?a=l&goal_name=leadsubmission&adv_id=167&offer_id=2782&adv_sub=${0}`}
                  scrolling="no"
                  frameBorder="0"
                  width="1"
                  height="1"
                ></iframe>
              ))}
            {location.asPath.includes(`sms11/vital-screening-package`) ||
              (`/cms-lp/value-leaf-vital-screening-package` && (
                <noscript>
                  <img
                    height="1"
                    width="1"
                    style="display: none"
                    src="https://www.facebook.com/tr?id=700782634572388&ev=Lead&noscript=1"
                  />
                </noscript>
              ))}
            {location.asPath.includes(
              `cms-lp/value-leaf-vital-screening-package`
            ) && (
              <iframe
                src={`https://utils.follow.whistle.mobi/pixel.php?linkid=${
                  location.query.click_id
                }&transaction_id=${new Date().getTime()}&revenue={revenue}`}
                scrolling="no"
                frameBorder="0"
                width="1"
                height="1"
              ></iframe>
            )}
            {location.asPath.includes(
              `cms-lp/sms_deman-vital-screening-package`
            ) && (
              <img
                width="1"
                height="1"
                border="0"
                // style="display:none;"
                src="https://demandesk.adzflyer.com/Postback/track_conversion/636"
              ></img>
            )}
          </Box>
        </Modal>

        {/*<<<<<<<<<Display in Mobile View Only */}
        <div className={styles.newLpPopTests}>
          <div className={styles.newLpPopTestHead}>Popular Tests In India</div>
          <div className={styles.lpNewpopTestData}>
            Smart Full Body Checkup | Healthy Heart Package | Liver Function
            Test (LFT) | Vitamin D Test | Fatigue Syndrome Test | PCOS Basic
            Screening | Vitamin B12 Test | CRP Test (C Reactive Protein Test) |
            STD Testing | Triple Marker Test | Blood Sugar Test | Arthritis
            Profile Test | Kidney Function Test (KFT) | Thyroid Profile Test |
            Total CBC Test | Prolactin Test (PRL) | Fitness Check Package |
            Follicle Stimulating Hormone (FSH) Test | Cholesterol Test |
            Diabetes Screening | Creatinine Test | ESR Test
          </div>
        </div>
        <div className={styles.lpNewReadAboutUs}>
          <div className={styles.newLpPopTestHead}>Read About Us on</div>
          <div className={styles.redAboutUsLinks}>
            <a
              // href="https://timesofindia.indiatimes.com/business/india-business/gland-pharma-q2-net-up-38/articleshow/87213616.cms"
              target="_blank"
            >
              <img
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/8a91f485-4a1d-4b44-a1bc-cd8df5a77105.webp"
                alt=""
                loading="lazy"
                // width={200}
                // height={60}
              />
            </a>
            <a
              // href="https://economictimes.indiatimes.com/industry/healthcare/biotech/healthcare/redcliffe-labs-plans-to-hire-over-1000-persons-in-next-six-months/articleshow/88127206.cms"
              target="_blank"
            >
              <img
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/a372a978-0b84-456a-a04e-8cb4a35693d2.webp"
                alt=""
                loading="lazy"
                // width={185}
                // height={25}
              />
            </a>
            <a
              // href="https://www.vccircle.com/  chiratae-backed-healthtech-startup-redcliffe-lifetech-eyes-up-to-60-mn-in-fresh-funding"
              target="_blank"
            >
              <img
                className={styles.lpNewBwImg2}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/2b1425f9-aec5-4629-8f70-caff69b9c8c4.webp"
                alt="NABL"
                loading="lazy"
                // width={100}
                // height={23}
              />
            </a>
            <a
              // href="https://www.financialexpress.com/lifestyle/health/   diagnostics-sector-has-witnessed-changes-due-to-covid-19-towards-home-based-diagnostics-dheeraj-jain/2305782/"
              target="_blank"
            >
              <img
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/8dd01dfb-52fd-47a8-b09e-a260321de1e8.webp"
                alt="NABL"
                loading="lazy"
                // width={180}
                // height={22}
              />
            </a>
            <a
              // href="https://www.businesswire.com/news/home/20211230005124/en/India-Oncology-NGS-Market-Size-Share-Trends-Analysis-2021-2028-A-70.60-Million-Market-by-2028---ResearchAndMarkets.com"
              target="_blank"
            >
              <img
                className={styles.lpNewBwImg}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/5b5cceed-8572-4468-ae9f-77370b2ad9e6.webp"
                alt=""
                loading="lazy"
                // width={200}
                // height={180}
              />
            </a>
          </div>
        </div>
        <div className={styles.newLpPopTests}>
          <div className={styles.newLpPopTestHead}>Terms and Conditions</div>
          <div
            className={`${styles.lpNewpopTestData} ${styles.lpNewpopTNCData}`}
          >
            <ul>
              <li>
                You consent Redcliffe Labs to get in touch with you by
                submitting the form at your suitable schedule.
              </li>
              <li>
                Our medical team and consultant will be there to offer guidance
                to make you understand the entire testing procedure cycle. They
                will ensure simplifying the complete process to avert any
                probability of disease.
              </li>
              <li>
                Our health experts will also check your organs and history for
                the purpose of pre-diagnosing and for recommending the essential
                tests. If you have a prescription with you, then you can also
                share that with our medical team.
              </li>
              <li>
                After the confirmation of your scheduled appointment, our expert
                phlebotomist will come and visit your address at the given time
                to collect the blood sample. He/she will also ensure taking
                other samples if required according to your prescription.
              </li>
              <li>
                After the sample is collected then it will be transferred to the
                certified lab to maintain the integrity and quality of the test.
              </li>
              <li>
                After the results are out, our health experts or medical team
                will cross-check the details and will only send you after the
                evaluation. The reports will be sent to you on your mobile or
                email address. Further, you can get in touch with the doctors
                for counseling and they evaluate if everything is fine.
              </li>
              <li>
                We also provide 24*7 customer support that all your queries and
                problems are solved.
              </li>
            </ul>
          </div>
        </div>
        <div className={styles.lpNewEndingTxt}>
          Dear customer, we are very happy to know your registration with
          Redcliffe Labs. You consent to the notifications such as health
          checkup reminders, marketing discounts, etc. we may send you over the
          phone by entering your number on the website. You also allow for
          receiving calls from us.
        </div>

        {/* Notification popup */}
        <div className={styles.footercontainer}>
          {!displayPopup ? null : (
            <PopupModal
              footerTel={
                // {phone ? cmsdata?.phone_number : "898 898 8585"}
                mobNumber
              }
              time={popUpTimeout}
              hide={displaypop}
              free1={cmsdata?.free_collection == true ? "Free" : null}
            />
          )}
        </div>
        <ScrolltoTop />
      </div>
      {/* <img src={cmsdata?.pixel_tag} /> */}
      <div
        className={styles.pixeltag}
        dangerouslySetInnerHTML={{
          __html: `${cmsdata?.body_pixel_tag}`,
        }}
      ></div>
    </>
  );
}
export default LP9Comp;
