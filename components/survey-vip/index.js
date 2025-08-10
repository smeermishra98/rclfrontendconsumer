import React, { useState } from "react";
import styles from "./survey_vip.module.css";
import VIPCrown from "../../assets/svg/vipCrown.svg";
import Image from "next/image";
import SurveyForm from "./SurveyForm";
const VIP_IMG =
  "https://staticcdn.redcliffelabs.com/media/gallary-file/None/64167489-a6a6-4775-91ce-9f10080f9fc6.png";
const Survey = () => {
  const [successMessage, setSuccessMessage] = useState({
    success: false,
    selectedNo: false,
  });

  return (
    <div className={styles.survey_container}>
      {successMessage.success ? (
        <div className={styles.successMessageContainer}>
          <div className={styles.survey_container_vip}>
            <div className={styles.survey_container_vip_crown}>
              <VIPCrown style={{ width: "100%", height: "100%" }} />
            </div>
            <Image
              src={VIP_IMG}
              alt="vip logo"
              width={131}
              height={60}
              style={{ display: "block" }}
            />
            <p>MEMBERSHIP</p>
          </div>
          <p>
            {successMessage.selectedNo
              ? "Thank you! Your VIP Membership will be activated within 24 hours."
              : "Thank you so much for Completing this short survey, Your VIP Membership will be activated in 24 Hours"}
          </p>
        </div>
      ) : (
        <>
          <div className={styles.survey_container_top}>
            <h1>You are just a step away for your free VIP membership</h1>
            <div className={styles.survey_container_vip}>
              <div className={styles.survey_container_vip_crown}>
                <VIPCrown style={{ width: "100%", height: "100%" }} />
              </div>
              <Image
                src={VIP_IMG}
                alt="vip logo"
                width={131}
                height={60}
                style={{ display: "block" }}
              />
              <p>MEMBERSHIP</p>
            </div>
            <p>
              Fill this <span>1 minute survey</span> and get free VIP membership
            </p>
          </div>
          <SurveyForm
            setSuccessMessage={setSuccessMessage}
            checkUser={(val) => checkUserSelection(val)}
          />
        </>
      )}
    </div>
  );
};

export default Survey;