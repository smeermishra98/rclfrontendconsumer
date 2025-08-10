import React from "react";

import styles from "./booking.module.scss";

const RedcashEarning = () => {
  return (
    <div className={styles.redcash}>
      <p className={styles.redcash__earnings}>
        Earning from this order <span>r</span> 50 Redcash
      </p>
    </div>
  );
};

export default RedcashEarning;
