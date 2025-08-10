import React, { useState, useEffect } from "react";
import styles from "./MembershipCard.module.css";
import { useCart } from "../../../src/providers/cart";
import {
  getVIP_Status,
  setVIP_Discount,
  setVIP_Status,
} from "../../../src/slice/userSlice";
import VIPMemberIcon from "../../../assets/svg/VIP-member-cart.svg";
import { IoIosArrowForward } from "react-icons/io";
// import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import { useDispatch, useSelector } from "react-redux";
import MembershipSlider from "../../homepage/membership/MembershipSlider";
import { ripple } from "../../../shared/utils";
import { PrefixApi } from "../../../src/slice/PrefixApi";

const MembershipCard = () => {
  const dispatch = useDispatch();

  const { cartInfo, addRemoveSubscription, subscriptionInCart } = useCart();
  const [openVIPBenifits, setOpenVIPBenifits] = useState(false);
  const VIP_Status = useSelector(getVIP_Status);
  const [membershipPlans, setMembershipPlans] = useState([]);

  const exploreClickHandler = (e) => {
    ripple(e, 250);
    setOpenVIPBenifits(true);

    gtag("event", "cart_vip_explore_benefits", {});
  };

  const onBuyMembership = (subscription) => {
    dispatch(setVIP_Status(true));
    dispatch(setVIP_Discount(subscription?.discount));
    // dispatch(setVIP_DiscountType(subscription.discount_type))
    addRemoveSubscription(subscription, true);
  };

  const subscriptionToggleHandler = () => {
    dispatch(setVIP_Status(!VIP_Status));
    addRemoveSubscription(membershipPlans, !subscriptionInCart.status);

    // GA on add or remove VIP
    if (!subscriptionInCart.status) {
      gtag("event", "vip_cart_add_button", {
        screen_name: "cart",
        button_click: true,
      });
    } else {
      gtag("event", "vip_cart_remove_button", {
        screen_name: "cart",
        button_click: true,
      });
    }
  };

  const getSubscriptionPlan = async () => {
    const response = await fetch(`${PrefixApi}auth/subscriptions/`);
    const data = await response.json();

    let subscriptionPlans =
      data?.results?.sort(
        (a, b) => a.subscription_amount - b.subscription_amount
      ) ?? [];
    setMembershipPlans(subscriptionPlans[0]);
  };

  useEffect(() => {
    getSubscriptionPlan();

    // GA Events for checking vip status
    gtag("event", "rcl_vip_membership_status", {
      screen_name: "cart",
      is_vip: VIP_Status === false ? 0 : 1,
    });
  }, []);

  const isTimesPrimeVIP = () => {
    if (typeof window !== 'undefined') {
      let allCookies = document.cookie;
      if (allCookies?.length > 0) {
        let cookieArr = allCookies.split(';')
        for (let i = 0; i < cookieArr.length; i++) {
          if (cookieArr[i].includes('times-prime=true'))
            return true
        }
      }
      return false
    }
    return false;
  }

  return (
    <>
      {(!isTimesPrimeVIP() && (!VIP_Status || subscriptionInCart?.subscription)) ? (
        <div className={styles.membership__card__container}>
          {/* <div className={styles.membership__card__upper__deck}>
            <div className={styles.membership__left__section}>
              <VIPMemberIcon style={{ fontSize: "4rem" }} />
            </div>
            <div className={styles.membership__right__section}>
              <h5>
                Save ₹{cartInfo.vipDiscount + cartInfo.vipPhleboCostDiscount} on
                this booking
              </h5>
              <p>with VIP membership</p>
            </div>
          </div>

          <div className={styles.membership__card__lower__deck}>
            Explore Benefits <IoIosArrowForward />
          </div> */}
          <div className={styles.membership__card__offerDetails}>
            <div className={styles.membership__card__priceHead}>
              <VIPMemberIcon style={{ fontSize: "2.5rem" }} />
              <p className={styles.membership__card__priceHeadText}>
                <span className={styles.membership__card__priceHeadText__aqua}>
                  Save ₹{cartInfo.vipDiscount + cartInfo.vipPhleboCostDiscount}
                </span>{" "}
                with VIP Membership
              </p>
            </div>
            <div className={styles.membership__card__offerDetails__body}>
              <div className={styles.membership__card__offerDetails__text}>
                <p className={styles.membership__card__offerDetails__heading}>
                  Additional 10% OFF
                </p>
                <p className={styles.membership__card__offerDetails__para}>
                  Get an additional 10% discount on top of all other benefits
                  and offers
                </p>
              </div>
              <div className={styles.membership__card__offerDetails__text}>
                <p className={styles.membership__card__offerDetails__heading}>
                  Free Prime Slots
                </p>
                <p className={styles.membership__card__offerDetails__para}>
                  Pay no extra charges for any timeslot for your bookings
                </p>
              </div>
              <div
                className={styles.membership__card__lower__deck}
                onClick={exploreClickHandler}
              >
                Know more{" "}
                <IoIosArrowForward
                  className={styles.membership__card__lower__deck__icon}
                />
              </div>
            </div>
          </div>
          <div className={styles.membership__card__footer}>
            <div className={styles.membership__card__footer__text}>
              <span className={styles.membership__card__footer__duration}>
                {Math.floor(membershipPlans?.timeperiod_days / 30)} months plan
                @
              </span>
              <span className={styles.membership__card__footer__offerPrice}>
                &#8377;{membershipPlans?.subscription_amount}
              </span>
              <span className={styles.membership__card__footer__mainPrice}>
                &#8377;{membershipPlans?.actual_amount}
              </span>
            </div>
            <div
              className={styles.membership__card__footer__button}
              onClick={subscriptionToggleHandler}
            >
              {!subscriptionInCart.status ? "ADD" : "REMOVE"}
            </div>
          </div>
        </div>
      ) : null}

      {/* {subscriptionInCart.subscription ? (
        <div className={styles.membership__purchase__container}>
          <div className={styles.membership__purchase__top}>
            <div className={styles.membership__purchase__icon__savings}>
              <TotalSavingsVIPIcon
                className={styles.membership__purchase__icon}
              />
              <span className={styles.membership__purchase__savings}>
                {subscriptionInCart.status ? "Saved " : "Save "}₹
                {cartInfo.vipDiscount + cartInfo.vipPhleboCostDiscount} on this
                booking
              </span>
            </div>
            <Checkbox
              checked={subscriptionInCart.status}
              onChange={subscriptionToggleHandler}
              sx={{
                color: "rgba(112, 112, 112, 1)",
                "&.Mui-checked": {
                  color: "rgba(49, 204, 176, 1)",
                },
                // padding: "0px",
                "& .MuiSvgIcon-root": { fontSize: 24 },
              }}
            />
          </div>
          <div className={styles.membership__purchase__bottom}>
            <div className={styles.membership__purchase__plan}>
              <span className={styles.membership__purchase__period}>
                {subscriptionInCart.status
                  ? (subscriptionInCart.subscription.timeperiod_days / 365) *
                      12 +
                    " Months Plan Added"
                  : "Add " +
                    (subscriptionInCart.subscription.timeperiod_days / 365) *
                      12 +
                    " Months Plan"}
              </span>
              <span
                className={styles.membership__purchase__benifits}
                onClick={exploreClickHandler}
              >
                Explore Benifits
                <IoIosArrowForward
                  className={styles.membership__purchase__forward_icon}
                />
              </span>
            </div>
            <div className={styles.membership__purchase__amounts}>
              <span className={styles.membership__purchase__actual__amount}>
                ₹{subscriptionInCart.subscription.subscription_amount * 5}
              </span>
              <span className={styles.membership__purchase__offer__amount}>
                ₹{subscriptionInCart.subscription.subscription_amount}
              </span>
            </div>
          </div>
        </div>
      ) : null} */}

      {/* {isMobile() ? ( */}
      <MembershipSlider
        isOpen={openVIPBenifits}
        setIsOpen={setOpenVIPBenifits}
        onBuyMembership={onBuyMembership}
        membershipPlans={membershipPlans}
      />
      {/* ) : ( */}
      {/* <MembershipModal
          isOpen={openVIPBenifits}
          setIsOpen={setOpenVIPBenifits}
          onBuyMembership={onBuyMembership}
        /> */}
      {/* )} */}
    </>
  );
};

export default MembershipCard;
