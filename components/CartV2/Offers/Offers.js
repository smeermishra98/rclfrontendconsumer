import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useCart } from "../../../src/providers/cart";
import { selectUserDetails } from "../../../src/slice/LoginPageSlice";
import Coupon from "./Coupon";
import Giftcard from "./Giftcard";
import styles from "./Offers.module.css";
import Redcash from "./Redcash";
import Referral from "./Referral";

function Offers() {

  const { userInfo, fetchUserInfo } = useCart();
  const userDetails = useSelector(selectUserDetails)

  useEffect(() => {
    if (userDetails?.user?.token && !(userInfo.redcash.loaded || userInfo.referral.loaded)) {
      fetchUserInfo()
    }
  }, [])

  return (
    <div className={styles.cart__offers__wrapper}>
      <h4>Offers</h4>
      <p>Get the most of our offers</p>

      <div className={styles.offers__section__container}>
        <Coupon />
        <Redcash />
        <Referral />
        <Giftcard />
      </div>
    </div>
  );
}

export default Offers;
