import React, { useState } from "react"
// import { useDispatch, useSelector } from "react-redux";
// import { SingleAddtocart } from "../../src/slice/BookingSlice";
import { FaChevronDown } from "react-icons/fa";
// import { CircularProgress } from "@mui/material";
import AddToCart from "../../addToCartButton/addToCart";
import PackageDetailsDrawer from "../../packageDetailsDrawer/packageDetailsDrawer";
import { getBookedCount } from "../../../shared/utils";
import styles from "./searchPackageCard.module.css"


const SearchPackageCard = ({ packDetails, isInCart }) => {
  // const dispatch = useDispatch();
  const [showPackageDetailsDrawer, setShowPackageDetailsDrawer] = useState(false)

  const isRecommendedPackage = () => {
    if (packDetails?.name === "Your Special Package") //packDetails?.name?.match(/recommend/i)
      return true;
  }

  const isPopular = () => {
    let popular = false;
    if (packDetails?.category_for_web?.length)
      popular = packDetails.category_for_web.some(({ name }) => name === "Popular Packages")
    return !!popular;
  }

  const packageClickHandler = () => {
    let recentlyViewed = [];
    recentlyViewed = JSON.parse(localStorage.getItem("recentlyViewed")) ?? [];
    recentlyViewed = recentlyViewed.filter((pack) => pack.id !== packDetails.id)
    recentlyViewed.unshift(packDetails);
    recentlyViewed.slice(0, 4)
    localStorage.setItem("recentlyViewed", JSON.stringify(recentlyViewed));

    window.RED_RECENTLY_VIEWED = true;

    setShowPackageDetailsDrawer(true)
  }

  return (
    <>
      <div className={styles.packageCard}>
        <div className={styles.packageCardLeft}>
          <div className={styles.packageNameArrow} onClick={() => packageClickHandler()}>
            <span className={styles.packageName} dangerouslySetInnerHTML={{
              __html: packDetails?.highlight?.name? packDetails?.highlight?.name[0] : packDetails?.name
            }}>
            </span>
            <FaChevronDown fontSize="1.5rem" className={styles.packageDownArrow} />
          </div>
          <div className={styles.packageTests}>
            {/* {packDetails?.package_or_test === 'test'? "Test" : "Package"}&nbsp;
            <CircleIcon className={styles.dot} /> */}
            <span className={styles.packageTestsCount}>
              {packDetails?.parameter + (packDetails?.parameter === 1 ? " Parameter" : " Parameters")} 
              {packDetails?.package_or_test === 'package' && packDetails?.highlight?.["test.name"] &&
              <span dangerouslySetInnerHTML={{
                __html: `, Includes: ${packDetails?.highlight?.["test.name"][0]}`
              }}></span>}
              {packDetails?.package_or_test === 'test' && (packDetails?.highlight?.["also_known_as"] || packDetails?.highlight?.["alias_package.name"]) &&
              <span dangerouslySetInnerHTML={{
                __html: `, Also known as: ${packDetails?.highlight?.["also_known_as"]?.[0]?? packDetails?.highlight?.["alias_package.name"]?.[0]}`
              }}></span>}
            </span>
          </div>
          {isRecommendedPackage() ? (
            <span className={`${styles.packageBookedTimes} ${styles.packageBookedTimesHighlight}`}>
              Customized for you!
            </span>
          ) : (
            <span className={`${styles.packageBookedTimes} ${isPopular() ? styles.packageBookedTimesHighlight : ""}`}>
              Booked
              <span className={styles.packageBookedCount}>
                &nbsp;{getBookedCount(packDetails.id, packDetails?.bookings_count || 0, isPopular())}&nbsp;
              </span>
              times in last 7 days
            </span>
          )}
        </div>

        <div className={styles.packageCardRight}>
          <span className={styles.packagePrice} >&#8377;{packDetails?.package_city_prices?.package_price ?? packDetails?.package_price}</span>
          <span className={styles.packageOfferPrice} >&#8377;{packDetails?.package_city_prices?.offer_price ?? packDetails?.offer_price}</span>
          {/* <button
          disabled={SingleAddtocartState === "loading"}
          onClick={() => handleAddPackageToCart(packDetails)}
          className={`${styles.packageAdd} ${isInCart ? styles.packageAdded : ""}`}
        >
          {SingleAddtocartState === "loading"
            ? <CircularProgress />
            : isInCart ? "ADDED" : "ADD"
          }
        </button> */}
          <AddToCart packDetails={packDetails} isInCart={isInCart} />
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
  )
}

export default SearchPackageCard;