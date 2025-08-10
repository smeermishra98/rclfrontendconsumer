import React, { useState, useEffect, useRef } from "react";
import Image from "next/legacy/image";
import { AiOutlineCloseCircle } from "react-icons/ai";
import {
  phoneNumberValidator,
} from "../../formValidateFunctions/index";
import { PrefixApi } from "../../../src/slice/PrefixApi";
import * as styles from "./SocialBanner.module.css";
import axios from "axios";
import {
  setVerifyOtpSliderstate,
  selectVerifySlider,
} from "../../../src/slice/LoginPageSlice";
import Drawer from "@mui/material/Drawer";
import Checkbox from "@mui/material/Checkbox";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import VerifyOtp from "../../Login/VerifyOtp";
import { useCart } from "../../../src/providers/cart";
import ScrolltoTop from "../../Scrolltotop/ScrolltoTop";
// import { generateLead } from "../../../src/slice/HomePageSlice";
import Link from "next/link";
import { ImAttachment } from "react-icons/im";
import CircularProgress from "@mui/material/CircularProgress";

function SocialBanner() {
  const {addPackageToCart} = useCart();
  const [width, setWidth] = useState();
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  const [cities, setCities] = useState();
  const [filteredCities, setFilteredCities] = useState([]);
  const [numberError, setNumberError] = useState("");
  const [nameError, setNameError] = useState("");
  const [leadSource, setLeadSource] = useState();
  const [showBtn, setShowBtn] = useState();
  const [tnc, setTnc] = useState(true);
  const [show, setShow] = useState(false);
  const [succesmodal, setSuccessmodal] = useState(false);
  const [prescription, setPrescription] = useState(null);
  const [docName, setDocName] = useState("Add Your Prescription");
  const [prescriptionError, setPrescriptionError] = useState("");
  const [loading, setLoading] = useState(false);

  const inputRef = useRef();
  const dispatch = useDispatch();
  const router = useRouter();
  const verifySlider = useSelector(selectVerifySlider);

  const userData = useSelector(
    (state) => state.loginPageSlice.userDetails?.user
  );

  useEffect(() => {
    setShowBtn(true);
    if (typeof window !== undefined) {
      window.addEventListener("scroll", () => {
        setShowBtn(isInViewport(document.getElementById("get__call__btn")));
      });
      setWidth(window.innerWidth);

      window.showSuccessModal = false;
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
  }, []);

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

  const scrollHandler = () => {
    window.scroll({
      top: 0,
      behavior: "smooth",
    });

    // setTimeout(() => {
    //   inputRef.current.focus();
    // }, 1000);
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
    axios
      .get(`${PrefixApi}core/displaycities/?is_display_web=true`)
      .then((res) => {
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

  const closeHandler = () => {
    // setShow(!show);
    addPackageToCart(data2[0])

    router.push("/checkout");
  };

  function getExtension(filename) {
    let parts = filename.split(".");
    return parts[parts.length - 1];
  }

  const prescriptionHandler = (e) => {
    let inputFiles = e.target.files[0];

    let fileSize = e.target.files[0].size / 1024 / 1024;

    const fileType = ["jpg", "jpeg", "png", "doc", "docx", "pdf"];

    if (!fileType?.includes(getExtension(inputFiles.name))) {
      setPrescriptionError("Please upload an image or pdf");
      return;
    } else if (fileSize > 15) {
      setPrescriptionError("Please select files under 15 MB.");
      return;
    } else {
      setPrescriptionError("");
      setPrescription(inputFiles);
    }

    setDocName(e.target.files[0]?.name);

    e.target.value = "";
  };

  const generateLead = () => {
    setLoading(true);

    let form = new FormData();

    form.append("name", name);
    form.append("mobile", number);
    form.append("address", city);
    form.append("image", prescription);
    form.append("url", window.location.href);
    form.append("optin_data_process", tnc);

    axios
      .post(
        `${PrefixApi}booking/prescription_upload/?lead=true`,

        form
      )
      .then((res) => {
        setShow(true);
        setLoading(false);
        setName("");
        setNumber("");
        setCity("");
        setPrescription("");
        setDocName("Add Your Prescription");
      });
  };

  const submitHandler = () => {
    if (
      nameError &&
      numberError &&
      city?.trim()?.length > 1 &&
      !prescriptionError &&
      prescription !== null
    ) {
      let user = { name, number, city };

      localStorage.setItem("userDetails", JSON.stringify(user));

      window.userPhoneNumber = number;
      const body = {
        phoneNumber: number,
      };

      generateLead();

      // dispatch(getOtp(body));
      // dispatch(setVerifyOtpSliderstate(true));
    } else if (!nameError) {
      setError("");
      setNameError(false);
    } else if (!numberError) {
      setError("");
      setNumberError(false);
    } else if (city?.trim()?.length < 1) {
      setError("Please select a city*");
    } else if (city === undefined) {
      setError("Please select a city*");
    } else if (!prescription) {
      setPrescriptionError("Please add prescription ");
    }
  };

  return (
    <div>
      <div className={styles.banner__container}>
        <div
          className={styles.banner__left__panel}
          style={{
            backgroundColor: `#0f406d`,
          }}
        >
          {width > 720 ? (
            <div className={styles.banner__image__parent}>
              <img
                src={
                  //   data?.desktop_banner?.data?.attributes?.url
                  //     ? data?.desktop_banner?.data?.attributes?.url
                  //     :
                  "https://staticcdn.redcliffelabs.com/media/gallary-file/None/fbcb5c4f-9c28-4455-909a-614ab4d88aba.webp"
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
                  //   data?.mobile_banner?.data?.attributes?.url
                  //     ? data?.mobile_banner?.data?.attributes?.url
                  //     :
                  "https://staticcdn.redcliffelabs.com/media/gallary-file/None/fbcb5c4f-9c28-4455-909a-614ab4d88aba.webp"
                }
                height="100%"
                width="100%"
                alt=""
              />
            </div>
          )}

          <div className={styles.banner__test__count}>
            <p>
              This test was booked <strong>2,369</strong> times today!
            </p>
          </div>
        </div>

        <div className={styles.banner__right__panel__parent}>
          <div className={styles.banner__right__panel}>
            <div className={styles.banner__test__details}>
              <h1>
                {/* {data?.name ? data.name : data2[0]?.name} */}
                Social Media Prescription
              </h1>

              {/* <p>
              {data?.description ? data.description : data2[0]?.description}
            </p> */}
            </div>
            {/* <Accordian data={data?.description ? data : data2[0]} /> */}

            {/* <Accordian
              parameter={data?.parameter ? data.parameter : data2[0]?.parameter}
              description={
                data?.description ? data.description : data2[0]?.description
              }
            /> */}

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
                  ref={inputRef}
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
                    value={city?.replaceAll("_", " ")}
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

              <div className={styles.booking__form__mono__input}>
                {/* <div className={styles.file__input__overlay}> */}
                <div className={styles.booking__form__mono__input__icon}>
                  <ImAttachment size={20} />
                  {/* <p>{docName}</p> */}
                </div>

                <input
                  type="file"
                  name=""
                  id=""
                  onChange={(e) => {
                    prescriptionHandler(e);
                  }}
                  accept=".jpg,.jpeg,.png,.doc,.docx,.pdf"
                />
                <p className={styles.social_media_file_name}>{docName}</p>
              </div>
              <p
                style={{
                  opacity: prescriptionError ? 1 : 0,
                }}
                className={styles.error__msg}
              >
                {prescriptionError}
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
                id="get__call__btn"
                disabled={!tnc || loading}
                className={styles.booking__form__submit__btn}
                onClick={() => submitHandler()}
              >
                {loading ? (
                  <CircularProgress
                    size={30}
                    sx={{
                      color: "#fff",
                    }}
                  />
                ) : (
                  "Proceed"
                )}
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
      </div>

      {!showBtn && (
        <div className={styles.bottom__button__conatiner}>
          <button
            onClick={() => scrollHandler()}
            className={styles.bottom__button}
          >
            Proceed
          </button>
        </div>
      )}

      {/* {window.showSuccessModal && ( */}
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

            <h2>We’ve Got Your Request!</h2>
            <p>You can book your slot now</p>
          </div>
        </div>
      )}

      {width > 720 && <ScrolltoTop />}

      <Drawer
        anchor={width > 720 ? "right" : "bottom"}
        PaperProps={{ style: { height: width > 720 ? "100%" : "75%" } }}
        open={verifySlider}
        onClose={() => dispatch(setVerifyOtpSliderstate(false))}
      >
        <VerifyOtp setSuccessmodal={setSuccessmodal} />
      </Drawer>

      {show && (
        <div className={styles.successModal__container}>
          <div className={styles.success__modal}>
            <p>Your prescription has been successfully submitted</p>

            <button onClick={() => setShow(false)}>OKAY</button>
          </div>
        </div>
      )}

      {/* <PopUpNotificationModal
        number={data?.phone_number ? data?.phone_number : "8988988585"}
        time={popUpTimeout}
      /> */}
      {/* <div className={styles.footercontainer}>
        <FooterLp
          footerTel={data?.phone_number ? data?.phone_number : "898 898 8585"}
          time={popUpTimeout}
        />
      </div> */}
    </div>
  );
}

export default SocialBanner;
