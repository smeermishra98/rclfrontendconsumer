import React from "react";
import styles from "./BottomNav.module.scss";

import AddToCartBtn from "../AddToCartBtn/AddToCartBtn";

// helper functions
import { productDiscount } from "../../../helperFunctions/getProductDiscount";

const BottomNav = ({ details, filtered, setUpgradeDetailDrawer}) => {
  // offer price for packages
  const offerPrice = details?.package_city_prices
    ? details?.package_city_prices.offer_price
    : details?.offer_price;

  // main price for packages
  const packagePrice = details?.package_city_prices
    ? details?.package_city_prices.package_price
    : details?.package_price;
  return (
    <div className={styles.bottomNav + " " + styles.bounceInUp}>
      <div className={styles.bottomNav__left}>
        <div className={styles.bottomNav__left__price}>
          <span className={styles.bottomNav__left__price__offerPrice}>
            &#8377;
            {offerPrice}
          </span>
          {offerPrice !== packagePrice && (
            <span className={styles.bottomNav__left__price__mainPrice}>
              &#8377;
              {packagePrice}
            </span>
          )}
        </div>
        {productDiscount(details) > 0 && (
          <p className={styles.bottomNav__left__discount}>
            <span>{productDiscount(details)}% off</span>
            <br />
            for a limited period
          </p>
        )}
      </div>
      <div className={styles.bottomNav__right}>
        {/* <button className={styles.bottomNav__right__btn}>Add</button> */}
        <AddToCartBtn
          classNameProp={styles.bottomNav__right__btn}
          beforeAddedBtnText={"Add To Cart"}
          afterAddedBtnText={"View Cart"}
          packageDetails={details}
          actionAfterAdded={"checkout"}
          filtered={filtered}
          setUpgradeDetailDrawer={setUpgradeDetailDrawer}
        />
      </div>
    </div>
  );
};

export default BottomNav;
