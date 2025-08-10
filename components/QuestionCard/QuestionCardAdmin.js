import React from "react";
import styles from "./questionCardAdmin.module.css";
import { HiOutlineThumbUp, HiOutlineThumbDown } from "react-icons/hi";

const QuestionCard = ({
  displayQue,
  isPositive,
  setIsPositive,
  handleNext,
}) => {
  const handleYes = () => {
    displayQue.a = true;
    handleNext();
    if (displayQue.id === 5) {
      setIsPositive(true);
    }
  };

  const handleNo = () => {
    displayQue.a = false;
    handleNext();
    if (displayQue.id === 5) {
      setIsPositive(false);
    }
  };

  return (
    <div className={styles.mainDiv}>
      <p>{displayQue.q}</p>
      <div className={styles.ansBtns}>
        <button
          onClick={handleYes}
          style={
            displayQue.a === true || (isPositive && displayQue.id === 5)
              ? { border: "1px solid #31CCB0", color: "#31CCB0" }
              : null
          }
        >
          {" "}
          <HiOutlineThumbUp /> Yes{" "}
        </button>
        <button
          onClick={handleNo}
          style={
            displayQue.a === false ||
            (isPositive === false && displayQue.id === 5)
              ? { border: "1px solid #E00646", color: "#E00646" }
              : null
          }
        >
          {" "}
          <HiOutlineThumbDown /> No{" "}
        </button>
      </div>
    </div>
  );
};

export default QuestionCard;
