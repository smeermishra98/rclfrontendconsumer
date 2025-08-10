import React from "react";
import styles from "./PackShimmerCard.module.css";

const LCCShimmerCard = () => {
  return (
    <div className={styles.shimmerCardMain}>
      <div className={styles.shimmerCardFirst}>
        <div className={styles.shimmerCardLeft}>
          {[1, 2].map((val) => (
            <span
              key={val}
              className={`${styles.shimmerCardLeftSpan} ${styles.shimmerEffect}`}
            ></span>
          ))}
        </div>
        <div className={styles.shimmerCardRight}>
          {[1, 2].map((val) => (
            <span
              key={val}
              className={`${styles.shimmerCardRightSpan} ${styles.shimmerEffect}`}
            ></span>
          ))}
        </div>
      </div>
      <div className={styles.shimmerCardMiddle}>
        {[1, 2].map((val) => (
          <span
            key={val}
            className={`${styles.shimmerCardMiddleSpan} ${styles.shimmerEffect}`}
          ></span>
        ))}
      </div>
      <div className={styles.shimmerCardMiddle}>
        {[1, 2].map((val) => (
          <span
            key={val}
            className={`${styles.shimmerCardMiddleSpan} ${styles.shimmerEffect}`}
          ></span>
        ))}
      </div>
    </div>
  );
};
export default LCCShimmerCard;
