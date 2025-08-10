import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { CircularProgress } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ripple } from "../../../shared/utils";
import { RED_MOBILE_BILL_SUMMARY } from "../../../shared/variables";
import { useCart } from "../../../src/providers/cart";
import { selectUserDetails, setloginSliderstate } from "../../../src/slice/LoginPageSlice";
import { getVIP } from "../../../src/slice/userSlice";
import TotalSavings from "../TotalSavings/TotalSavings";
import styles from "./BottomBar.module.css";

const CartBottomBar = () => {
  const dispatch = useDispatch()

  const { cartInfo, bookingInitiated } = useCart()
  const [isBillSummaryInViewport, setIsBillSummaryInViewport] = useState(false);

  const VIP = useSelector(getVIP)
  const userDetails = useSelector(selectUserDetails)

  // const isBillSummaryInViewPort = () => {
  //   let ele = document.getElementById('bill__summary')
  //   if (ele) {
  //     let rect = ele.getBoundingClientRect()
  //     if (rect.top > 0 && rect.bottom <= (window.innerHeight || document.documentElement.clientHeight)) {
  //       return true
  //     }
  //   }
  //   return false;
  // }

  const detailedBillClickHandler = (e) => {
    ripple(e, 250)
    let ele = document.getElementById('bill__summary')
    if (ele) {
      if (!isBillSummaryInViewport) {
        ele.scrollIntoView({
          behavior: 'smooth',
          block: "center",
          inline: "center"
        })
      }

      ele.classList.add(styles.bill__summary__highlight)
      setTimeout(() => {
        ele.classList.remove(styles.bill__summary__highlight)
      }, [2500])
    }
  }

  const mobileConfirmOrderHandler = (e) => {
    // ripple(e, 250);
    if (!userDetails?.user?.token) {
      dispatch(setloginSliderstate(true));
      return;
    }

    let ele = document.getElementById("desktop-confirm-order-button")
    if (ele) {
      ele.click()
    }
  }

  useEffect(() => {
    let ele = document.getElementById('bill__summary');
    if (ele && !RED_MOBILE_BILL_SUMMARY.isObserverInit) {
      RED_MOBILE_BILL_SUMMARY.observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.intersectionRatio === 1) {
            setIsBillSummaryInViewport(true)
          } else {
            setIsBillSummaryInViewport(false)
          }
        })
      },
        {
          root: null,
          rootMargin: "0px 0px -80px 0px",
          // threshold: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9],
          threshold: 1,
        });
      RED_MOBILE_BILL_SUMMARY.observer.observe(ele)
      RED_MOBILE_BILL_SUMMARY.isObserverInit = true
    }

    return () => {
      RED_MOBILE_BILL_SUMMARY.observer?.disconnect();
      RED_MOBILE_BILL_SUMMARY.isObserverInit = false;
    }
  }, [])

  return (
    <div className={styles.bottom__bar__main__cont}>
      {VIP.VIP_Status && (VIP.VIP_Bookings < 10) && <TotalSavings />}

      <div className={styles.bottom__bar__payment__container}>
        <div className={styles.bottom__bar__left}>
          <h2>₹{cartInfo.discountedPrice + cartInfo.subscriptionAmount}</h2>
          <div onClick={detailedBillClickHandler}>
            VIEW DETAILED BILL
            {!isBillSummaryInViewport &&
              <KeyboardArrowDownIcon style={{ fontSize: "20px" }} />
            }
          </div>
        </div>
        <div className={styles.bottom__bar__right}>
          <button
            onClick={(e) => mobileConfirmOrderHandler(e)}
            disabled={bookingInitiated}
            style={{
              backgroundColor: userDetails?.user?.token ? "#E5184E" : "#A2A2A2"
            }}
          >
            {bookingInitiated ? (
              <CircularProgress size={15} thickness={7} style={{ color: "white" }} />
            ) : (
              "Confirm Order"
            )}</button>
        </div>
      </div>
    </div>
  );
}

export default CartBottomBar;
