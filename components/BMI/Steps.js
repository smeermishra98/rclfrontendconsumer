import React from "react";

import styles from "./bmi.module.css";

const Steps = ({ currentStep }) => {
  return (
    <div className={styles.steps__container}>
      <div
        className={styles.step}
        style={{ backgroundColor: currentStep >= 1 ? "#E00646" : "" }}
      ></div>
      <div
        className={styles.step}
        style={{ backgroundColor: currentStep >= 2 ? "#E00646" : "" }}
      ></div>
      <div
        className={styles.step}
        style={{ backgroundColor: currentStep >= 3 ? "#E00646" : "" }}
      ></div>
      <div
        className={styles.step}
        style={{ backgroundColor: currentStep >= 4 ? "#E00646" : "" }}
      ></div>
    </div>
  );
};

export default Steps;
