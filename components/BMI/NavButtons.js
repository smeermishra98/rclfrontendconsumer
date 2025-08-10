import React, { useState, useEffect } from "react";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import styles from "./bmi.module.css";

const NavButtons = ({
  setCurrentStep,
  currentStep,
  gender = "",
  age = "",
  height = {},
  weight = {}
}) => {
  const [btnDisabled, setBtnDisabled] = useState(true);

  useEffect(() => {
    setBtnDisabled(false);
    // checking if gender is present
    if (currentStep === 1) {
      if (gender.trim().length === 0) {
        setBtnDisabled(true);
      }
    }

    // checking if age is present
    else if (currentStep === 2) {
      if (age.toString().trim().length === 0) {
        setBtnDisabled(true);
      }
    }

    // checking if height is present depending upon the type
    else if (currentStep === 3) {
      if (
        height.type === "ft/in" &&
        (height.data?.feet?.toString().trim().length === 0 ||
          height.data?.inches?.toString().trim().length === 0)
      ) {
        setBtnDisabled(true);
      } else if (
        height.type === "cm" &&
        height?.data?.cm?.toString().trim().length === 0
      ) {
        setBtnDisabled(true);
      }
    }

    // checking if weight exists
    else if(currentStep === 4) {
      if(weight?.value?.toString().trim().length === 0) {
        setBtnDisabled(true);
      }
    }
  }, [currentStep, gender, age, height, weight]);

  return (
    <div className={styles.navButtons}>
      <div className={styles.navButtons__previous}>
        <ArrowBackIosIcon />
        <button
          type="button"
          onClick={() => setCurrentStep((prev) => prev - 1)}
        >
          Back
        </button>
      </div>
      <div className={styles.navButtons__next}>
        <button
          type="button"
          onClick={() => setCurrentStep((prev) => prev + 1)}
          disabled={btnDisabled}
          style={{ color: btnDisabled ? "#c1bfbf" : "" }}
        >
          Next
        </button>
        <ArrowForwardIosIcon
          style={{ color: btnDisabled ? "#c1bfbf" : "#E00646" }}
        />
      </div>
    </div>
  );
};

export default NavButtons;
