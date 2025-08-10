import React, { useEffect, useState } from "react";
import { FaChevronLeft } from "react-icons/fa";
import * as styles from "./Login.module.css";
import flag from "../../pages/assets/login/flag.png";
// import facebook from "../../pages/assets/login/facebook.png";
// import google from "../../pages/assets/login/google.png";
import Link from "next/link";
import Checkbox from "@mui/material/Checkbox";
import { verifyUserNumber, verifyUserNumberOnBlur, getFormattedNumber } from "../../components/formValidateFunctions"
import Image from "next/legacy/image";
import {
  getOtp,
  setloginSliderstate,
  setVerifyOtpSliderstate,
  setDocToggle,
  selectloginSlider,
  resetOtp,
} from "../../src/slice/LoginPageSlice";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/router";
import { useDeviceType } from "../../customHooks";

function Login({ btnText, loginFor, setOpen, open }) {

  const dispatch = useDispatch();
  const deviceType = useDeviceType();
  const router = useRouter();

  const [phoneNumber, setPhoneNumber] = useState("");
  const [numberError, setNumberError] = useState("");
  const [termsCon, setTermsCon] = useState(true);
  const [otpSent, setOtpSent] = useState(false);
  // const [timeoutId, setTimeoutId] = useState("");

  // const onCloseLoginSliderDeactive = useSelector(selectOnCloseDisableLoginSlider);
  const loginSlider = useSelector(selectloginSlider);
  const otpState = useSelector((state) => state.loginPageSlice.getOtp)

  useEffect(() => {
    if (loginSlider) {

      // document.getElementById('user-number-input').focus();
      // let inputElems = document.getElementsByName('user-number-input-main')
      // if (inputElems.length) {
      //   inputElems[inputElems.length - 1].focus();
      // }
      window?.userPhoneNumber && setPhoneNumber(window.userPhoneNumber);
      dispatch(resetOtp());
    }
  }, [loginSlider])

  const handleLoginPage = async (e) => {
    e.preventDefault();
    const data = {
      phoneNumber: phoneNumber,
    };

    window.userPhoneNumber = phoneNumber;
    setOtpSent(true);
    dispatch(getOtp(data));
    // Moengage event
    window.Moengage?.track_event("rcl_login_click", {
version: "v5",
      "mobile": phoneNumber 
    });
    //const data =
    // document.body.style.pointerEvents="none";
    // const id = setTimeout(() => {
    //   setOtpSent(false);
    // }, [10000])
    // setTimeoutId(id);

    // const result = unwrapResult(data);
    // setPhoneNumber(result?.phone_number);
    // if (result?.phone_number) {
    //   dispatch(setloginSliderstate(false));
    //   dispatch(setVerifyOtpSliderstate(true));
    // }
  };

  useEffect(() => {
    if (otpSent && otpState.otpRequestDispatched) {
      // clearTimeout(timeoutId);
      dispatch(setloginSliderstate(false));
      dispatch(setVerifyOtpSliderstate(true));
    }
  }, [otpState, otpSent])

  const handlePhoneNumber = (e) => {

    const newNumber = e.target.value.replaceAll(" ", "");

    if (newNumber.length <= 10) {
      if (!(/^[0-9]*$/.test(newNumber))) {

        setNumberError("Enter a Valid Number");
        e.target.value = getFormattedNumber(phoneNumber);
        return;
      }
      else {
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
  }

  const hadleCloseSlide = () => {
    dispatch(setloginSliderstate(false));
  }

  const sliderState = useSelector((state) => state.loginPageSlice.loginSlider)

  const handleBackClick = () => {
    if (sliderState == true) {
      dispatch(setloginSliderstate(false))
    } else if (open == false) {
      return
    } else {
      setOpen({ open: false })
    }

    if (deviceType === "mobile" && router.pathname === "/") {
      router.back();
    }
  }


  return (
    <div className={`${styles.LoginDiv} `}>
      {/* <div className="my-4 mx_auto w_90 ">
        <div className="my-2  normal_text  "> */}
          <form onSubmit={handleLoginPage} className={styles.loginForm}>
            <div className="d_flex font_bold    d_AIC" style={{margin:"0 0 3rem 0"}}>
              <span
                className={styles.backArrowContainer}
                onClick={handleBackClick}
              >
                <FaChevronLeft className={styles.backArrow} />
              </span>
              <p style={{ color: "#ccc", marginLeft: "0", cursor: loginFor ? "pointer" : "" }}>
                <strong
                  className="text_dark"
                  onClick={() =>
                    loginFor && dispatch(setDocToggle(true))
                  }
                >
                  Log In{loginFor ? "" : "/Signup"}
                </strong>

                {loginFor &&
                  <span
                    onClick={() => dispatch(setDocToggle(false))}
                  >
                    &nbsp;/ Signup
                  </span>
                }
              </p>
            </div>
              <div
                className={`${styles.login_inputDiv} d_flex font_bold d_AIC`}
              >
                <span className="font_bold">
                  <Image width={18} height={12} src={flag} alt="flag" />
                  &nbsp; +91 |
                </span>
                <input
                  id="user-number-input"
                  name="user-number-input-main"
                  type="text"
                  inputMode="numeric"
                  placeholder="Your Phone Number"
                  className={styles.loginInput}
                  value={getFormattedNumber(phoneNumber, "### ### ####", " ")}
                  onChange={handlePhoneNumber}
                  onBlur={handlePhoneValidationOnBlur}
                  autoFocus
                // onKeyDown={(e) => {

                //   const key = e.key;
                //   if (!(/[0-9]/.test(key))) {
                //     e.preventDefault();
                //   }
                // }}
                />

              </div>
              {numberError && <p className={styles.error}>{numberError}</p>}

              {/* space for terms and conditiono check */}
              <div style={{ display: "flex", alignItems: "center" }} className="my-1" >
                <Checkbox
                  sx={{
                    "& .MuiSvgIcon-root": { fontSize: 22, color: "#018786" },
                  }}
                  checked={termsCon}
                  onChange={() => setTermsCon(!termsCon)}
                />

                <span style={{ fontSize: "1.3rem" }}>
                  By continuing, you agree to our
                  <strong onClick={hadleCloseSlide}>
                    <Link href="terms-of-use"> TnC </Link>
                  </strong>
                  and
                  <strong onClick={hadleCloseSlide}>
                    <Link href="privacy-policy"> Privacy Policies </Link>
                  </strong>
                </span>
              </div>

              <button
                style={
                  !termsCon || phoneNumber.length !== 10 || numberError ? { opacity: "0.7", pointerEvents: "none" } : null
                }
                disabled={!termsCon || phoneNumber.length !== 10 || numberError || otpSent}
                // onClick={}
                className="bg__blue btn w-100 my-1 normal_text font_light text_white"
                type="submit"
              >
                {btnText ? btnText : "Continue"}
              </button>
              {/* <p className="d_flex d_JCC font_2ren text_dark font_bold">Or</p>
            <p className="d_flex d_JCC  norml_text ">Sign in with</p>

            <div className="d_flex my-2 d_AIC d_JSB">
              <Image height={48} width={69} src={facebook} alt="facebook" />
              <Image height={48} width={69} src={google} alt="google" />
              <Image height={48} width={69} alt="truecaller" src={truecaller} />
            </div> */}
          </form>
        {/* </div>
      </div> */}
    </div>
  );
}

export default Login;
