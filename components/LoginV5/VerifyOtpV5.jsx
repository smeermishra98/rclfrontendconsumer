import React, { useState, useEffect } from "react";
import * as styles from "./verifyOtp.module.css";

import { useRouter } from "next/router";
import { useDeviceType } from "../../customHooks";

import {
  getOtp,
  loginSuccess,
  setloginSliderstate,
  setVerifyOtpSliderstate,
  selectDoctor,
  alreadyExist,
  setUserDetails,
  getUserProfile,
  // selectUserDetails,
  // getUnlockCoupon,
} from "../../src/slice/LoginPageSlice";
import { unwrapResult } from "@reduxjs/toolkit";
import { useSelector, useDispatch } from "react-redux";
import { getAddresses } from "../../src/slice/BookingSlice";
import { getFamilyCartData } from "../../src/slice/CartPageSlice";
import { useAddDoctorMutation } from "../../src/services/addFeedback";
import OtpInput from "./OtpInput";
import ArrowLeft from "../../assets/svg/arrowLeft.svg";
import Cross from "../../assets/svg/cross.svg";
import { isLpPage } from "../../shared/utils";

import { getCookie } from "../../shared/utils/getCookie";
import { Hash256 } from "../../common/utils";

export default function VerifyOtp({ verfiyUser, setSuccessmodal }) {
  let currentModel = useSelector(selectDoctor);
  const deviceType = useDeviceType();
  const router = useRouter();

  const [addDoctor] = useAddDoctorMutation();

  const dispatch = useDispatch();
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [otp, setOtp] = useState("");
  const [OtpError, setOtpError] = useState("");
  const [reReadOtp, setreReadOtp] = useState(true);

  const [phoneNumber, setPhoneNumber] = useState("");

  const getOtpRes = useSelector((state) => state.loginPageSlice.getOtp);

  // for GA Events for new user sign up
  useEffect(() => {
    if (getOtpRes?.new_user) {
      if (window?.gtag) {
        gtag("event", "signup_v5", {
          page_url: router?.pathname,
          phone_number: getOtpRes?.phone_number,
        });
      }
    }
  }, [getOtpRes]);

  useEffect(() => {
    window?.userPhoneNumber && setPhoneNumber(window?.userPhoneNumber);
    setSeconds(30);
  }, []);

  const otpClear = () => {
    setOtp("");
    setOtpError("");
    setMinutes(0);
    setSeconds(0);
  };

  useEffect(() => {
    if ("OTPCredential" in window) {
      const ac = new AbortController();
      navigator.credentials
        .get({
          otp: { transport: ["sms"] },
          signal: ac.signal,
        })
        .then((otp) => {
          setOtp(otp.code);
          ac.abort();
        });
    }
  }, [reReadOtp]);

  useEffect(() => {
    let myInterval = setInterval(() => {
      if (seconds > 0) {
        setSeconds(seconds - 1);
      }
      if (seconds === 0) {
        if (minutes === 0) {
          clearInterval(myInterval);
        } else {
          setMinutes(minutes - 1);
          setSeconds(59);
        }
      }
    }, 1000);
    return () => {
      clearInterval(myInterval);
    };
  });

  const historyBackCount = () => {
    if (isLpPage(router.asPath) || router.asPath?.includes("wolters-kluwer"))
      return -1;
    return -2;
  };

  const handleContinue = async () => {
    // need to remove health_tip cookie when user get successfully logged in
    const healthTipCookie = getCookie("health_tip");
    if (healthTipCookie) {
      document.cookie =
        "health_tip" + "=; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    }

    const data = {
      phoneNumber: phoneNumber,
      otp: otp,
    };

    // Track Moengage event
    window.Moengage?.track_event("rcl_otp_entered", {
      version: "v5",
      mobile: phoneNumber,
    });
    const loginResponse = await dispatch(loginSuccess(data));
    const dataLogin = unwrapResult(loginResponse);
    const userData = dataLogin?.user ?? null;

    if (dataLogin?.user?.token) {
      // Track Moengage event
      window.Moengage?.track_event("rcl_otp_verify_success", {
        version: "v5",
        mobile: phoneNumber,
      });

      // google analytics event for when the OTP is verified successfully
      window.gtag("event", "login_success", {
        status: "successful",
      });
      window.dataLayer = window.dataLayer || [];

      await Hash256(phoneNumber).then((hash) =>
        window.dataLayer.push({ event: "ei_form_submit", ph256: `${hash}` })
      );

      localStorage.setItem("user", JSON.stringify(userData));
      dispatch(setUserDetails(dataLogin.user));

      if (window?.userPhoneNumber) window.userPhoneNumber = "";
      data["token"] = dataLogin?.user?.token;
      dispatch(getAddresses(data));
      dispatch(getFamilyCartData(data));
      if (setSuccessmodal) {
        setSuccessmodal(true);
      }

      const shortprofile = unwrapResult(
        await dispatch(getUserProfile(dataLogin?.user))
      );

      const ExistingUser = await dispatch(alreadyExist(phoneNumber));
      const existingUser = unwrapResult(ExistingUser);
      if (shortprofile && window.Moengage) {
        Moengage.track_event(
          existingUser?.already_exists ? "rcl_login" : "rcl_signup",
          {
            uid: shortprofile.profile.user_uuid,
            name: shortprofile.profile.fullname,
            email: shortprofile.profile.email,
            mobile: "+91" + shortprofile.profile.phonenumber,
          }
        );

        window.gtag("config", process.env.NEXT_PUBLIC_GA_TAG, {
          user_id: shortprofile?.profile?.user_uuid,
        });

        Moengage.add_unique_user_id(shortprofile.profile.user_uuid);
        Moengage.add_email(shortprofile.profile.email);
        Moengage.add_mobile("+91" + shortprofile.profile.phonenumber);
        Moengage.add_user_name(shortprofile.profile.fullname ?? "Guest"); // Full name for user
        Moengage.add_gender(shortprofile.profile.gender === "Male" ? "M" : "F");
        Moengage.add_user_attribute(
          "vip",
          shortprofile.profile.subscription ? "yes" : "no"
        );
      }

      if (existingUser && existingUser !== "") {
        localStorage.setItem("AlreadyExist", JSON.stringify(existingUser));
      }

      deviceType === "mobile"
        ? history.go(historyBackCount())
        : dispatch(setVerifyOtpSliderstate(false));
    } else {
      setOtpError("Invalid OTP");
      // Track Moengage event
      window.Moengage?.track_event("rcl_otp_verify_failed", {
        version: "v5",
        mobile: phoneNumber,
      });

      // google analytics event for when the OTP is NOT verified successfully
      window.gtag("event", "login_failed", {
        status: "unsuccessful",
      });
    }
  };

  useEffect(() => {
    let otpDigits = otp?.split("")?.filter((d) => d !== " ");

    if (otpDigits.length === 4) {
      handleContinue();
    } else {
      setOtpError("");
    }
  }, [otp]);

  const handleResend = () => {
    // google analytics event for when the OTP is resent
    window.gtag("event", "login_resend_otp", {
      status: "resent",
    });

    setreReadOtp(!reReadOtp);
    otpClear();

    setSeconds(30);
    const body = {
      phoneNumber: phoneNumber,
      resend: true,
    };
    dispatch(getOtp(body));
    // Track moengage event
    window.Moengage?.track_event("rcl_resend_click", {
      version: "v5",
      mobile: phoneNumber,
    });
  };

  const handleChangeNumber = () => {
    // google analytics event for when the phone number is changed
    window.gtag("event", "login_change_number", {
      status: "phone_number_changed",
    });

    setSeconds(30);
    if (deviceType === "mobile") {
      history.back();
    } else {
      dispatch(setloginSliderstate(true));
      dispatch(setVerifyOtpSliderstate(false));
    }
    // Track moengage event
    window.Moengage?.track_event("rcl_change_mobile_click", {
      version: "v5",
    });
  };

  const handleOptChange = (value) => {
    setOtp(value);
  };

  return (
    <div className={styles.LoginDiv}>
      {deviceType === "mobile" ? (
        <div className={styles.loginHeader}>
          <span
            className={styles.backArrowContainer}
            onClick={handleChangeNumber}
          >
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
          <span
            className={styles.backArrowContainer}
            onClick={handleChangeNumber}
          >
            <Cross />
          </span>
        </div>
      )}
      <div className={styles.otpDiv_container}>
        <div className={styles.loginForm}>
          <p className={styles.verify_otp_name}>Enter OTP</p>
          <p className={styles.verify_otp_number}>
            Enter the OTP sent to you on <br /> +91 {phoneNumber}{" "}
            <span onClick={handleChangeNumber} className={styles.verify_change}>
              change
            </span>
          </p>
          <div>
            <div className={styles.otp__inputs__wrap}>
              <OtpInput
                value={otp}
                valueLength={4}
                onChange={handleOptChange}
                otpError={OtpError}
              />
            </div>
            <div className={styles.verify_otp_error_container}>
              <p className={styles.verify_otp_error}>{OtpError}</p>
              <p
                className={styles.receive__code}
                onClick={() => {
                  otpClear();
                }}
                style={{ cursor: "pointer" }}
              >
                {OtpError ? "Clear OTP" : null}
              </p>
            </div>
          </div>

          <div className={styles.verify_otp_error_container}>
            <p className={styles.receive__code}>
              Didn&apos;t receive the code?
            </p>
            <p className={styles.verify_otp_resend}>
              {seconds == 0 ? (
                <p
                  onClick={handleResend}
                  style={{
                    textDecoration: "underline",
                  }}
                >
                  Resend OTP
                </p>
              ) : null}
              <span>
                {seconds !== 0 && (
                  <span
                    style={{
                      color: "#E00646",
                    }}
                  >
                    {" "}
                    00:{seconds < 10 ? `0${seconds}` : seconds}
                  </span>
                )}
              </span>
            </p>
          </div>
          <button
            onClick={handleContinue}
            disabled={otp.length === 4 ? true : false}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
