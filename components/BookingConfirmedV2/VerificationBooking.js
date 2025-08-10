import React, { useEffect, useRef, useState } from "react";
import { BsCheckCircle } from "react-icons/bs";
import { FiChevronRight } from "react-icons/fi";
import OtpInput from "react-otp-input";
import { useSelector } from "react-redux";
import PlaneCrown from "../../assets/svg/PlaneCrown.svg";
import { PrefixApi } from "../../src/slice/PrefixApi";
import styles from "./bookingConfirmed.module.css";
import TestInstructions from "./TestInstructions";

const VerificationBooking = ({
  bookingDetails,
  bookingCount,
  isOldUser,
  startTime,
  paymentStatus,
}) => {
  const [isVip, setIsVip] = useState(false);
  const [email, setEmail] = useState("");
  const [inputEmail, setInputEmail] = useState("");
  const [disableVerify, setDisableVerify] = useState(true);
  const [showInputOtp, setShowInputOtp] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [otp, setOtp] = useState("");
  const [isVerifiedEmail, setIsVerifiedEmail] = useState(false);
  const [mainInstructions, setMainInstructions] = useState([]);
  const [mainShowMore, setMainShowMore] = useState(false);

  useEffect(() => {
    if (bookingDetails?.amount?.subscription_discount_amount > 0)
      setIsVip(true);
  }, [bookingDetails]);

  const emailOnChange = (e) => {
    const regex =
      /^(?=[A-Z0-9@.%+-]{6,254}$)[A-Z0-9.%+-]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,8}[A-Z]{2,63}$/i;
    setEmail(e.target.value);
    if (e.target.value !== "") {
      if (e.target.value.match(regex)) {
        // setEmail(e.target.value);

        setDisableVerify(false);
      } else {
        setDisableVerify(true);
      }
    } else {
      setEmail("");
      setDisableVerify(true);
    }
  };

  const inputEmailRef = useRef(null);

  const profile = useSelector((state) => state.loginPageSlice);
  const userUuid = profile?.useProfile?.profile?.user_uuid;
  const token = profile?.userDetails?.user?.token;

  const handleVerify = async () => {
    // setIsVerifiedEmail(false)
    if (disableVerify === false) {
      const endTime = new Date().getTime();
      verifyEmailGtm(endTime);

      setOtp("");
      setShowInputOtp(true);
      setSeconds(59);
      setInputEmail(email);
      const config = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify({
          booking_id: bookingDetails?.pk,
          user_id: userUuid,
          email: email,
        }),
      };
      const data = await fetch(
        `${PrefixApi}notification/send-email-otp/`,
        config
      );
      const response = await data.json();
      return response;
    }
  };

  const handleOtpChange = (data) => {
    if (data.length < 4) {
      setOptErr("");
    }
    setOtp(data);
  };

  const handleEditInputEmail = () => {
    setShowInputOtp(false);
    setTimeout(() => {
      inputEmailRef.current.focus();
    }, 100);
  };

  const [otpErr, setOptErr] = useState("");

  const handleSubmitOtp = async () => {
    // setIsVerifiedEmail(true)
    const config = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
      body: JSON.stringify({
        booking_id: bookingDetails?.pk,
        user_id: userUuid,
        email: email,
        otp: otp,
      }),
    };
    const data = await fetch(
      `${PrefixApi}notification/verify-email-otp/`,
      config
    );
    const response = await data.json();
    if (response?.errors) {
      setOptErr(response?.errors[0]);
    } else {
      checkIsVerifiedEmail(inputEmail);
    }
  };

  const checkIsVerifiedEmail = async (emailUserProfile) => {
    const config = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
    };
    const data = await fetch(
      `${PrefixApi}notification/check-verify-email/${emailUserProfile}/`,
      config
    );
    const response = await data.json();
    setIsVerifiedEmail(response?.verify);
  };

  useEffect(() => {
    if (profile && profile?.useProfile && profile?.useProfile?.profile?.email) {
      setEmail(profile.useProfile.profile.email);
      setDisableVerify(false);
      // setDisableEmailInput(false);
      checkIsVerifiedEmail(profile.useProfile.profile.email);
    }
    if (email !== "") {
      setShowInputOtp(false);
      // setDisableEmailInput(true);
    }
  }, [profile]);

  useEffect(() => {
    let myInterval = setInterval(() => {
      if (seconds > 0) {
        setSeconds(seconds - 1);
      }
      if (seconds === 0) {
        setSeconds(0);
      }
    }, 1000);
    return () => {
      clearInterval(myInterval);
    };
  });

  const handleResend = () => {
    if (seconds == 0) {
      setOtp("");
      handleVerify();
      setSeconds(59);
    }
  };

  const editVerifiedEmail = () => {
    setIsVerifiedEmail(false);
    setShowInputOtp(false);
    setEmail("");
    setDisableVerify(true);
  };

  const emailTextFieldGtm = () => {
    if (window && window !== undefined) {
      dataLayer = window.dataLayer || [];
      gtag("event", "order_confirmation_textbox_email_tap", {
        amount_of_cart: bookingDetails?.amount.total_paid_amount,
        number_of_packages: bookingCount,
        user: isOldUser ? "repeat_user" : "new_user",
      });
      if (window.Moengage) {
        Moengage.track_event("rcl_order_confirmation_textbox_email_tap", {
          amount_of_cart: bookingDetails?.amount.total_paid_amount,
          number_of_packages: bookingCount,
          user: isOldUser ? "repeat_user" : "new_user",
        });
      }
    }
  };

  const emailInputClick = () => {
    emailTextFieldGtm();
  };

  const verifyEmailGtm = (endTime) => {
    const calculateTimeSpentSec = Math.floor((endTime - startTime) / 1000);
    if (window && window !== undefined) {
      dataLayer = window.dataLayer || [];
      gtag("event", "order_confirmation_verify_tap", {
        amount_of_cart: bookingDetails?.amount.total_paid_amount,
        number_of_packages: bookingCount,
        user: isOldUser ? "repeat_user" : "new_user",
        time_spent: calculateTimeSpentSec,
        payment_status: paymentStatus,
      });
      if (window.Moengage) {
        Moengage.track_event("rcl_order_confirmation_verify_tap", {
          amount_of_cart: bookingDetails?.amount.total_paid_amount,
          number_of_packages: bookingCount,
          user: isOldUser ? "repeat_user" : "new_user",
          time_spent: calculateTimeSpentSec,
          payment_status: paymentStatus,
        });
      }
    }
  };

  // console.log("bookingDetails", bookingDetails);

  const myRef = useRef();

  // main member test instructions
  useEffect(() => {
    if (!myRef.current) {
      myRef.current = true;

      let mainMemberObj = {};
      let maxFasting = '';
      let daysFasting = false;

      const mainPackages = bookingDetails?.packages;

      if (mainPackages.length > 0) {
        for (let i = 0; i < mainPackages?.length; i++) {
          const curPackage = mainPackages[i];
          const instruction = curPackage?.specimen_instructions;
          const fasting = curPackage?.fasting_time;

          if(fasting) {
            const fastingArr = fasting.replace(/-/g, " ").split(" ");

            if(fastingArr.includes("day") || fastingArr.includes("days")) {
              daysFasting = true;

              const fastingNumber = fastingArr?.filter(cur => +cur > 0);
              const fastingConverted = fastingNumber.map(cur => +cur);
              const maxNumber = Math.max(...fastingConverted);

              maxFasting = maxNumber;
              mainMemberObj[`${maxFasting} day/days of fasting required`] = ''
            } else if(!daysFasting) {
              const fastingNumber = fastingArr?.filter(cur => +cur > 0);
              const fastingConverted = fastingNumber.map(cur => +cur);
              const maxNumber = Math.max(...fastingConverted);
  
              if(maxNumber > maxFasting) {
                delete mainMemberObj[maxFasting];
                maxFasting = maxNumber;
                mainMemberObj[maxFasting] = ``;
              }
            }

          }

          if (instruction) {
            mainMemberObj[instruction] = "";
          }
        }

        const instructions = Object.keys(mainMemberObj);

        setMainInstructions(instructions);
      }
    }
  }, []);

  

  return (
    <div className={styles.verificationMain}>
      <h3>
        {" "}
        {isVip ? <PlaneCrown /> : null} {bookingDetails?.designation}{" "}
        {bookingDetails?.customer_name}
      </h3>
      <span className={styles.dullText}>TEST / PACKAGE NAME</span>
      <div className={styles.packageNameDiv}>
        {bookingDetails?.packages?.map((pack) => {
          return (
            <div key={pack.id} className={styles.packNameDiv}>
              <span className={styles.packName}>
                {pack?.name.startsWith("Recommendation Package")
                  ? "Your Special Package"
                  : pack.name}
              </span>
              <span className={styles.packPrice}>
                ₹{pack?.package_city_prices?.offer_price ?? pack?.offer_price}
              </span>
            </div>
          );
        })}
      </div>

      {mainInstructions.length > 0 && (
        <TestInstructions
          instructions={mainInstructions}
          setShowMore={setMainShowMore}
          showMore={mainShowMore}
        />
      )}

      {!isVip && bookingDetails?.amount?.phlebo_cost > 0 && (
        <div className={styles.packageNameDiv}>
          <div className={styles.packNameDiv}>
            <span className={styles.packName}>Home Collection Charges</span>
            <span className={styles.packPrice}>
              ₹{bookingDetails?.amount?.phlebo_cost}
            </span>
          </div>
        </div>
      )}

      <hr className={styles.horizontalLine} />
      <span className={styles.infoText}>
        You will receive reports directly on
      </span>
      <span className={styles.infoPhone}>
        Phone Number <BsCheckCircle />
      </span>
      <span className={styles.infoNumber}>
        {bookingDetails?.customer_phonenumber}
      </span>
      {isVerifiedEmail ? (
        <span className={styles.infoEmail}>
          {" "}
          Email <BsCheckCircle />{" "}
        </span>
      ) : (
        <span className={styles.infoEmail}>Verify your email</span>
      )}
      {!showInputOtp && !isVerifiedEmail ? (
        <>
          <form className={styles.form}>
            <input
              type="text"
              ref={inputEmailRef}
              placeholder="enter your email ID"
              value={email}
              className={styles.emailInput}
              onChange={emailOnChange}
              onClick={emailInputClick}
            />
            {
              <button
                className={
                  !disableVerify ? styles.verifyBtn : styles.disableVerifyBtn
                }
                onClick={handleVerify}
                type="button"
              >
                {" "}
                verify <FiChevronRight />
              </button>
            }
          </form>
        </>
      ) : (
        <>
          <div className={styles.otpInputDiv}>
            {isVerifiedEmail ? (
              <>
                <div className={styles.verifyEmailDiv}>
                  <span className={styles.infoEmailVerify}> {email} </span>
                  <span
                    onClick={editVerifiedEmail}
                    className={styles.editVerifiedEmail}
                  >
                    Edit <FiChevronRight />{" "}
                  </span>
                </div>
              </>
            ) : (
              <>
                <div className={styles.editDiv}>
                  <span className={styles.enterOtpText}>
                    Enter OTP sent to your email
                  </span>
                  <span
                    className={styles.editBtn}
                    onClick={handleEditInputEmail}
                  >
                    edit
                  </span>
                </div>
                <span className={styles.displayInputEmail}>{email}</span>
                <div className={styles.inputOtpDiv}>
                  <OtpInput
                    shouldAutoFocus
                    value={otp}
                    numInputs={4}
                    isInputNum={true}
                    onChange={handleOtpChange}
                    inputStyle={{
                      width: "4.5rem",
                      height: "4.5rem",
                      margin: "1.5rem 0.5rem",
                      color: "#353535",
                      fontSize: "1.6rem",
                      borderRadius: "8px",
                      border: otpErr
                        ? "1px solid #E00646"
                        : "1px solid #9D9FA1",
                    }}
                  />
                  <div className={styles.timerDiv}>
                    <span className={styles.countDown}>
                      00:{seconds < 10 ? `0${seconds}` : seconds}
                    </span>
                    <span
                      className={
                        seconds > 0 ? styles.resendbtn : styles.resendbtnActive
                      }
                      onClick={handleResend}
                    >
                      Resend
                    </span>
                  </div>
                </div>
                {otpErr ? (
                  <span className={styles.invalidOtp}>Invalid OTP</span>
                ) : null}
                <button
                  className={styles.otpSubmitBtn}
                  onClick={handleSubmitOtp}
                >
                  Submit
                </button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default VerificationBooking;
