import React from "react";
import Card from "../components/commonCard";
import styles from "./commonFactor.module.css";

const CommonDiseases = ({ header, description, cardData, backgroundColor }) => {
  return (
    <div
      style={
        backgroundColor
          ? { backgroundColor: backgroundColor }
          : { backgroundColor: "#fff" }
      }
    >
      <div className={styles.common_factor_container}>
        <h2>{header}</h2>
        <p>{description}</p>
        <div className={styles.common_factor_card_container}>
          {cardData.map((item, index) => (
            <Card item={item} key={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CommonDiseases;
