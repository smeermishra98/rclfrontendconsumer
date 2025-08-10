import React, { useState, useEffect } from "react";
import MobileTitleBarV2 from "../../components/MobileTitleBarV2";
import Header from "../../components/HeaderV5/Header";
import { useDeviceType } from "../../customHooks";
import styles from "./deleteAccount.module.css";
import { useRouter } from "next/router";
import DeleteAccountModal from "./deleteAccountModal";
import Footer from "../../components/FooterV5/Footer";
import axios from "axios";
import { PrefixApi } from "../../src/slice/PrefixApi";
import { CircularProgress } from "@mui/material";
const DeleteAccount = () => {
  const router = useRouter();
  const [number, setNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [stage, setStage] = useState(1);
  const [sanitized, setSanitizedNumber] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const deviceType = useDeviceType();
  const [seconds, setSeconds] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [otpError, setOtpError] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [deleteAccountReq, setDeleteAccountReq] = useState(false);
  const [deleteSuccessMsg, setDeleteSuccessMsg] = useState("");
  const [loader, setLoader] = useState(false);

  const helpToBack = async () => {
    router.back();
  };
  useEffect(() => {
    setSeconds(30);
  }, []);

  useEffect(() => {
    let myInterval;
    if (stage === 2) {
      myInterval = setInterval(() => {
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
    }

    return () => {
      clearInterval(myInterval);
    };
  });

  const mobileNumberSanitizer = (e) => {
    let val = e.target.value;
    if (/\s/g.test(val)) {
      val = val.replace(/[\s.]+/g, "");
    }
    let numberVerificationMessage =
      /^(?:(?:\+|0{0,2})91(\s*[\-]\s*)?|[0]?)?[6789]\d{9}$/;
    if (val.match(numberVerificationMessage)) {
      return val;
    }

    return "";
  };

  const onChangePhoneNumber = (e) => {
    const sanitizedNumber = mobileNumberSanitizer(e);
    setSanitizedNumber(sanitizedNumber);
    setNumber(e.target.value);
    setPhoneError("");
    if (sanitizedNumber !== "") {
      setPhoneError("");
    } else if (sanitizedNumber === "") {
      setPhoneError("Enter a valid number");
    } else {
      setPhoneError("");
    }
  };

  const getOtpNumber = async () => {
    const data = {
      phone_number: number,
      otp_type: "delete"
    };

    try {
      setLoader(true);
      const response = await axios.post(`${PrefixApi}notification/send-account-otp`, data, {
        headers: {
          "Content-Type": "application/json"
        }
      })
  
      if(response?.data?.status) {
        setStage(2);
      }
    } catch(err) {
      setPhoneError(err?.response?.data?.message);
      setTimeout(() => {
        setPhoneError("")
      }, 3000)
    } finally {
      setLoader(false);
    }


    // dispatch(getOtp(data));
  };
  const otpClear = () => {
    setOtp("");
    setOtpError("");
    setMinutes(0);
    setSeconds(0);
  };

  const handleResend = () => {
    otpClear();
    setSeconds(30);
    getOtpNumber();
    // dispatch(getOtp(body));
  };

  const deletePersonAccount = async () => {
    const data = {
      phone_number: number,
      otp: otp,
    }

    try {
      setDeleteAccountReq(true);
      const response = await axios.post(`${PrefixApi}auth/delete-account/`, data, {
        headers: {
          "Content-Type": "application/json"
        }
      })

      if(response?.data?.status) {
        setStage(3);
        setDeleteSuccessMsg(response?.data?.message);
      }
    
    } catch(err) {

      if(err?.response?.data?.message === "Invalid OTP") {
        setOtpError(err?.response?.data?.message)
      }
    }
    finally {
      setOpenModal(false);
      setDeleteAccountReq(false);
    }
  };
  return (
    <>
      {deviceType !== "mobile" ? <Header deviceType={deviceType} /> : null}
      <section className="main-container">
        <MobileTitleBarV2
          title={"Account Deletion"}
          onBack={() => helpToBack()}
        />

        {stage === 1 && (
          <div className={styles.delete_account_container_1}>
            <h2>
              Kindly provide your registered contact number to complete your
              account deletion process
            </h2>
            <div>
              <label>Registered Contact Number</label>
              <div>
                <span>+91</span>{" "}
                <input value={number} onChange={onChangePhoneNumber} />
              </div>

              {phoneError && <p>{phoneError}</p>}
            </div>
            <button
              onClick={() => {
                getOtpNumber()
              }}
              disabled={phoneError || !sanitized || loader}
            >
              {loader ? <CircularProgress size="20px" color="inherit" /> : "Next"}
            </button>
          </div>
        )}

        {stage === 2 && (
          <div className={styles.delete_account_container_2}>
            <div className={styles.delete_account_container_2_contact}>
              <label>Contact Number</label>
              <div>
                <span className={styles.disabled_number}>+91</span>{" "}
                <input value={number} disabled />
              </div>

              {phoneError && <p>{phoneError}</p>}
            </div>

            <div className={styles.delete_account_container_2_otp}>
              <div className={styles.delete_account_container_2_otp_label}>
                <label>Enter Otp</label>

                {seconds !== 0 && (
                  <span>
                    Resend OTP in 00:{seconds < 10 ? `0${seconds}` : seconds}{" "}
                    sec
                  </span>
                )}
              </div>
              <div className={styles.delete_account_container_2_otp_input}>
                <input
                  value={otp}
                  placeholder="OTP"
                  onChange={(e) => setOtp(e.target.value)}
                />
                {seconds === 0 && <span onClick={handleResend}>Resend</span>}
              </div>

              {otpError && <p>{otpError}</p>}
            </div>
            <button
              onClick={() => setOpenModal(true)}
              className={styles.delete_account_container_2_otp_button}
              disabled={otp === ""}
              style={
                otp?.trim()?.length !== 6
                  ? { background: "#9D9FA1", color: "#fff" }
                  : { background: "#0E3F6C", color: "#fff" }
              }
            >
              Delete Account
            </button>
            <button
              onClick={() => router.push("/")}
              className={styles.delete_account_container_2_otp_button_outline}
            >
              No, keep my Account
            </button>
          </div>
        )}
        {stage === 3 && (
          <div className={styles.deleteSuccessMsg}>
            <p>{deleteSuccessMsg}</p>
          </div>
        )}
      </section>
      <DeleteAccountModal
        open={openModal}
        closeModal={() => setOpenModal(false)}
        deviceType={deviceType}
        deletePersonAccount ={deletePersonAccount}
        deleteAccountReq={deleteAccountReq}
      />
       {deviceType !== "mobile" ? <Footer deviceType={deviceType} /> : null}
    </>
  );
};

export default DeleteAccount;
