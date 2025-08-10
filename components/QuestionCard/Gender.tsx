import React from "react";

import styles from "./questionCard.module.css";

interface IProps {
  icon: any;
  text: string;
  selected: string;
  setGender: React.Dispatch<React.SetStateAction<string>>;
}

const Gender: React.FC<IProps> = ({ icon, text, selected, setGender }) => {
  return (
    <div
      className={styles["question__gender--box"]}
      onClick={() => {
        setGender(text)
      }}
      style={
        selected === text
          ? {
              background:
                "linear-gradient(223.23deg, #FFFFFF -39.74%, #DBF5F9 94.44%)",
              border: "1px solid #659AC9",
            }
          : { border: "1px solid transparent" }
      }
    >
      <div className={styles["question__gender--img"]}>{icon}</div>
      <p>{text}</p>
    </div>
  );
};

export default Gender;
