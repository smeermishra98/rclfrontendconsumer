import React from "react";
import styles from "./ProductCardSearchShimmer.module.css";

const ProductCardSearchShimmer = () => {
  return (
    <div className={styles.shimmerCard}>
      <div className={styles.shimmerCardLeft}>
        {[1, 2, 3].map((val) => (
          <span
            key={val}
            className={`${styles.shimmerCardLeftSpan} ${styles.shimmerEffect}`}
          ></span>
        ))}
      </div>
      <div className={styles.shimmerCardRight}>
        {[1, 2, 3].map((val) => (
          <span
            key={val}
            className={`${styles.shimmerCardRightSpan} ${styles.shimmerEffect}`}
          ></span>
        ))}
      </div>
    </div>
  );
};
export default ProductCardSearchShimmer;
