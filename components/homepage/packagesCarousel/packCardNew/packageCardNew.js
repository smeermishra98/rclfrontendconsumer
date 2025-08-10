import Image from "next/legacy/image";
import { useState } from "react";
import { getBookedCount } from "../../../../shared/utils";
import AddToCart from "../../../addToCartButton/addToCart";
import PackageDetailsDrawer from "../../../packageDetailsDrawer/packageDetailsDrawer";
import styles from "./packageCardNew.module.css";

const PackageCardNew = ({ packDetails, isInCart }) => {
  // declared states
  const [showPackageDetailsDrawer, setShowPackageDetailsDrawer] =
    useState(false);

  const isPopular = () => {
    let popular = false;
    if (packDetails?.category_for_web?.length)
      popular = packDetails.category_for_web.some(
        ({ name }) => name === "Popular Packages"
      );
    return !!popular;
  };

  return (
    <>
      <div className={styles.card}>
        <div
          className={styles.cardHead}
          onClick={() => setShowPackageDetailsDrawer(true)}
        >
          <h2 className={styles.cardHeading}>{packDetails?.name}</h2>
          <div className={styles.card_ArrowIcon}>
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/30ed01c1-6afb-4f0f-b09d-01536138a6df.svg"
              alt="arrow icon"
              width="23px"
              height="23px"
              style={{
                transform: "rotateZ(0deg)",
                cursor: "pointer",
              }}
            />
          </div>
        </div>
        <div className={styles.cardBody}>
          <p className={styles.cardBody_Params}>
            <span>Test • </span>Includes{" "}
            {packDetails?.parameter +
              (packDetails?.parameter === 1 ? " Parameter" : " Parameters")}
          </p>
          {(packDetails?.details || packDetails?.description) && (
            <p className={styles.cardBody_desp}>
              {packDetails?.details
                ? packDetails?.details
                : packDetails?.description}
            </p>
          )}
        </div>
        <div className={styles.cardFooter}>
          <div className={styles.cardMainFooter}>
            <div className={styles.cardPrice}>
              <span>
                &#8377;
                {packDetails?.package_city_prices?.package_price ??
                  packDetails?.package_price}
              </span>
              <p className={styles.cardMainPrice}>
                &#8377;
                {packDetails?.package_city_prices?.offer_price ??
                  packDetails?.offer_price}
              </p>
            </div>
            <AddToCart packDetails={packDetails} isInCart={isInCart} />
          </div>
          <div
            className={`${styles.cardSubFooter} ${
              isPopular() ? styles.cardSubFooterHighlight : ""
            }`}
          >
            Booked{" "}
            <span className={styles.packageCount}>
              {getBookedCount(
                packDetails.id,
                packDetails?.bookings_count || 0,
                isPopular()
              )}
            </span>{" "}
            times in last 7 days
          </div>
        </div>
      </div>
      <PackageDetailsDrawer
        showPackageDetailsDrawer={showPackageDetailsDrawer}
        setShowPackageDetailsDrawer={setShowPackageDetailsDrawer}
        packageDetails={packDetails}
        showAdd={true}
        isInCart={isInCart}
      />
    </>
  );
};

export default PackageCardNew;
