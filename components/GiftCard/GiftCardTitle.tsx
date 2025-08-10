import React from "react";

import styles from "./giftcard.module.css";

interface IProps {
  icon: any;
  text: string;
}

const GiftCardTitle: React.FC<IProps> = ({ icon, text }) => {
  return (
    <div className={styles.giftCard__title}>
      <div className={styles["giftCard__title--img"]}>
        {icon}
      </div>
      <p className={styles["giftCard__title--text"]}>{text}</p>
    </div>
  );
};

export default GiftCardTitle;
