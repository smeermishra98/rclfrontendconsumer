import React, { useEffect, useState } from "react";
import * as styles from "./LoginV5.module.css";
import Link from "next/link";
import Checkbox from "@mui/material/Checkbox";
import {
  verifyUserNumber,
  verifyUserNumberOnBlur,
  getFormattedNumber,
} from "../formValidateFunctions";
import {
  getOtp,
  setloginSliderstate,
  setVerifyOtpSliderstate,
  selectloginSlider,
  resetOtp,
  // setDocToggle,
} from "../../src/slice/LoginPageSlice";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/router";
import { useDeviceType } from "../../customHooks";
import { getURLObj } from "../../shared/utils";
import ArrowLeft from "../../assets/svg/arrowLeft.svg";
import Cross from "../../assets/svg/cross.svg";
import axios from "axios";
import Image from "next/image";

function Login({ btnText, loginFor, setOpen, open }) {

  const dispatch = useDispatch();
  const deviceType = useDeviceType();
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [numberError, setNumberError] = useState("");
  const [termsCon, setTermsCon] = useState(true);
  const [otpSent, setOtpSent] = useState(false);
  const [data, setData] = useState([]);

  const loginSlider = useSelector(selectloginSlider);
  const otpState = useSelector((state) => state.loginPageSlice.getOtp);

  useEffect(() => {
    if (loginSlider) {
      window.sliderOpen = true;
      localStorage.setItem("lastCaptureTime", new Date().getTime().toString());
      window?.userPhoneNumber && setPhoneNumber(window.userPhoneNumber);
      dispatch(resetOtp());
    }
  }, [loginSlider]);

  const handleLoginPage = async (e) => {
    e.preventDefault();
    const data = {
      phoneNumber: phoneNumber,
      resend: false,
    };

    window.userPhoneNumber = phoneNumber;
    setOtpSent(true);
    dispatch(getOtp(data));

    window.Moengage?.track_event("rcl_login_click", {
      version: "v5",
      mobile: phoneNumber,
    });
  };

  const getCmsData = async () => {
    const options = {
      headers: {
        Authorization: `bearer ${process.env.CMS_TOKEN_BC}`,
      },
    };
    const res = await axios.get(
      `${process.env.CMS_URL}/api/usp-datas?populate=%2A`,
      options
    );
    return res;
  };

  useEffect(() => {
    getCmsData().then((data) => {
      setData(data);
    });
  }, []);

  useEffect(() => {
    if (otpSent && otpState.otpRequestDispatched) {
      if (deviceType === "mobile" && !router.asPath.includes("verify-otp"))
        router.push({
          ...getURLObj(router.asPath),
          hash: "verify-otp",
        });
      else {
        dispatch(setloginSliderstate(false));
        dispatch(setVerifyOtpSliderstate(true));
      }
    }
  }, [otpState, otpSent]);

  const handlePhoneNumber = (e) => {
    const newNumber = e.target.value.replaceAll(" ", "");

    if (newNumber.length <= 10) {
      if (!/^[0-9]*$/.test(newNumber)) {
        setNumberError("Enter a valid number");
        e.target.value = getFormattedNumber(phoneNumber);
        return;
      } else {
        verifyUserNumber(
          newNumber,
          setPhoneNumber,
          setNumberError,
          "withoutPrefix"
        );
      }
    } else {
      e.target.value = getFormattedNumber(phoneNumber);
    }
  };

  const handlePhoneValidationOnBlur = () => {
    verifyUserNumberOnBlur(phoneNumber, setNumberError, "withoutPrefix");
  };

  const hadleCloseSlide = () => {
    if (deviceType !== "mobile") dispatch(setloginSliderstate(false));
  };

  const sliderState = useSelector((state) => state.loginPageSlice.loginSlider);

  const handleBackClick = () => {
    if (sliderState == true) {
      deviceType === "mobile"
        ? router.back()
        : dispatch(setloginSliderstate(false));
    } else if (open == false) {
      return;
    } else {
      setOpen({ open: false });
    }
  };

  return (
    <div className={styles.LoginDiv}>
      {deviceType === "mobile" ? (
        <div className={styles.loginHeader}>
          <span className={styles.backArrowContainer} onClick={handleBackClick}>
            <ArrowLeft />
          </span>
          <p className={styles.loginHeaderFont}>
            <strong>Log In</strong>
          </p>
        </div>
      ) : (
        <div className={styles.loginHeader}>
          <p className={styles.loginHeaderFont}>
            <strong>Log In</strong>
          </p>
          <span className={styles.backArrowContainer} onClick={handleBackClick}>
            <Cross />
          </span>
        </div>
      )}
      <div className={styles.loginContainer}>
        <form onSubmit={handleLoginPage} className={styles.loginForm}>
          <p className={styles.loginFormEnterNumber}>Enter Phone Number</p>
          <div className={styles.loginFormInput}>
            <p className={styles.loginFormInputNineOne}> +91</p>
            <input
              id="user-number-input"
              name="user-number-input-main"
              type="text"
              required
              inputMode="numeric"
              placeholder="Your Phone Number"
              className={styles.loginInput}
              value={getFormattedNumber(phoneNumber, "### ### ####", " ")}
              onChange={handlePhoneNumber}
              onBlur={handlePhoneValidationOnBlur}
              autoFocus
            />
          </div>
          {numberError && <p className={styles.error}>{numberError}</p>}

          <div className={styles.loginTermsCondition}>
            <Checkbox
              sx={{
                "& .MuiSvgIcon-root": {
                  fontSize: 18,
                  color: "#D9D9D9",
                  padding: "0 !important",
                },
              }}
              checked={termsCon}
              onChange={() => setTermsCon(!termsCon)}
            />

            <span className={styles.loginTermsConditionText}>
              By continuing, you agree to our
              <strong
                onClick={() => {
                  hadleCloseSlide();
                  if (window?.gtag) {
                    gtag("event", "TnC_click_v5", {
                      page_title: `rcl_login_view`,
                    });
                  }
                }}
              >
                <Link href="/terms-of-use"> TnC </Link>
              </strong>
              and
              <strong
                onClick={() => {
                  hadleCloseSlide();
                  if (window?.gtag) {
                    gtag("event", "privacy_policy_click_v5", {
                      page_title: `rcl_login_view`,
                    });
                  }
                }}
              >
                <Link href="/privacy-policy"> Privacy Policies </Link>
              </strong>
            </span>
          </div>

          <button
            id="login_btn"
            style={
              !termsCon || phoneNumber.length !== 10 || numberError
                ? { opacity: "0.7", pointerEvents: "none" }
                : null
            }
            disabled={
              !termsCon || phoneNumber.length !== 10 || numberError || otpSent
            }
            type="submit"
          >
            {btnText ? btnText : "Send OTP"}
          </button>
        </form>

        {deviceType === "mobile" ? (
          <div className={styles.login_banner}>
            {data?.data?.data[0]?.attributes?.login_banner_mobile?.data
              ?.attributes?.url && (
              <Image
                src={
                  data?.data?.data[0]?.attributes?.login_banner_mobile?.data
                    ?.attributes?.url
                }
                alt="Login Banner"
                fill
              />
            )}
          </div>
        ) : (
          <div className={styles.login_banner}>
            {data?.data?.data[0]?.attributes?.login_banner_desktop?.data
              ?.attributes?.url && (
              <Image
                src={
                  data?.data?.data[0]?.attributes?.login_banner_desktop?.data
                    ?.attributes?.url
                }
                alt="Login Banner"
                fill
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Login;
