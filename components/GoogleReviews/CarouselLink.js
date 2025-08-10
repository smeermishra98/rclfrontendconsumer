import React from "react";
import styles from "./CarouselLink.module.css";

function CarouselLink({ card }) {
  return (
    <>
      <div>
        <div className={`${styles.card} ${styles.card1}`}>
          <div className={styles.cardHead}>
            <div className={`${styles.username} ${styles.username1}`}>
              {card?.author_name} <br /> {card?.address}
            </div>
          </div>
          <div className={`${styles.cardTitle} ${styles.cardTitle1}`}>
            {card?.title}
          </div>
          <div className={`${styles.cardContent} ${styles.cardContent1}`}>
            {card?.description.length > 220
              ? `${card?.description.substring(0, 220)}...`
              : card?.description}
          </div>
        </div>
      </div>
    </>
  );
}

export default CarouselLink;
