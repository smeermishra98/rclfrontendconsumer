import React from "react";

import MaleSvg from "../../assets/svg/male.svg";
import FemaleSvg from "../../assets/svg/female.svg";
import OthersSvg from "../../assets/svg/others.svg";

import styles from "./bmi.module.css";
import BMIWrapper from "./BMIWrapper";

const GenderOption = ({
  text,
  component,
  selectedOption,
  setSelectedOption,
}) => {
  let backgroundColor = "";

  if (text === "Male") {
    backgroundColor = "#E9F4FF";
  } else if (text === "Female") {
    backgroundColor = "#FFE9E9";
  } else if (text === "Others") {
    backgroundColor = "#F0E9FF";
  }

  return (
    <div
      className={styles.gender__option}
      onClick={() => setSelectedOption(text)}
      style={{
        backgroundColor: selectedOption === text ? backgroundColor : "",
      }}
    >
      <div
        className={styles.gender__image}
        onClick={() => setSelectedOption(text)}
      >
        {component}
      </div>
      <p>{text}</p>
    </div>
  );
};

const Gender = ({
  currentStep,
  selectedOption,
  setSelectedOption,
  setCurrentStep,
  goBackHandler
}) => {
  return (
    <BMIWrapper
      currentStep={currentStep}
      setCurrentStep={setCurrentStep}
      gender={selectedOption}
      goBackHandler={goBackHandler}
    >
      <div className={styles.gender}>
        <div className={styles.bmi__head}>
          <h2>Gender</h2>
          <p>Select Your Gender</p>
        </div>
        <div className={styles.gender__choices}>
          <GenderOption
            component={
              <MaleSvg
                style={{
                  filter:
                    selectedOption === "Male"
                      ? "brightness(0)"
                      : "brightness(1)",
                }}
              />
            }
            text="Male"
            selectedOption={selectedOption}
            setSelectedOption={setSelectedOption}
          />
          <GenderOption
            component={
              <FemaleSvg
                style={{
                  filter:
                    selectedOption === "Female"
                      ? "brightness(0)"
                      : "brightness(1)",
                }}
              />
            }
            text="Female"
            selectedOption={selectedOption}
            setSelectedOption={setSelectedOption}
          />
          <GenderOption
            component={
              <OthersSvg
                style={{
                  filter:
                    selectedOption === "Others"
                      ? "brightness(0)"
                      : "brightness(1)",
                }}
              />
            }
            text="Others"
            selectedOption={selectedOption}
            setSelectedOption={setSelectedOption}
          />
        </div>
      </div>
    </BMIWrapper>
  );
};

export default Gender;
