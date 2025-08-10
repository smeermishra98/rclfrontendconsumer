import React from "react";
import GrayBorderBox from "../GrayBorderBox";

import BellIcon from "/assets/svg/bell.svg";

import styles from "./booking.module.scss";

interface IProps {
  customerPhone: string;
}

const NotificationUpdate: React.FC<IProps> = ({ customerPhone }) => {
  return (
    <>
      {customerPhone && (
        <GrayBorderBox className={styles.notification}>
          <div className={styles.notification__container}>
            <div className={styles.notification__icon}>
              <BellIcon style={{ width: "100%", height: "100%" }} />
            </div>
            <div className={styles.notification__text}>
              <p>
                You will receive whatsapp updates on <span>{customerPhone}</span>
              </p>
            </div>
          </div>
        </GrayBorderBox>
      )}
    </>
  );
};

export default NotificationUpdate;
