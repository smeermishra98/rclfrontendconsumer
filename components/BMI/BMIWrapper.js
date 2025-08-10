import React from "react";
import Steps from "./Steps";
import NavButtons from "./NavButtons";

import styles from "./bmi.module.css";
import { IoChevronBackSharp } from "react-icons/io5";

const BMIWrapper = ({
  currentStep,
  setCurrentStep,
  children,
  gender,
  age,
  height,
  weight,
  goBackHandler,
}) => {
  return (
    <>
      <div className={styles.bmi__back}>
        <div className={styles["bmi__back--icon"]} onClick={goBackHandler}>
          <IoChevronBackSharp color={"#030303"} size={22} />
        </div>
        <p onClick={goBackHandler}>BMI</p>
      </div>
      <div className={styles.bmiWrapper}>
        <Steps currentStep={currentStep} />
        <div className={styles.bmiWrapper__children}>{children}</div>
        <NavButtons
          setCurrentStep={setCurrentStep}
          currentStep={currentStep}
          gender={gender}
          age={age}
          height={height}
          weight={weight}
        />
      </div>
    </>
  );
};

export default BMIWrapper;
