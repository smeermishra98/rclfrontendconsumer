import React, { useEffect, useState } from "react";
import Image from "next/legacy/image";

import bmiUW from "../../assets/images/bmi_uw.png";
import bmiN from "../../assets/images/bmi_n.png";
import bmiEW from "../../assets/images/bmi_ew.png";
import bmiOB from "../../assets/images/bmi_ob.png";

import styles from "./bmi.module.css";

const CalculateBox = ({ title, info }) => {
  return (
    <div className={styles["calculate__info--box"]}>
      <p>{title}</p>
      <p>{info}</p>
    </div>
  );
};

const Calculate = ({ age, gender, weight, height }) => {
  const [bmiResult, setBmiResult] = useState(0);
  const [bmiRangeType, setBmiRangeType] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  const feetInchesToCm = (feet, inches) =>  (feet * 12 + inches) * 2.54;
  
  const poundsToKg = (pounds) => pounds * 0.45359237;
  
  useEffect(() => {
    let weightInKg;
    let heightInCM;
    if (weight.type === "Lbs") {
      weightInKg = poundsToKg(+weight.value);
    } else {
      weightInKg = +weight.value;
    }
    if (height.type === "ft/in") {
      heightInCM = feetInchesToCm(+height.data.feet, +height.data.inches);
    } else {
      heightInCM = +height.data.cm;
    }

    setBmiResult((weightInKg / (heightInCM * heightInCM)) * 10000);

    if(window.screen.width > 780 ) {
      setIsMobile(false);
    } else {
      setIsMobile(true)
    }
  }, []);

  useEffect(() => {
    if (bmiResult) {
      if (+bmiResult < 18.5) {
        setBmiRangeType("Underweight");
      } else if (+bmiResult >= 18.5 && +bmiResult <= 25) {
        setBmiRangeType("Normal");
      } else if (+bmiResult >= 25 && +bmiResult <= 30) {
        setBmiRangeType("Overweight");
      } else if (+bmiResult > 30) {
        setBmiRangeType("Obesity");
      }
    }
  }, [bmiResult]);

  return (
    <div className={styles.calculate} style={{ height: !isMobile ? "82vh" : "" }}>
      <h2 className={styles.calculate__title}>Your Body Mass Index</h2>
      <div className={styles.calculate__img}>
        <Image
          objectFit="cover"
          src={
            bmiRangeType === "Underweight"
              ? bmiUW
              : bmiRangeType === "Normal"
              ? bmiN
              : bmiRangeType === "Overweight"
              ? bmiEW
              : bmiRangeType === "Obesity"
              ? bmiOB
              : bmiUW
          }
          alt="bmi scale im"
        />
      </div>
      <div className={styles.calculate__result}>
        <p>{bmiResult.toFixed(2)}</p>
        <p>{bmiRangeType}</p>
      </div>
      <div className={styles.calculate__info}>
        <CalculateBox title="Age" info={`${age || "1"} years`} />
        <CalculateBox
          title="Height"
          info={`${
            height.type === "ft/in"
              ? `${height.data.feet}ft ${height.data.inches}In`
              : `${height.data.cm}cm`
          }`}
        />
        <CalculateBox
          title="Weight"
          info={`${parseFloat(weight.value).toFixed(2)} ${
            weight.type === "Kg" ? `kg` : "lbs"
          }`}
        />
      </div>
    </div>
  );
};

export default Calculate;
