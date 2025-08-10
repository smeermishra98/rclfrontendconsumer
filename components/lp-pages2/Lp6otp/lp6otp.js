import React, { useState, useEffect, useRef } from "react";
import Image from "next/legacy/image";
import { AiOutlineCloseCircle } from "react-icons/ai";
import {
  phoneNumberValidator,
} from "../../formValidateFunctions/index";
import { PrefixApi } from "../../../src/slice/PrefixApi";
import * as styles from "./lp6otp.module.css";
import axios from "axios";
import {
  getOtp,
  setVerifyOtpSliderstate,
  selectVerifySlider,
  selectUserProfile,
  setloginSliderstate,
} from "../../../src/slice/LoginPageSlice";
import Checkbox from "@mui/material/Checkbox";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { useCart } from "../../../src/providers/cart";
import ScrolltoTop from "../../Scrolltotop/ScrolltoTop";
import Link from "next/link";
import Accordian from "../../lp-pages/Accordian/Accordian";
import PopupModal from "../../PopupNotification/PopupModal";
import { useDeviceType } from "../../../customHooks";
import { Hash256 } from "../../../common/utils";
function Banner({ data, data2 }) {
  const deviceType = useDeviceType();
  const {addPackageToCart} = useCart();
  const [width, setWidth] = useState();
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  const [cities, setCities] = useState();
  const [filteredCities, setFilteredCities] = useState([]);
  const [numberError, setNumberError] = useState();
  const [nameError, setNameError] = useState();
  const [leadSource, setLeadSource] = useState();
  const [showBtn, setShowBtn] = useState();
  const [tnc, setTnc] = useState(true);
  const [show, setShow] = useState(false);
  const [succesmodal, setSuccessmodal] = useState(false);
  const [popUpTimeout, setPopUpTimeout] = useState(60000);
  const inputRef = useRef();
  const dispatch = useDispatch();
  const router = useRouter();
  const inputEl = useRef(null);
  const verifySlider = useSelector(selectVerifySlider);
  const packagePrice = data?.offer_price || data2[0]?.package_city_prices?.offer_price || data2[0]?.offer_price;
  const packageName = data?.name || data2[0]?.name;

  const userData = useSelector(
    (state) => state.loginPageSlice.userDetails?.user
  );
  const [loginInitiated, setLoginInitiated] = useState(false);
  const userProfile = useSelector(selectUserProfile);
  const loginSlider = useSelector(setloginSliderstate)

  useEffect(() => {
    if (userData) {
      setShow(true);
    }
  }, [userData]);

  // intersection observer function for bottom call back button in mobile
  function isInViewport(element) {

    if (element) {
      const rect = element.getBoundingClientRect();
      return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <=
          (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <=
          (window.innerWidth || document.documentElement.clientWidth)
      );
    } else return;
  }

  useEffect(() => {
    if (typeof window !== undefined) {
      window.addEventListener("scroll", () => {
        if (window.scrollY > 900) {
          setShowBtn(true);
        } else {
          setShowBtn(false);
        }
      });
      setWidth(window.innerWidth);
      setLeadSource(data.lead_source ? data.lead_source : (deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web"));
      //   setSuccessmodal(true)
      //   window.showSuccessModal = false;
      let user = {};

      if (JSON.parse(localStorage.getItem("userDetails"))) {
        user = user = JSON.parse(localStorage.getItem("userDetails"));
      }
      setName(user?.name);
      setNumber(user?.number);
      setCity(user?.city);
      if (user.name) {
        nameValidation(user.name);
      }
      if (phoneNumberValidator(user?.number)) {
        setNumberError(true);
      }
    }
  }, [deviceType]);

  useEffect(() => {
    if (loginInitiated) {
      setSuccessmodal(true);
    }
  }, [userProfile]);

  useEffect(() =>{
  dispatch(setloginSliderstate(false))
  },[loginSlider])

  const scrollHandler = () => {
    window.scroll({
      top: 0,
      behavior: "smooth",
    });

    // setTimeout(() => {
    //   inputRef.current.focus();
    // }, 1000);
  };

  const onButtonClick = () => {
    inputEl.current.focus();
  };

  const nameValidation = (name) => {
    const characterRegex = /^([A-Za-z]+[ ]?)+$/;

    if (!name?.match(characterRegex)) {
      setNameError(false);
      // setError("Enter a valid name");
    } else {
      // setError("");
      setNameError(true);
    }
  };

  const displayCity = () => {
    axios.get(`${PrefixApi}core/displaycities/?is_display_web=true`).then((res) => {
      setCities(res.data.cities);
    });
  };

  const capitalize = (s) => {
    if (typeof s !== "string") return "";
    return s.charAt(0).toUpperCase() + s.slice(1);
  };

  const cityHandler = (e) => {
    setCity(e);

    if (e.length > 0) {
      setFilteredCities(cities?.filter((city) => city.includes(capitalize(e))));
    } else {
      setFilteredCities([]);
    }
  };

  const citySelection = (city) => {
    setCity(city);
    setFilteredCities([]);
    setError("");
  };

  const phoneErrorHandler = (value) => {
    if (value) {
      // setError("");
      setNumberError(true);
    } else {
      // setError("Enter valid phone number");
      setNumberError(false);
    }
    return value;
  };

  const generateLead = async () => {
    const lp_url=`${process.env.BASE_URL}${router?.asPath}`;
    const [path, query_param] = lp_url.split("?");
    let url2="";
    if(query_param){
       url2 = path  + "/top/version5" + "?" + query_param;
    }else{
       url2 = path  + "/top/version5";
    }
    const data = {
      body: {
        name: name?.trim(),
        phone_no: number,
        city: city?.trim(),
        optin: false,
        source: leadSource,
        url: url2,
        delay: true,
        package_name: packageName,
        price: packagePrice?.toString(),
        optin_data_process: tnc
      },
    };

    axios
      .post(
        `${process.env.GENERATE_LEAD}generate-lead-by-user/`,

        data.body
      )
      .then((res) => console.log(res))
      .catch((err) => console.log(err));

      window.dataLayer = window.dataLayer || [];

      await Hash256(number).then((hash) =>
        window.dataLayer.push({ event: "ei_form_submit", ph256: `${hash}` })
      );

      //Add Moengage event
      window.Moengage?.track_event("generate_lead",{
       version: "v5",
        name: name,
        phone_no: number,
        city: city,
        optin: false,
        source: leadSource,
        url: url2,
        delay: true,
        package_name: packageName,
        price: packagePrice?.toString(),
      })
  };

  const submitHandler = () => {
    if (nameError && numberError && city?.trim()?.length > 1) {
      let user = { name, number, city };

      localStorage.setItem("userDetails", JSON.stringify(user));

      window.userPhoneNumber = number;
      const body = {
        phoneNumber: number,
      };

      // dispatch(generateLead(data));
      generateLead();
      setLoginInitiated(true);
      dispatch(getOtp(body));
      dispatch(setVerifyOtpSliderstate(true));
    } else if (!nameError) {
      // setError("Please enter a valid name*");
      setError("");
      setNameError(false);
    } else if (!numberError) {
      // setError("Please enter a valid phone number*");
      setError("");
      setNumberError(false);
    } else if (city?.trim()?.length < 1) {
      setError("Please select a city*");
    } else if (city === undefined) {
      setError("Please select a city*");
    }
  };

  // close success modal after 3 seconds
  useEffect(() => {
    if (succesmodal && show) {
      setTimeout(() => {
        closeHandler();
        setSuccessmodal(false);
      }, 3000);
    }
  }, [succesmodal, show])

  const closeHandler = () => {
    setShow(!show);

    // let id = JSON.parse(localStorage.getItem("packageId"));
    // const data = {
    //   token: userData.token,
    //   body: {
    //     package: id,
    //   },
    // };

    if(router.asPath.includes('times-prime')){
      document.cookie='times-prime=true;max-age=86400;path=/'
    }
    addPackageToCart(data2[0])
    // dispatch(SingleAddtocart(data));

    router.push("/checkout");
  };

  const discountHandler = (price1, price2) => {
    let disc = ((parseInt(price1) - parseInt(price2)) / parseInt(price1)) * 100;

    return Math.floor(disc);
  };

  const [displaypop, setDisplayPop] = useState(true);
  useEffect(() => {
    if (data?.phone_number) {
      setDisplayPop(true);
    } else {
      setDisplayPop(false);
    }
  }, [data]);

  return (
    <>
      <div className={styles.banner__container}>
        <div
          className={styles.banner__left__panel}
          style={{
            backgroundColor: `${data?.background_color}`,
          }}
        >
          {width > 720 ? (
            <div className={styles.banner__image__parent}>
              <img
                src={
                  data?.desktop_banner?.data?.attributes?.url
                    ? data?.desktop_banner?.data?.attributes?.url
                    : "https://staticcdn.redcliffelabs.com/media/gallary-file/None/fbcb5c4f-9c28-4455-909a-614ab4d88aba.webp"
                }
                height="100%"
                width="100%"
                alt=""
              />
            </div>
          ) : (
            <div className={styles.banner__image__parent}>
              <img
                src={
                  data?.mobile_banner?.data?.attributes?.url
                    ? data?.mobile_banner?.data?.attributes?.url
                    : "https://staticcdn.redcliffelabs.com/media/gallary-file/None/fbcb5c4f-9c28-4455-909a-614ab4d88aba.webp"
                }
                height="100%"
                width="100%"
                alt=""
              />
            </div>
          )}

          {/* <div className={styles.banner__test__count}>
            <p>
              This test was booked <strong>2,369</strong> times today!
            </p>
          </div> */}
        </div>

        {/* <Accordian data={data2[0]} /> */}

        <div
          className={styles.banner__right__panel}
          onClick={() => setPopUpTimeout("600000")}
        >
          <img
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/69780ca3-4abe-4f88-a130-7a1f182ec0bd.webp"
            alt="logo"
            className={styles.whitebanner}
          />
          <div className={styles.banner__test_background}>
            <div className={styles.banner__test__details}>
              <h1>{data?.name ? data.name : data2[0]?.name}</h1>
            </div>

            <div className={styles.priceTag__parent}>
              <div className={`${styles.priceTag} ${styles.priceTag_CMSLP6}`}>
                <span>
                  ₹
                  <span style={{ textDecoration: "line-through" }}>
                    {data?.package_price
                      ? data?.package_price : data2[0]?.package_city_prices?.package_price ? data2[0]?.package_city_prices?.package_price
                      : data2[0]?.package_price}
                  </span>
                </span>
                <span>
                  @&nbsp;₹
                  {data?.offer_price
                    ? data?.offer_price : data2[0]?.package_city_prices?.offer_price ? data2[0]?.package_city_prices?.offer_price
                    : data2[0]?.offer_price}
                </span>
              </div>

              <div className={styles.price__discount}>
                <p>
                  Get
                  <br />
                  <span>
                    {discountHandler(
                      data?.package_price
                        ? data?.package_price : data2[0]?.package_city_prices?.package_price ? data2[0]?.package_city_prices?.package_price
                        : data2[0]?.package_price,

                      data?.offer_price
                        ? data?.offer_price : data2[0]?.package_city_prices?.offer_price ? data2[0]?.package_city_prices?.offer_price
                        : data2[0]?.offer_price
                    )}
                    % OFF
                  </span>
                </p>
              </div>
            </div>

            {/* <p>
              {data?.description ? data.description : data2[0]?.description}
            </p>
          </div> */}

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
                <div className={styles.nabl_text}> NABL Recognized </div>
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
                  {data?.free_collection == true
                    ? "FREE"
                    : data?.home_collection == false
                    ? " "
                    : null}{" "}
                  Home Sample Collection{" "}
                </div>
              </span>
            </div>
          </div>
          {/* <div className={styles.NewlpParameters}>
            <h5>
              Test Parameters{" "}
              <span className={styles.test_included_par}>
                ({data?.parameter ? data?.parameter : data2[0]?.parameter}{" "}
                {data?.parameter == 1 || data?.parameter == 1
                  ? "test only"
                  : "tests  included "}
                )
              </span>
            </h5>
            <p>
              {data?.description ? data.description : data2[0]?.description}
            </p>
          </div> */}

          <div className={styles.accordion__wrapper}>
            <Accordian
              parameter={data?.parameter ? data.parameter : data2[0]?.parameter}
              description={
                data?.description ? data.description : data2[0]?.description
              }
            />
          </div>

          {/* </div> */}
          {/* </div> */}

          <div
            onClick={() => displayCity()}
            className={styles.banner__booking__form}
          >
            <div className={styles.booking__form__mono__input}>
              <div className={styles.booking__form__mono__input__icon}>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/fba4ba11-d096-49e5-a1c1-5069afd2e4e3.svg"
                  height={20}
                  width={20}
                />
              </div>
              <input
                ref={inputEl}
                // ref={inputRef}
                type="text"
                placeholder="Enter Your Name*"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={() => nameValidation(name)}
              />
            </div>

            <p
              className={styles.error__msg}
              style={{
                opacity: nameError === false ? 1 : 0,
              }}
            >
              Invalid name *
            </p>

            <div className={styles.booking__form__mono__input}>
              <div className={styles.booking__form__mono__input__icon}>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/56a5d835-f0e7-4a1a-9f2e-6aeae0edd5cc.svg"
                  height={30}
                  width={19}
                />
              </div>
              <input
                type="number"
                placeholder="Enter Your Mobile Number*"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                onBlur={(e) =>
                  phoneErrorHandler(phoneNumberValidator(e.target.value))
                }
              />
            </div>

            <p
              className={styles.error__msg}
              style={{
                opacity: numberError === false ? 1 : 0,
              }}
            >
              Invalid number *
            </p>

            <div className={styles.city__input__wrapper}>
              <div className={styles.booking__form__mono__input}>
                <div className={styles.booking__form__mono__input__icon}>
                  <Image
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/0022190d-49dc-4308-a4f2-9e1dacf978b5.png"
                    height={33}
                    width={23}
                  />
                  {/* <IoLocationOutline size={23} /> */}
                </div>
                <input
                  type="text"
                  placeholder="Enter City*"
                  value={city?.replaceAll("_"," ")}
                  onChange={(e) => cityHandler(e.target.value)}
                />

                <div className={styles.filtered__cities__wrapper}>
                  {filteredCities &&
                    filteredCities?.slice(0, 3)?.map((city, index) => (
                      <p onClick={() => citySelection(city)} key={index}>
                        {city}
                      </p>
                    ))}

                  {/* {getFilteredCities(city, cities).length !== 0 &&
                    city?.length !== 0 &&
                    getFilteredCities(city, cities)?.map((city, index) => (
                      <p onClick={() => citySelection(city)} key={index}>
                        {city}
                      </p>
                    ))} */}
                </div>
              </div>
            </div>

            <p
              style={{
                opacity: error ? 1 : 0,
              }}
              className={styles.error__msg}
            >
              Please select a city *
            </p>

            <div className={styles.banner__tnc__wrapper}>
              <Checkbox
                sx={{
                  "& .MuiSvgIcon-root": { fontSize: 22, color: "#31ccb0" },
                }}
                checked={tnc}
                onChange={() => setTnc(!tnc)}
              />

              <p>
                By continuing, you agree to our
                <strong>
                  <Link target="_blank" href="/terms-of-use" className={styles.tnc_link}>
                    TnC
                  </Link>
                </strong>
                and
                <strong>
                  <Link target="_blank" href="/privacy-policy" className={styles.tnc_link}>
                    Privacy Policies
                  </Link>
                </strong>
              </p>
            </div>

            {/* <div
              className={styles.error__msg}
              style={{
                opacity: error ? "1" : "0",
              }}
            >
              {error}
            </div> */}

            <button
              id="submit_btn_otp2"
              disabled={!tnc}
              className={styles.booking__form__submit__btn}
              onClick={() => submitHandler()}
            >
              {/* Get A Call Back */}
              Proceed
            </button>
          </div>

          <div className={styles.banner__card__wrapper}>
            <div className={styles.mono__card}>
              <div className={styles.card__image}>
                <Image
                  layout="intrinsic"
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/727afdd0-a5ee-4528-9a13-7c19da0f3410.svg"
                  width={81}
                  height={65}
                />
              </div>
              <p>Sample Collection On Time</p>
            </div>
            <div className={styles.mono__card}>
              <div className={styles.card__image}>
                <Image
                  layout="intrinsic"
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/0b315244-f2fc-4e76-91a0-78fa84b9320c.svg"
                  width={52}
                  height={45}
                />
              </div>
              <p>Complimentary Report Consultation</p>
            </div>
            <div className={styles.mono__card}>
              <div className={styles.card__image}>
                <Image
                  layout="intrinsic"
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/3e97d482-fff7-4ed4-97c0-1f5f4464523a.svg"
                  width={52}
                  height={45}
                />
              </div>
              <p>Accurate Reports On Time</p>
            </div>
          </div>
        </div>
      </div>

      {/* <UspCard /> */}

      {/* <WhyChoose /> */}

      {showBtn && (
        <div className={styles.bottom__button__conatiner}>
          <button
            // onClick={() => scrollHandler()}
            onClick={() => onButtonClick()}
            className={styles.bottom__button}
          >
            Proceed
          </button>
        </div>
      )}

      {succesmodal && (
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
              />
            </div>
            {data?.success_message ? (
              <>
                <p>{data?.success_message}</p>
              </>
            ) : (
              <>
                <h2>We’ve Got Your Request!</h2>
                <p>You can book your slot now</p>
              </>
            )}
          </div>
        </div>
      )}

      {width > 720 && <ScrolltoTop />}

      {/* <Drawer
        anchor={width > 720 ? "right" : "bottom"}
        PaperProps={{ style: { height: width > 720 ? "100%" : "75%" } }}
        open={verifySlider}
        onClose={() => dispatch(setVerifyOtpSliderstate(false))}
      >
        <VerifyOtp setSuccessmodal={setSuccessmodal} />
      </Drawer> */}

      <div className={styles.footercontainer}>
        <PopupModal
          footerTel={data?.phone_number}
          time={popUpTimeout}
          hide={displaypop}
          free1={data?.free_collection == true
            ? "Free"
            : null}
        />
      </div>
    </>
  );
}

export default Banner;
