import React from "react";
import styles from "./card.module.css";
// import CardImage from "../../assets/svg/heartCard.png";
// import Image from "next/image";
const Card = ({ item }) => {
  return (
    <div className={styles.card_container}>
      <div> 
        {/* <Image src={CardImage}  alt="heart card" /> */}
        <p>{item.name}</p>
      </div>
      <p>{item.content}</p>
    </div>
  );
};

export default Card;
