import { useCart } from "../../../src/providers/cart";
import TotalSavingsVIPIcon from "../../../assets/svg/total-savings-with-vip.svg"
import styles from "./TotalSavings.module.css"

const TotalSavings = () => {
  const { cartInfo } = useCart();

  const getTotalSavings = () => {
    let savings = 0
    savings = cartInfo.redcash.amount + cartInfo.referral.amount + cartInfo.coupon.amount + cartInfo.giftcard.amount
    savings += (cartInfo.vipDiscount + cartInfo.vipPhleboCostDiscount)
    return savings
  }

  return (
    <div className={styles.savings__cont}>
      <TotalSavingsVIPIcon className={styles.savings__VIP__icon} />
      <div className={styles.savings__amount__cont}>
        <span className={styles.savings__amount}>
          <em>₹{getTotalSavings()}</em> total Savings on this booking
        </span>
        {/* <span className={styles.savings__text}>
          with your Membership benefits
        </span> */}
      </div>
    </div>
  )
}

export default TotalSavings;