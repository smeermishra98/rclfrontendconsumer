import React from "react";
import styles from "./card.module.css";
import Image from "next/image";
const Card = ({ item }) => {
  return (
    <div className={styles.common_card_container}>
      <div className={styles.common_card_container_image_desktop}> 
        <Image src={item.image}  alt="heart card"  width={120} height={120}/>
      </div>
      <div className={styles.common_card_container_image_mobile}> 
        <Image src={item.image}  alt="heart card" width={40} height={40}/>
      </div>
      <p>{item.content}</p>
    </div>
  );
};

export default Card;
