import React, { useState, useEffect } from 'react';
import styles from "./membership.module.css";
import PlaneCrown from "../../../assets/svg/PlaneCrown.svg";
import RightArrow from "../../../assets/svg/RightArrow.svg";
import { useRouter } from 'next/router';
import MembershipSlider from './MembershipSlider';
import { PrefixApiBeta } from '../../../src/slice/PrefixApi';
import { useSelector, useDispatch } from 'react-redux';
import { getUserProfile } from '../../../src/slice/LoginPageSlice';
import { useCart } from '../../../src/providers/cart';

const MembershipSaving = ({ savingWithMembership }) => {
  const dispatch = useDispatch()
  const router = useRouter()
  const { cart } = useCart();
  
  const handleExploreBenefit = () => {
    handleExploreBenefitGtm()
    if (isMobile) {
      setIsOpen(true)
    }
    else {
      router.push('/subscription');
    }
  }

  const [isMobile, setIsMobile] = useState(true);
  useEffect(() => {
    window && window.screen.width > 480 && setIsMobile(false);
  }, [])

  const [isOpen, setIsOpen] = useState(false);

  // ---------------- FOR GTM EVENTS ----------------

  const getCompleteBookings = async () => {
    const userDetails = JSON.parse(localStorage?.getItem("user"));
    const token = userDetails?.token;
    const options = {
      headers: {
        Authorization: `Token ${token}`,
        "Content-Type": "application/json",
      },
    };
    const res = await fetch(`${PrefixApiBeta}core/bookings/customer?status=completed`, options);
    const data = await res.json();
    setCompleteBookingCount(data?.results?.length);
  }
  const getUpcommingBookings = async () => {
    const userDetails = JSON.parse(localStorage?.getItem("user"));
    const token = userDetails?.token;
    const options = {
      headers: {
        Authorization: `Token ${token}`,
        "Content-Type": "application/json",
      },
    };
    const res = await fetch(`${PrefixApiBeta}core/bookings/customer?status=upcoming`, options);
    const data = await res.json();
    setUpcommingBookingCount(data?.results?.length);
  }

  const [completeBookingCout, setCompleteBookingCount] = useState(0);
  const [upcommingBookingCount, setUpcommingBookingCount] = useState(0);

  const userDetails = useSelector((state) => state.loginPageSlice.userDetails);
  const [cartValue, setCartValue] = useState(0);
  const userProfile = useSelector((state) => state.loginPageSlice.useProfile)

  useEffect(() => {
    if (userDetails?.user) {
      !userProfile?.profile?.phonenumber && dispatch(getUserProfile({ token: userDetails.user.token }))
      getCompleteBookings()
      getUpcommingBookings()
    }
  }, [])

  useEffect(() => {
    if (cart?.length) {
      let tmpCumulativeOfferPrice = 0;
      if (cart && cart?.length) {
        cart.forEach((pack) => {
          tmpCumulativeOfferPrice +=
            pack?.product?.package?.package_city_prices?.offer_price ??
            pack?.product?.package?.offer_price;
        });
      }
      setCartValue(tmpCumulativeOfferPrice);
    }
  }, [cart])

  const handleExploreBenefitGtm = () => {
    gtag("event", "loyalty", {
      eventAction: "banner_tap",
      eventLabel: `${cartValue} | ${completeBookingCout > 0 || upcommingBookingCount > 0 ? "Repeat booking" : "First booking"}`,
      non_interaction: "FALSE",
    })
  }


  // ---------------- END FOR GTM EVENTS ------------

  return (
    <div className={styles.mainPremium}>
      <div className={styles.upperPremium}>
        <PlaneCrown style={{ fontSize: "4.5rem" }} />
        <div className={styles.rightUpperText}>
          <span className={styles.boldTextPremium}> You can save ₹{savingWithMembership} on this booking</span>
          <span className={styles.normalTextPremium} >with VIP Membership</span>
        </div>
      </div>
      <div className={styles.exploreBenefit}>
        <span onClick={handleExploreBenefit}>Explore Benefits </span> <RightArrow />
      </div>

      <MembershipSlider isOpen={isOpen} setIsOpen={setIsOpen} />
    </div>
  )
}

export default MembershipSaving