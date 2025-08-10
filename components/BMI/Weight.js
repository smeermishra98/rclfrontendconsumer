import React from "react";
import BMIWrapper from "./BMIWrapper";

import styles from "./bmi.module.css";
import Input from "./Input";

const Weight = ({
  currentStep,
  setCurrentStep,
  weight,
  setWeight,
  goBackHandler,
}) => {
  const weightTypeHandler = (e) => {
    const { textContent } = e.target;

    if (textContent === "Kg" && weight.value > 400) {
      setWeight((prev) => {
        return { ...prev, type: textContent, value: 400 };
      });
    } else {
      setWeight((prev) => {
        return { ...prev, type: textContent };
      });
    }
  };

  const inputChangeHandler = (e) => {
    const { value } = e.target;
    let maxWeight;
    if (weight.type === "Kg") {
      maxWeight = 400;
    } else if (weight.type === "Lbs") {
      maxWeight = 882;
    }
    if (+value <= maxWeight) {
      setWeight((prev) => {
        return { ...prev, value: e.target.value.replace(/[^0-9.]/g, "") };
      });
    } else {
      setWeight((prev) => {
        return { ...prev, value: maxWeight };
      });
    }
  };

  return (
    <BMIWrapper
      currentStep={currentStep}
      setCurrentStep={setCurrentStep}
      weight={weight}
      goBackHandler={goBackHandler}
    >
      <div className={styles.weight}>
        <div className={styles.bmi__head}>
          <h2>Weight</h2>
          <p>You can add your weight in kg or lbs</p>
        </div>
        <div className={styles.weight__input}>
          <Input
            type="text"
            id={weight.type}
            label={weight.type}
            placeholder={`Enter weight in ${weight.type}`}
            inputChangeHandler={inputChangeHandler}
            val={weight.value}
          />
        </div>
        <div className={styles.weight__types}>
          <p
            style={{
              background: weight.type === "Kg" ? "#E00646" : "",
              color: weight.type === "Kg" ? "#fff" : "",
            }}
            onClick={weightTypeHandler}
          >
            Kg
          </p>
          <p
            style={{
              background: weight.type === "Lbs" ? "#E00646" : "",
              color: weight.type === "Lbs" ? "#fff" : "",
            }}
            onClick={weightTypeHandler}
          >
            Lbs
          </p>
        </div>
      </div>
    </BMIWrapper>
  );
};

export default Weight;
