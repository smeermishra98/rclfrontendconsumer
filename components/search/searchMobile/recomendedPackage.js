import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { SingleAddtocart } from "../../src/slice/BookingSlice";
import { FaChevronDown } from "react-icons/fa";
import CircleIcon from "@mui/icons-material/Circle";
// import { CircularProgress } from "@mui/material";
import AddToCart from "../../addToCartButton/addToCart";
import PackageDetailsDrawer from "../../packageDetailsDrawer/packageDetailsDrawer";
import styles from "./searchPackageCard.module.css";

const SearchPackageCard = ({ packDetails, isInCart, name, banner }) => {
  const [showPackageDetailsDrawer, setShowPackageDetailsDrawer] =
    useState(false);

  const isRecommendedPackage = () => {
    if (packDetails?.name === "Your Special Package") return true;
  };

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
      <div className={styles.packageCard}>
        <div className={styles.packageCardLeft}>
          <div
            className={styles.packageNameArrow}
            onClick={() => setShowPackageDetailsDrawer(true)}
          >
            <span className={styles.packageName}>{name}</span>
            <FaChevronDown
              fontSize="1.5rem"
              className={styles.packageDownArrow}
              style={{ cursor: "pointer" }}
            />
          </div>
          <div className={styles.packageTests}>
            Test&nbsp;
            <CircleIcon className={styles.dot} />
            <span className={styles.packageTestsCount}>
              &nbsp;Includes{" "}
              {packDetails?.parameter +
                (packDetails?.parameter === 1 ? " Parameter" : " Parameters")}
            </span>
          </div>

          <span
            className={`${styles.packageBookedTimes} ${styles.packageBookedTimesHighlight}`}
          >
            {banner}
          </span>
        </div>

        <div className={styles.packageCardRight}>
          <span className={styles.packagePrice}>
            &#8377;
            {packDetails?.package_city_prices?.package_price ??
              packDetails?.package_price}
          </span>
          <span className={styles.packageOfferPrice}>
            &#8377;
            {packDetails?.package_city_prices?.offer_price ??
              packDetails?.offer_price}
          </span>

          <AddToCart packDetails={packDetails} isInCart={isInCart} />
        </div>
      </div>
      <PackageDetailsDrawer
        showPackageDetailsDrawer={showPackageDetailsDrawer}
        setShowPackageDetailsDrawer={setShowPackageDetailsDrawer}
        packageDetails={packDetails}
        showAdd={true}
        isInCart={isInCart}
        name={name}
      />
    </>
  );
};

export default SearchPackageCard;
