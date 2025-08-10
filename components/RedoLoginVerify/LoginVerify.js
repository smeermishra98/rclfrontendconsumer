import React, { useEffect, useState } from "react";
import { IoIosArrowBack } from "react-icons/io";
import OtpInput from "react-otp-input";
import { useDispatch, useSelector } from "react-redux";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import "react-responsive-modal/styles.css";
import SlidingPane from "react-sliding-pane";
import "react-sliding-pane/dist/react-sliding-pane.css";
import {
    getRedoOtp, getRedoVerifyOtp,
    leadRedoWa, selectRedoOtpState, selectRedoVerifyOtpState
} from "../../src/slice/RedoSlice";
import styles from "./loginVerify.module.css";

export const LoginVerify = (props) => {

  // State from Here //
  // const [phoneNumber, setPhoneNumber] = useState("");
  const [MobileErr, setMobileErr] = useState("");
  const [otp, setOtp] = useState();
  const dispatch = useDispatch();
  const [otpError, setOtpError] = useState();
  const [disable, setDisable] = useState(false);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const { setOpenSuccessModal } = props;
  // const otpResponse = useSelector((state) => state.selectRedoOtpState)
  const otpResponse = useSelector(selectRedoOtpState);
  const otpVerifyResponse = useSelector(selectRedoVerifyOtpState);



  const handleChangeNumber = (e) => {
    setOtp("");
    e.preventDefault();
    props.closePane();
  };

  const handleOtpChange = (otp) => {
    setOtp(otp);
    setOtpError("");
  };

  const handleResendOtp = (e) => {
    e.preventDefault();
    setOtp("");
    // props.getRedoOtp(props?.phoneNumberResponse?.phone_number);
    const body = {
      phone_number: otpResponse?.phone_number,
    };
    dispatch(getRedoOtp(body));
    setSeconds(30);
  };

  const handleContinue = (e) => {
    e.preventDefault();
    const body = {
      phone_number: otpResponse?.phone_number,
      otp: otp,
    };

    dispatch(getRedoVerifyOtp(body));
  };

  // console.log(props?.phoneNumberResponse, "otp<<<<<<<<")
  // hooks from here //
  useEffect(() => {
    if (otpVerifyResponse?.verified) {
      props?.closePane();

      setOpenSuccessModal(true);
      setOtp("");
      const body = {
        phone_number: otpResponse?.phone_number,
      };

      dispatch(leadRedoWa(body));
      // props.clearOtpRes();
    } else if (otpVerifyResponse?.errors) {

      setOtpError("OTP does not exist");
    } else {
      setOtpError("");
    }
  }, [otpVerifyResponse]);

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

  useEffect(() => {
    setSeconds(30);
  }, [props?.isPaneOpen]);

  return (
    <SlidingPane
      className={`${styles.VerifySlidingPaneClass} verifySlidingPaneRedo`}
      overlayClassName={styles.overlayVerifySlidingPaneClass}
      isOpen={props?.isPaneOpen}
      // title="Hey, it is optional pane title.  I can be React component too."
      // subtitle="Optional subtitle."
      hideHeader
      onRequestClose={() => {
        setOtpError(""), setOtp(""), props.closePane();
      }}
      width="450px"
    >
      <div>
        <div className={styles.loginVerifyContainer}>
          <form className={styles.OTPFormnew}>
            <div className={styles.containerHead}>
              <IoIosArrowBack
                className={styles.containerHead_arrow}
                onClick={() => {
                  setOtpError(""), setOtp(""), props.closePane();
                }}
              />
              <h2>Verification</h2>
            </div>
            <div className={styles.containerBody}>
              <div className={styles.veriTextContainer}>
                <p className={styles.veriText}>Enter Verification Code</p>
                <p className={styles.veriText2}>
                  Enter the 6-digit OTP sent to
                  <br />
                  +91 {otpResponse?.phone_number}
                </p>
              </div>
              <div className={styles.otpContainer}>
                <span>OTP</span>
                <div className={styles.otpInputContainer}>
                  <OtpInput
                    inputStyle={{
                      width: "4rem",
                      height: "4rem",
                      margin: "1.5rem 0.5rem",
                      color: "#353535",
                      fontSize: "1.6rem",
                      borderRadius: "4px",
                      border: "1px solid #e3e3e3",
                    }}
                    shouldAutoFocus
                    value={otp}
                    onChange={handleOtpChange}
                    numInputs={6}
                    isInputNum={true}
                  />
                </div>
                <div className={styles.otpContainer_text}>
                  <span className={styles.otpContainer_textOne}>
                    Didn&apos;t receive the code?
                  </span>
                  <p className={styles.otpContainer_textTwo}>
                    <button onClick={handleResendOtp} disabled={seconds !== 0}>
                      {" "}
                      Resend{" "}
                    </button>
                    <span>00:{seconds}</span>
                  </p>
                </div>
              </div>
              <div className={styles.changeNum_container}>
                <p className={styles.changeNumHeading}>Change mobile number</p>
                <div className={styles.changeNum_inputDiv}>
                  <div className={styles.changeNum_inputImg}>
                    <img
                      src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/5184fc24-067b-4f85-983f-377fa192e355.svg"
                      alt="Indian Flag Image"
                    />
                    <span className={styles.changeNum_inputCc}>+91</span>
                  </div>
                  <div className={styles.changeNum_inputContainer}>
                    <p>{otpResponse?.phone_number}</p>
                    <span onClick={handleChangeNumber}>Change</span>
                  </div>
                  <span className={styles.errorsText}>{otpError}</span>
                </div>
                <button
                  onClick={handleContinue}
                  className={styles.changeNum_btn}
                >
                  Continue
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </SlidingPane>
  );
};

export default LoginVerify;
