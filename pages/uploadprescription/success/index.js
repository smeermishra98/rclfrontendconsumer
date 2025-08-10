import React from "react";
import styles from "./myPrescriptions.module.css";
import MobileTitleBar from "../../../components/MobileTitleBarV2/index";
import { useDeviceType } from "../../../customHooks";
import Header from "../../../components/HeaderV5/Header";
import { useRouter } from "next/router";

import CallingIcon from "../../../assets/svg/Calling.svg";

const MyPrescriptions = () => {
  const deviceType = useDeviceType();
  const router = useRouter();

  const onBack = () => {
    router.push("/");
  };

  const handleCallNowGtag =() => {
    window.gtag("event", "rx_upload_successful_call_now_btn", {
      page_title: "Upload Prescription",
    });
  }

  return (
    <>
      {deviceType === "mobile" ? null : (
        <>
          <Header />
        </>
      )}

      <div className={styles.my__presc__wrap}>
        <MobileTitleBar title={"Upload Prescription"} onBack={() => onBack()} />
        <section className={styles.upload__message__wrapper}>
          <div className={styles.success_cardTop}>
          <h4>Uploaded Successfully!</h4>
          <p>
            Your prescription is in good hands! {" "}
            <br />
            <br />
            We will review your prescription and call you within 5 minutes with
            the best price
          </p>
          </div>
          {/* <p
            onClick={() => {
              router.push("/uploadprescription/listing");
            }}
          >
            To access it anytime go to <br />
            <strong>{"Profile > My prescriptions"}</strong>
          </p> */}
          <div className={styles.success_cardBottom}>
            <span className={styles.success_cardBottom__text}>Need help right away? </span>
            <a href="tel:+918988988787" className={styles.call__btn} onClick={handleCallNowGtag}>
              <CallingIcon className={styles.success_cardBottom__callIcon} />
              <span className={styles.success_cardBottom__callText}>Call Now</span>
            </a>
          </div>
        </section>
      </div>
    </>
  );
};

export default MyPrescriptions;
