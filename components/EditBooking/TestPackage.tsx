import React from "react";

import styles from "./edit.module.scss";

type TestPackageProps = {
    packageItem: any;
    className?: string;
    onClick?: () => void;
  };

const TestPackage = ({ packageItem, className, onClick }: TestPackageProps) => {
    const showOfferPrice = (packageItem?.package_city_prices?.package_price ||
      packageItem?.package_price) !== (packageItem?.package_city_prices?.offer_price ||packageItem?.offer_price)

    return (
      <div className={`${styles.edit__tests__member__packages__item} ${className ? className : ""}`} >
        <h3 onClick={onClick}>{packageItem.name}</h3>
        <div className={styles.edit__tests__member__packages__item__price}>
          {showOfferPrice && <span>
            ₹
            {packageItem?.package_city_prices?.package_price ||
              packageItem?.package_price}
          </span>}
          <p>
            ₹
            {packageItem?.package_city_prices?.offer_price ||
              packageItem?.offer_price}
          </p>
        </div>
      </div>
    );
  };

  export default TestPackage;