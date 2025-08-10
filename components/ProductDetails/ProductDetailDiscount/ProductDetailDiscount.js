import React from "react";
import styles from "./ProductDetailDiscount.module.scss";

// reusable components

// imported SVGs
import PercentageIcon from "../../../assets/svg/percentageIcon.svg";

const ProductDetailDiscount = ({discount}) => {
  return (
    <>
      <div className={styles.product__discount}>
        {/* <div className={styles.product__discount__byRedcash}>
          <PercentageIcon
            className={styles.product__discount__byRedcash__percentageIcon}
          />
          <div className={styles.product__discount__byRedcash__text}>
            <span className={styles.product__discount__byRedcash__text__blue}>
              Get 10% OFF
            </span>{" "}
            with<br /> your Redcash
          </div>
        </div>
        <span className={styles.product__discount__plusIcon}>+</span>
        <div className={styles.product__discount__byVIP}>
          <span className={styles.product__discount__byVIP__blue}>
            Get 10% OFF
          </span>{" "}
          with VIP<br /> Membership
        </div> */}
        <p className={styles.product__discount__text}>
          <strong>{discount}% off</strong> for a limited period
        </p>
      </div>
    </>
  );
};

export default ProductDetailDiscount;
