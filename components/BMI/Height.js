import React from "react";
import BMIWrapper from "./BMIWrapper";

import styles from "./bmi.module.css";
import Input from "./Input";

const Height = ({
  currentStep,
  setCurrentStep,
  height,
  setHeight,
  goBackHandler,
}) => {
  const inputChangeHandler = (e) => {
    const { id, value } = e.target;
    if (id === "feet") {
      if (+value > 9) {
        setHeight((prev) => {
          return { ...prev, data: { ...prev.data, [id]: 1 } };
        });
      } else {
        setHeight((prev) => {
          return {
            ...prev,
            data: { ...prev.data, [id]: value.replace(/[^0-9]/g, "") },
          };
        });
      }
    }
    if (id === "inches") {
      if (+value < 12) {
        setHeight((prev) => {
          return {
            ...prev,
            data: { ...prev.data, [id]: value.replace(/[^0-9]/g, "") },
          };
        });
      } else {
        setHeight((prev) => {
          return {
            ...prev,
            data: { ...prev.data, [id]: 12 },
          };
        });
      }
    }
    if (id === "cm") {
      if (+value < 300) {
        setHeight((prev) => {
          return {
            ...prev,
            data: { ...prev.data, [id]: value.replace(/[^0-9.]/g, "") },
          };
        });
      } else {
        setHeight((prev) => {
          return {
            ...prev,
            data: { ...prev.data, [id]: 300 },
          };
        });
      }
    }
  };

  const heightTypeHandler = (type) =>
    setHeight((prev) => {
      return { ...prev, type };
    });

  return (
    <BMIWrapper
      currentStep={currentStep}
      setCurrentStep={setCurrentStep}
      height={height}
      goBackHandler={goBackHandler}
    >
      <div className={styles.height}>
        <div className={styles.bmi__head}>
          <h2>Height</h2>
          <p>You can add your height in feet or cm</p>
        </div>
        <div className={styles.height__input}>
          {height?.type === "ft/in" && (
            <>
              <Input
                type="text"
                id="feet"
                label="In Feet"
                placeholder="Enter Feet"
                val={height.data?.feet}
                inputChangeHandler={inputChangeHandler}
              />
              <Input
                type="text"
                id="inches"
                label="In Inches"
                placeholder="Enter Inches"
                val={height.data?.inches}
                inputChangeHandler={inputChangeHandler}
              />
            </>
          )}
          {height?.type === "cm" && (
            <Input
              type="text"
              id="cm"
              label="In Cm"
              placeholder="Enter Cm"
              val={height.data?.cm}
              inputChangeHandler={inputChangeHandler}
            />
          )}
        </div>
        <div className={styles.height__types}>
          <p
            style={{
              background: height.type === "ft/in" ? "#E00646" : "",
              color: height.type === "ft/in" ? "#fff" : "",
            }}
            onClick={() => heightTypeHandler("ft/in")}
          >
            Ft/In
          </p>
          <p
            style={{
              background: height.type === "cm" ? "#E00646" : "",
              color: height.type === "cm" ? "#fff" : "",
            }}
            onClick={() => heightTypeHandler("cm")}
          >
            Cm
          </p>
        </div>
      </div>
    </BMIWrapper>
  );
};

export default Height;
