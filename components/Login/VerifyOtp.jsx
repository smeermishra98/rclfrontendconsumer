import React, { useState, useEffect, useRef } from "react";

import { FaChevronLeft } from "react-icons/fa";
import * as styles from "./Login.module.css";
import flag from "../../pages/assets/login/flag.png";
import Image from "next/legacy/image";
import OtpInput from "react-otp-input";
import { useRouter } from "next/router";

import {
  getOtp,
  loginSuccess,
  selectOtpState,
  setloginSliderstate,
  setVerifyOtpSliderstate,
  selectDoctor,
  verifyDoctor,
  alreadyExist,
  selectVerifyDoc,
  setUserDetails,
  getUserProfile,
} from "../../src/slice/LoginPageSlice";
import { unwrapResult } from "@reduxjs/toolkit";
import { useSelector, useDispatch } from "react-redux";
import {
  getAddresses,
  getMembers,
} from "../../src/slice/BookingSlice";
import { getFamilyCartData } from "../../src/slice/CartPageSlice";
import { useAddDoctorMutation } from "../../src/services/addFeedback";
import { resetBodyOverflow } from "../../shared/utils";

export default function VerifyOtp({ verfiyUser, setSuccessmodal }) {

  let currentModel = useSelector(selectDoctor);

  const router = useRouter();

  const [addDoctor] = useAddDoctorMutation();

  const dispatch = useDispatch();
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [otp, setotp] = useState("");
  const [OtpError, setOtError] = useState("");
  const [reReadOtp, setreReadOtp] = useState(true);
  // const otpResponse = useSelector(selectOtpState);

  const [phoneNumber, setPhoneNumber] = useState("");

  useEffect(() => {
    window?.userPhoneNumber && setPhoneNumber(window?.userPhoneNumber);
  }, []);


  useEffect(() => {
    setSeconds(30);
  }, []);

  const handelClearOtp = () => {
    setOtError("");
    setotp("");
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
          setotp(otp.code);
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

  const handleOptChange = (data) => {
    setOtError("");
    setotp(data);
  };

  // const citySel = useSelector((state) => state.city.citySelect);
  const handleContinue = async () => {
    const data = {
      // city: citySel == undefined ? "" : citySel,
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
    localStorage.setItem("user", JSON.stringify(userData));

    if (dataLogin?.user?.token) {
      console.log("dataLogin",dataLogin);
      dispatch(setUserDetails(dataLogin.user));

      if (window?.userPhoneNumber) window.userPhoneNumber = "";
      data["token"] = dataLogin?.user?.token;
      dispatch(getAddresses(data));
      dispatch(getFamilyCartData(data));
      window.showSuccessModal = true;
      if (setSuccessmodal) {
        setSuccessmodal(true);
      }
      const shortprofile = unwrapResult(await dispatch(getUserProfile(dataLogin?.user)))
      const ExistingUser = await dispatch(alreadyExist(phoneNumber));
      const existingUser = unwrapResult(ExistingUser);
      // console.log("shortprofile" ,shortprofile);
      if (shortprofile && window.Moengage){
        Moengage.track_event(existingUser?.already_exists? "rcl_login" : "rcl_signup", {
          "uid": shortprofile.profile.user_uuid,
          "name": shortprofile.profile.fullname,
          "email": shortprofile.profile.email,
          "mobile": "+91"+shortprofile.profile.phonenumber,
        });

        Moengage.add_unique_user_id(shortprofile.profile.user_uuid);
        // Moengage.add_first_name(shortprofile.profile.fullname);
        Moengage.add_email(shortprofile.profile.email);
        Moengage.add_mobile("+91"+shortprofile.profile.phonenumber);
        Moengage.add_user_name(shortprofile.profile.fullname?? 'Guest'); // Full name for user
        Moengage.add_gender(shortprofile.profile.gender==="Male"? "M": "F");
        Moengage.add_user_attribute("vip", shortprofile.profile.subscription? "yes": "no");
        // Moengage.add_birthday(new Date(1980, 2, 31));
      }
      // dispatch(getMembers(data));
      dispatch(setVerifyOtpSliderstate(false));
      resetBodyOverflow()
      
      if (router.asPath.includes("community-sign-up")) {
        router.push("/thankyou-community");
      }
      const loginData = await dispatch(verifyDoctor(phoneNumber));
      const loginDataUnwrap = unwrapResult(loginData);
      const doctorData = JSON.parse(localStorage.getItem("doctor"));

      if (existingUser && existingUser !== "") {
        localStorage.setItem("AlreadyExist", JSON.stringify(existingUser));
      }

      if (loginDataUnwrap?.already_exists == false) {
        if (doctorData?.name) {
          await addDoctor(doctorData);
          localStorage.setItem("submit", JSON.stringify(true));
          localStorage.setItem("doctor", JSON.stringify({}));
        } else {
        }
      } else {
      }
    } else {
      setOtError("Invalid OTP");
      // Track Moengage event
      window.Moengage?.track_event("rcl_otp_verify_failed", {
version: "v5",
        mobile: phoneNumber,
      });
    }
  };

  useEffect(() => {
    if (otp.length == 6) {
      handleContinue();
    }
  }, [otp]);

  // useEffect(() => {
  //   focus.current.focus();
  // }, []);

  const handleResend = () => {
    setreReadOtp(!reReadOtp);
    setSeconds(30);
    setotp("");
    setOtError("");
    const body = {
      phoneNumber: phoneNumber,
    };
    dispatch(getOtp(body));
    // Track moengage event
    window.Moengage?.track_event("rcl_resend_click", {
version: "v5",
      mobile: phoneNumber,
    });
  };

  const handleChangeNumber = () => {
    setSeconds(30);
    dispatch(setloginSliderstate(true));
    dispatch(setVerifyOtpSliderstate(false));
    // Track moengage event
    window.Moengage?.track_event("rcl_change_mobile_click", {
version: "v5",});
  };

  return (
    <div className={styles.LoginDiv}>
      {/* <div
        className={`${verfiyUser ? "" : "my-4 mx_auto"}  w_90  normal_text `}
      > */}
        <div className={styles.otpCont}>
          <div className="d_flex font_bold    my-4   d_AIC" style={{margin:"0 0 2rem 0"}}>
            {/* style={{ display: "flex", justifyContent:'start', gap:"1rem"}} */}
            <FaChevronLeft
              className=""
              style={{ marginRight: "1rem", cursor: "pointer" }}
              onClick={handleChangeNumber}
            />
            {currentModel ? (
              <p style={{ color: "#ccc" }}>
                <strong className="text_dark">Log In/Signup</strong>
              </p>
            ) : (
              <p style={{ color: "#ccc" }}>
                <strong className="text_dark"> Log In</strong>
              </p>
            )}
          </div>
          <p className=" my-1 font_bold normal_text text_dark">
            Enter Verification Code
          </p>
          <p className={`${styles.numberWidth} my-1 normal_text`}>
            Enter the 6-digit OTP sent to +91 {phoneNumber}
          </p>
          <div className="my-3">
            <h4 className="font_bold text_dark my-1">OTP</h4>
            <div>
              <OtpInput
                isInputNum={true}
                value={otp}
                containerStyle="d_flex d_JSB"
                shouldAutoFocus={true}
                numInputs={6}
                inputStyle={`${styles.otpInput} normal_text ${
                  OtpError == "" ? "" : "border-red"
                }`}
                onChange={handleOptChange}
              />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <p className="error my-1 font_1-2ren">{OtpError}</p>
              <p
                className="error my-1 font_1-2ren"
                onClick={() => {
                  setotp("");
                  setOtError(false);
                }}
                style={{ cursor: "pointer" }}
              >
                {OtpError ? "Clear OTP" : null}
              </p>
            </div>
          </div>

          <div className="d_flex font_1-2ren d_JSB my-1  d_AIC">
            <p>Didn&apos;t receive the code?</p>
            <p>
              {seconds == 0 ? (
                <span
                  onClick={handleResend}
                  className="normal_text font_bold text_dark cur_pointer mx-1"
                >
                  Resend
                </span>
              ) : null}
              <span className="text_secondary">
                {seconds !== 0 && (
                  <span className="clearOtp">
                    {" "}
                    00:{seconds < 10 ? `0${seconds}` : seconds}
                  </span>
                )}
              </span>
            </p>
          </div>

          <p className="normal_text my-2">Change mobile number</p>
          <div className={`${styles.login_inputDiv} d_flex font_bold    d_AIC`}>
            <span className="font_bold normal_text">
              <Image width={18} height={12} src={flag} alt="flag" />
              &nbsp;&nbsp;+91&nbsp;|
            </span>
            <input
              disabled={true}
              type="text"
              placeholder={`${phoneNumber}`}
              className={`${styles.loginInput} normal_text`}
            />
            <p
              onClick={handleChangeNumber}
              className=" normal_text text_warning cur_pointer"
            >
              Change
            </p>
          </div>
          <button
            onClick={handleContinue}
            className="bg__blue btn w-100 my-2 font_2ren text_white"
          >
            Continue
          </button>
        </div>
      {/* </div> */}
    </div>
  );
}
