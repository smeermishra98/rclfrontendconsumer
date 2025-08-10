import { useCart } from "../../../../src/providers/cart";
import { useSelector } from "react-redux";

import { getVIP_Status,getVIP_Bookings } from "../../../../src/slice/userSlice";

import DiscountIcon from "../../../../assets/svg/discount.svg"
import styles from "./TotalSavings.module.css"

const TotalSavings = () => {
  const { cartInfo } = useCart();
  const VIP_Status = useSelector(getVIP_Status)
  const VIP_Bookings = useSelector(getVIP_Bookings);
  const getTotalSavings = () => {
    let savings = 0
    savings = cartInfo.redcash.amount + cartInfo.referral.amount + cartInfo.coupon.amount + cartInfo.giftcard.amount + cartInfo.memberShipDiscount.amount
    if (VIP_Status && (VIP_Bookings < 10))
      savings += (cartInfo.vipDiscount + cartInfo.vipPhleboCostDiscount)
    return savings
  }

  return (
    <>
      {getTotalSavings() ? (
        <div className={styles.savings}>
          <DiscountIcon />
          <em>You Saved ₹{getTotalSavings()}</em>
          <span>&nbsp;on this booking</span>
        </div>
      ) : null}
    </>
  )
}

export default TotalSavings;