import React from "react";
import styles from "./CarouselImageComp.module.css";
import Image from "next/image";

function CarouselImageComp({ card }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardHead}>
        {card?.image && (
          <>
            <Image
              width={56}
              height={56}
              className={styles.profPic}
              alt=""
              src={card?.image}
            />
          </>
        )}
        <div className={styles.username}>
          {card.author_name} <br /> {card.address}
        </div>
      </div>
      <div className={styles.cardTitle}>
        {card?.title && <> &quot;{card.title}&quot; </>}
      </div>
      <div className={styles.cardContent}>
        {card.description.length > 300
          ? `${card.description.substring(0, 300)}...`
          : card.description}
      </div>
    </div>
  );
}

export default CarouselImageComp;
