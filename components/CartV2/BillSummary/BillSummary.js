import React from "react";
import { useSelector } from "react-redux";
import { useCart } from "../../../src/providers/cart";
import { getVIP } from "../../../src/slice/userSlice";
import styles from "./BillSummary.module.css";

const BillSummary = () => {

  const { cart, cartInfo, userInfo, collectionSlot, offer, subscriptionInCart } = useCart()
  const VIP = useSelector(getVIP)

  const getOfferDetails = () => {
    let offerDetails = {}
    if (offer.type === 'coupon') {
      offerDetails.message = "Coupon (" + cartInfo.coupon?.coupon?.code + ") Applied"
      offerDetails.amount = cartInfo.coupon.amount
      if (cartInfo.coupon.redcash)
        offerDetails.additional_message = "<em>₹" + cartInfo.coupon.redcash + "</em>" + " Redcash Cashback"
    }
    else if (offer.type === 'redcash' || offer.type === 'clubbed') {
      offerDetails.message = "Redcash Applied"
      offerDetails.amount = cartInfo.redcash.amount
    }
    else if (offer.type === 'referral') {
      offerDetails.message = "Referral Points Applied"
      offerDetails.amount = cartInfo.referral.amount
    }
    else if (offer.type === 'giftcard') {
      offerDetails.message = "Giftcard (" + cartInfo.giftcard?.giftcard?.code + ") Applied"
      offerDetails.amount = cartInfo.giftcard.amount
    }

    return offerDetails
  }

  return (
    <div id="bill__summary" className={styles.bill__summary__container}>
      <h2>Bill Summary</h2>
      <p style={{ marginTop: "0", fontSize: "12px" }}>Your bill will be sent your registered email ID</p>

      <div className={styles.bill__summary__items__wrapper}>
        <div className={styles.bill__summary__mono__item}>
          <div className={styles.bill__summary__mono__item__title}>
            {cartInfo.items} X items
          </div>

          <div className={styles.bill__summary__item__price}>
            <span className={styles.bill__summary__item__price__strike_through}>₹{cartInfo.packagePrice}</span>
            <h5>₹{cartInfo.offerPrice}</h5>
          </div>
        </div>

        {subscriptionInCart.status &&
          <div className={styles.bill__summary__mono__item}>
            <div className={styles.bill__summary__mono__item__title}>
              VIP Membership
            </div>

            <div className={styles.bill__summary__item__price}>
              <span>₹{subscriptionInCart.subscription.subscription_amount}</span>
            </div>
          </div>
        }

        <div className={styles.bill__summary__mono__item}>
          <div className={styles.bill__summary__mono__item__title}>
            Home Collection Charges
          </div>

          <div className={styles.bill__summary__item__price}>
            {collectionSlot ? (
              cartInfo.phleboCost ? (
                <span className={(VIP.VIP_Status && VIP.VIP_Bookings < 10) ? styles.bill__summary__item__price__strike_through : ""}>
                  ₹{collectionSlot.phlebo_cost}</span>
              ) : null
            ) : (
              null
            )}

            {(VIP.VIP_Status && VIP.VIP_Bookings < 10) || (cartInfo.phleboCost === 0) ? (
              <p>FREE</p>
            ) : null}
          </div>
        </div>

        {(VIP.VIP_Status && VIP.VIP_Bookings < 10) ? (
          <div className={styles.bill__summary__mono__item}>
            <div className={styles.bill__summary__mono__item__title}>
              VIP Discount
            </div>

            <div className={styles.bill__summary__item__price}>
              <p>- ₹{cartInfo.vipDiscount}</p>
            </div>
          </div>
        ) : null}

        {getOfferDetails().message &&
          <div className={styles.bill__summary__mono__item}>
            <div className={styles.bill__summary__mono__item__title}>
              <span>
                {getOfferDetails().message}
              </span>
              {getOfferDetails().additional_message &&
                <span className={styles.bill__summary__mono__item__subtitle} dangerouslySetInnerHTML={{
                  __html: getOfferDetails().additional_message
                }}></span>}
            </div>

            {getOfferDetails().amount ? (
              <div className={styles.bill__summary__item__price}>
                <p>- ₹{getOfferDetails().amount}</p>
              </div>
            ) : null}
          </div>
        }

        {offer.type === 'clubbed' &&
          <div className={styles.bill__summary__mono__item}>
            <div className={styles.bill__summary__mono__item__title}>
              Referral Applied
            </div>

            <div className={styles.bill__summary__item__price}>
              <p>- ₹{cartInfo.referral.amount}</p>
            </div>
          </div>
        }
      </div>

      <div
        className={`${styles.bill__summary__final__amount} ${styles.cardSubFooterHighlight}`}
      >
        <p>Amount to be paid</p>
        <span>₹{cartInfo.discountedPrice + cartInfo.subscriptionAmount}</span>
      </div>
      <span>*inclusive of all the taxes, fees and subject to availability</span>
    </div>
  );
}

export default BillSummary;
