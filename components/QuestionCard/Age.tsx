import React from "react";
import { BiChevronRight } from "react-icons/bi";

import styles from "./questionCard.module.css";

interface IProps {
  text: string;
  age: string;
  setAge: React.Dispatch<React.SetStateAction<string>>;
}

const Age: React.FC<IProps> = ({ text, age, setAge }) => {
  return (
    <div
      className={styles["question__age--box"]}
      onClick={() => setAge(text)}
      style={age === text ? { backgroundColor: "#E00646", border: "none" } : {}}
    >
      <p style={age === text ? { color: "#fff" } : {}}>{text}</p>
      <BiChevronRight
        style={{ fontSize: "20px", color: age === text ? "#fff" : "#707070" }}
      />
    </div>
  );
};

export default Age;
