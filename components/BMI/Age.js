import React from "react";
import BMIWrapper from "./BMIWrapper";
import Input from "./Input";

import styles from "./bmi.module.css";

const Age = ({ currentStep, setCurrentStep, age, setAge, goBackHandler }) => {
  const inputChangeHandler = (e) => {
    const inputVal = e.target.value.replace(/[^0-9]/g, "");

    if (+inputVal > 150) {
      setAge(150);
    } else {
      setAge(inputVal);
    }
  };
  

  return (
    <BMIWrapper currentStep={currentStep} setCurrentStep={setCurrentStep} age={age} goBackHandler={goBackHandler}>
      <div className={styles.age}>
        <div className={styles.bmi__head}>
          <h2>Age</h2>
          <p>Select Your Age</p>
        </div>
        <div className={styles.age__input}>
          <Input
            id="age"
            label="In Years"
            val={age}
            inputChangeHandler={inputChangeHandler}
            type="text"
            placeholder="Enter your age in years"
          />
        </div>
      </div>
    </BMIWrapper>
  );
};

export default Age;
