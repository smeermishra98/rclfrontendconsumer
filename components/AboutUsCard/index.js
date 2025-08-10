import React from "react";
import styles from "./AboutUsCard.module.css";
import Image from "next/legacy/image";

const AboutUsCard = ({item}) => {
  return (
    <div className={styles.card}>
      <div className={styles.cardPart1}>
        <Image 
        src={item.image} 
        width={316} 
        height={251} 
        layout="responsive"
        />
      </div>
      <div className={styles.cardPart2}>
        <h2>{item.h2}</h2>
        <p>{item.p}</p>
      </div>
    </div>
  );
};

export default AboutUsCard;
