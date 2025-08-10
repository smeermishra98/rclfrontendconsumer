import { useState } from 'react'
import styles from './index.module.css'
function CartRightBar({ details, handleSubmit}) {
  const [coupnDis, setCoupn] = useState(0)
  var deliveryCharges = 0
  if (details?.length) {
    var sum = details.reduce((currentSum, nextObject) => {
      return (currentSum += nextObject?.package?.package_center_address_prices
        ? nextObject?.package?.package_center_address_prices?.package_price
        : nextObject?.package?.package_price)
    }, 0)
  }
  if (details?.length) {
    var offerSum = 0
    let numOfTrue = 0
    details.map((item) => {
      if (item?.package?.is_addon) {
        numOfTrue += 1
      }
    })

    if (details.length == numOfTrue) {

      offerSum = details.reduce((currentOfferSum, nextObject) => {
        currentOfferSum += nextObject?.package?.package_center_address_prices
          ? nextObject?.package?.package_center_address_prices?.offer_price
          : nextObject?.package?.offer_price
        console.log(
          nextObject?.package?.package_center_address_prices
            ? nextObject?.package?.package_center_address_prices?.offer_price
            : nextObject?.package?.offer_price,
          'Now only offer price',
        )
        return currentOfferSum
      }, 0)
    } else {

      offerSum = details.reduce((currentOfferSum, nextObject) => {
        if (nextObject?.package?.is_addon) {
          currentOfferSum += nextObject?.package?.addon_price
          console.log(
            nextObject?.package?.addon_price,
            ' Add on price package found',
          )
        } else if (!nextObject?.package?.is_addon) {
          currentOfferSum += nextObject?.package?.package_center_address_prices
            ? nextObject?.package?.package_center_address_prices?.offer_price
            : nextObject?.package?.offer_price
          console.log(
            nextObject?.package?.package_center_address_prices
              ? nextObject?.package?.package_center_address_prices?.offer_price
              : nextObject?.package?.offer_price,
            'Offer price/pack citywise package found',
          )
        }
        return currentOfferSum
      }, 0)
    }
  }
  if (details?.length) {
    var discountSum = sum - offerSum
    var discountPercent = Math.floor((discountSum / sum) * 100)
  }
  return (
    <div>
      <div className={styles.booking_Razordiv}>
        <div className={styles.topRazor}>
          <p>
            <span className={`${styles.textblueBold} ${styles.offerprice}`}>
              ₹{details !== '' ? offerSum : offerPrice && offerPrice}
            </span>
            &nbsp;{' '}
            <span className={styles.sellingPrice}>
              ₹{details !== '' ? sum : Mrp && Mrp}
            </span>
          </p>
          <span className={styles.btn_neon}>
            Get{' '}
            {details !== ''
              ? discountPercent
              : discountPercentage && discountPercentage}
            % OFF
          </span>
        </div>
        <div className={styles.borderBook} />
        <div className={styles.toogleBook}>
          <div className={styles.priceBreakParent}>
            <span>Offer Price</span>
            <div>{details !== '' ? offerSum : offerPrice && offerPrice}</div>
          </div>
          {coupnDis > 0 ? (
            <div className={styles.priceBreakParent}>
              <span className={styles.coupnSpan}>
                {localStorage.getItem('is_redcash_applied') == 'true'
                  ? 'Redcash'
                  : 'Coupon'}{' '}
                Applied
              </span>
              <div>
                <span>-₹{coupnDis}</span>
              </div>
            </div>
          ) : null}
          <div className={styles.borderBook} />

          <div
            className={styles.priceBreakParent}
            style={{
              fontWeight: ' 700',
              fontSize: '1.8rem',
              color: '#0a406b',
            }}
          >
            <span>Total Amount</span>
            <div>
              <span>
                ₹{' '}
                {details !== ''
                  ? offerSum + deliveryCharges - coupnDis
                  : finalPrice && finalPrice}
              </span>
            </div>
          </div>
        </div>

        <span className={styles.guidelines}>
          *inclusive of all the taxes, fees and subject to availability
        </span>
        <div className={styles.borderBook} />
      </div>

      <div className={styles.booking_RazordivM}>
        <p className={`${styles.textSecondary} ${styles.note}`}>
          YOU SAVED ₹{details !== '' && discountSum + coupnDis} ON THIS
          BOOKING!
        </p>
        <span className={styles.add_tocart} onClick={handleSubmit}>
          {details !== '' && discountSum ? 'PROCEED' : 'ADD TO CART'}
        </span>
      </div>
    </div>
  )
}
export default CartRightBar
