import Image from "next/legacy/image";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { IoChevronBackSharp } from "react-icons/io5";

import bmiImage from "../../assets/images/bmi.png";

import Age from "../../components/BMI/Age";
import Calculate from "../../components/BMI/Calculate";
import Gender from "../../components/BMI/Gender";
import Height from "../../components/BMI/Height";
import ProgressModal from "../../components/BMI/ProgressModal";
import Weight from "../../components/BMI/Weight";
import DesktopHeader from "../../components/headerV2/desktopHeader/desktopHeader";
import MobileTitleBar from "../../components/mobileTitleBar/mobileTitleBar";
import styles from "./bmi.module.css";

const BMIRange = ({ title, range }) => {
  return (
    <div className={styles["bmi__categories--range"]}>
      <p>{title}</p>
      <p className={styles["bmi__categories--colon"]}>:</p>
      <p>{range}</p>
    </div>
  );
};

const BMI = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [gender, setGender] = useState("");
  const [age, setAge] = useState();
  const [height, setHeight] = useState({
    type: "ft/in",
    data: { feet: "", inches: "", cm: "" },
  });
  const [weight, setWeight] = useState({
    type: "Kg",
    value: "",
  });
  const [isMobile, setIsMobile] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const router = useRouter();

  const bimRangeData = [
    {
      title: "Underweight",
      range: "< 18.5",
    },
    {
      title: "Normal",
      range: "18.5 - 25",
    },
    {
      title: "Overweight",
      range: "25 - 30",
    },
    {
      title: "Obesity",
      range: "> 30",
    },
  ];

  useEffect(() => {
    if (window.screen.width > 780) {
      setIsMobile(false);
    } else {
      setIsMobile(true);
    }
  }, []);

  const goBackHandler = () => {
    if (
      (gender ||
        age ||
        (height.data.feet && height.data.inches) ||
        height.data.cm ||
        weight.value) &&
      currentStep < 5
    ) {
      setIsModalOpen(true);
    } else {
      router.back();
    }
  };

  return (
    <>
      {isMobile && <MobileTitleBar title={"BMI"} onBack={goBackHandler} />}
      {!isMobile && <DesktopHeader />}
      {currentStep === 0 && (
        <div className={styles.bmi}>
          <div className={styles.bmi__back}>
            <div className={styles["bmi__back--icon"]} onClick={goBackHandler}>
              <IoChevronBackSharp color={"#030303"} size={22} />
            </div>
            <p onClick={goBackHandler}>BMI</p>
          </div>
          <div
            className={styles.bmi__container}
            style={{ padding: currentStep === 1 ? "50px 15px" : "" }}
          >
            <>
              <div className={styles["bmi__container--head"]}>
                <h2>Calculate Your Current BMI</h2>
                <p>
                  Find out whether you are overweight, underweight or ideal
                  weight
                </p>
              </div>
              <div className={styles["bmi__container--info"]}>
                <div className={styles["bmi__container--img"]}>
                  <Image src={bmiImage} objectFit="cover" alt="bmi image" />
                </div>
                <div className={styles.bmi__categories}>
                  <div className={styles["bmi__categories--head"]}>
                    <p>Category</p>
                    <p></p>
                    <p>BMI Range</p>
                  </div>
                  <div className={styles["bmi__categories--ranges"]}>
                    {bimRangeData.map((bmi, index) => (
                      <BMIRange key={index} {...bmi} />
                    ))}
                  </div>
                </div>
              </div>
              <div className={styles.bmi__start}>
                <button
                  type="button"
                  onClick={() => setCurrentStep((prev) => prev + 1)}
                >
                  Start
                </button>
              </div>
            </>
          </div>
        </div>
      )}
      <div style={{ background: "#e5e5e5" }}>
        {currentStep === 1 && (
          <Gender
            currentStep={currentStep}
            selectedOption={gender}
            setSelectedOption={setGender}
            setCurrentStep={setCurrentStep}
            goBackHandler={goBackHandler}
          />
        )}
        {currentStep === 2 && (
          <Age
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
            age={age}
            setAge={setAge}
            goBackHandler={goBackHandler}
          />
        )}
        {currentStep === 3 && (
          <Height
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
            height={height}
            setHeight={setHeight}
            goBackHandler={goBackHandler}
          />
        )}
        {currentStep === 4 && (
          <Weight
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
            weight={weight}
            setWeight={setWeight}
            goBackHandler={goBackHandler}
          />
        )}
        {currentStep === 5 && (
          <Calculate
            age={age}
            gender={gender}
            height={height}
            weight={weight}
          />
        )}
      </div>
      <ProgressModal
        setIsModalOpen={setIsModalOpen}
        isModalOpen={isModalOpen}
        router={router}
      />
    </>
  );
};

export default BMI;
