import { useRouter } from "next/router"
import React from "react"
import { useSelector } from "react-redux"
import TickGreenIcon from "../../../assets/svg/tick-green.svg"
import * as packageCardStyles from "./PackageCard.module.css"

const PackageCard = ({ name, price, offerPrice, isAddedInCart, slug, testsIncluded, handleAccordionClose }) => {
  const router = useRouter();
  const city = useSelector((state) => state.city.citySelect);

  const handleBookClick = (slug) => {
    // handleAccordionClose && (handleAccordionClose)();
    router.push(`/${slug}${city ? "-" + city.toLowerCase() : ""}`)
    // setTimeout(() => {
    //   router.push(`/${slug}${city ? "-" + city.toLowerCase() : ""}`)
    // }, 500)
  }

  const handleAddToCartClick = () => {
    if (isAddedInCart)
      return;
    // handleAccordionClose && (handleAccordionClose)();
    router.push(`/${slug}${city ? "-" + city.toLowerCase() : ""}`)
    // setTimeout(() => {
    //   router.push(`/${slug}${city ? "-" + city.toLowerCase() : ""}`)
    // }, 500)
  }

  return (
    <div className={packageCardStyles.packageCard}>
      <div className={packageCardStyles.packageCardTop} onClick={() => handleBookClick(slug)}>
        <span className={packageCardStyles.packageCardName}>
          {name}
        </span>
      </div>

      <div className={packageCardStyles.packageCardUsps} onClick={() => handleBookClick(slug)}>
        <span className={packageCardStyles.packageCardUsp}>
          <TickGreenIcon className={packageCardStyles.packageCardUspIcon} />
          <span className={packageCardStyles.packageCardUspText}>Total no.of {testsIncluded > 1 ? "Tests" : "Test"} - {testsIncluded}</span>
        </span>
        <span className={packageCardStyles.packageCardUsp}>
          <TickGreenIcon className={packageCardStyles.packageCardUspIcon} />
          <span className={packageCardStyles.packageCardUspText}>Quick Turn Around Time</span>
        </span>
        <span className={packageCardStyles.packageCardUsp}>
          <TickGreenIcon className={packageCardStyles.packageCardUspIcon} />
          <span className={packageCardStyles.packageCardUspText}>Reporting as per NABL ISO guidelines</span>
        </span>
      </div>

      <div className={packageCardStyles.packageCardPriceDiv} onClick={() => handleBookClick(slug)}>
        <span className={packageCardStyles.packageCardOffer}>
          Offer Price:
        </span>
        <span className={packageCardStyles.packageCardOfferPrice}>
          ₹{offerPrice}
        </span>
        <span className={packageCardStyles.packageCardPrice}>
          ₹{price}
        </span>
      </div>

      <div className={packageCardStyles.packageCardBookAdd} onClick={() => handleBookClick(slug)}>
        <span className={packageCardStyles.packageCardBook}>
          Book Now
        </span>{" "}
        {/* <div
          className={
            isAddedInCart
              ? `${packageCardStyles.packageCardCart} ${packageCardStyles.packageCardInCart}`
              : packageCardStyles.packageCardCart
          }
          onClick={handleAddToCartClick}
        >
          {
            isAddedInCart
              ? <CartIconFilled className={packageCardStyles.packageCardCartIcon} />
              : <CartIcon className={packageCardStyles.packageCardCartIcon} />
          }
        </div> */}
      </div>
    </div >
  )
}

export default PackageCard;