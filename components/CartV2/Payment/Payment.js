import { CircularProgress } from "@mui/material";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import RazorPayLogo from "../../../assets/svg/razorpay-logo-blue.svg";
import { isMobile, ripple } from "../../../shared/utils";
import { useCart } from "../../../src/providers/cart";
import { selectUserDetails, setloginSliderstate } from "../../../src/slice/LoginPageSlice";
import { getVIP, selectSelectedAddress } from "../../../src/slice/userSlice";
import TotalSavings from "../TotalSavings/TotalSavings";
import styles from "./Payment.module.css";

const Payment = () => {

  const router = useRouter();
  const dispatch = useDispatch()
  const { cartInfo, validateDataForBooking, createBooking, razorpayPayment, resetCart, bookingInitiated } = useCart()

  const [paymentMode, setPaymentMode] = useState("online");

  const VIP = useSelector(getVIP)
  const useProfile = useSelector((state) => state.loginPageSlice.useProfile);
  const selectedAddress = useSelector(selectSelectedAddress)
  const userDetails = useSelector(selectUserDetails)

  const paymentLabelClickHandler = (e) => {
    ripple(e, 250, 'rgb(235, 241, 247)')
  }

  const paymentModehandler = (e) => {
    document.getElementById(`payment-label-${e.target.value}`).click()
    setPaymentMode(e.target.value)
  }

  const redirectToConfirmationPage = (bookingId, status) => {
    resetCart();
    // setTimeout(() => {
    // window.location.replace(process.env.BASE_URL);
    // window.history.replaceState(null, '', process.env.BASE_URL)
    router.replace({
      pathname: `/confirmed`,
      query: {
        bookingId: bookingId,
        paymentStatus: status,
      },
    });
    // }, 2000)
  }

  const confirmOrderHandler = async (e) => {
    ripple(e, 250);

    if (!userDetails?.user?.token) {
      dispatch(setloginSliderstate(true))
      return;
    }

    if (!validateDataForBooking())
      return;

    const bookingRes = await createBooking();
    if (bookingRes?.pk) {
      if (paymentMode === 'online' && bookingRes?.amount?.receivable_amount) {
        try {
          let razorpayPaymentRes = await razorpayPayment(bookingRes, "cart")
          // console.log("razorpayPaymentRes", razorpayPaymentRes);
          if (razorpayPaymentRes.status)
            redirectToConfirmationPage(bookingRes?.pk, "success")
          else
            redirectToConfirmationPage(bookingRes?.pk, "failed")
        } catch (err) {
          console.log("catch error", err);
          alert(err.message)
        }
      } else {
        if (bookingRes?.amount?.receivable_amount == 0)
          redirectToConfirmationPage(bookingRes?.pk, "success")
        else
          redirectToConfirmationPage(bookingRes?.pk, "pending")
      }
    }
  }

  return (
    <div className={styles.payment__container__parent}>
      {!isMobile() && (VIP.VIP_Status && (VIP.VIP_Bookings < 10)) ? (
        <TotalSavings />
      ) : null}

      {userDetails?.user?.token &&
        cartInfo.discountedPrice + cartInfo.subscriptionAmount ? (
        <div
          className={styles.payment__container}
          style={{
            marginBottom:
              isMobile()
                ? "20px" //(VIP.VIP_Status && (VIP.VIP_Bookings < 10)) ? "140px" : "90px"
                : "25px"
          }}
        >
          <h2>Payment</h2>
          <p>Select Payment Options</p>

          <div className={styles.payment__modes__wrapper}>
            <label
              className={styles.payment__mode}
              style={{
                backgroundColor: paymentMode === "online" ? "#EBF1F7" : "#fff",
                border: paymentMode !== "online" ? "1px solid #E1EBED" : "1px solid #EBF1F7",
              }}
              id="payment-label-online"
              onClick={paymentLabelClickHandler}
            >
              <div className={styles.payment__mode__razorpay}>
                <p>Pay Online</p>
                <RazorPayLogo width={"100px"} height={"21px"} />
              </div>
              <div className={styles.payment__radio__wrapper}>
                <input
                  type="radio"
                  name="payment"
                  value="online"
                  onChange={paymentModehandler}
                  checked={paymentMode === 'online'}
                />
                <span
                  style={{
                    backgroundColor:
                      paymentMode === "online" ? "#31ccb0" : "transparent",
                  }}
                ></span>
              </div>
            </label>

            <label
              className={styles.payment__mode}
              style={{
                backgroundColor: paymentMode === "cash" ? "#EBF1F7" : "#fff",
                border: paymentMode !== "cash" ? "1px solid #E1EBED" : "1px solid #EBF1F7",
              }}
              id="payment-label-cash"
              onClick={paymentLabelClickHandler}
            >
              <p>Cash/Card on Sample Pickup</p>

              <div className={styles.payment__radio__wrapper}>
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  onChange={paymentModehandler}
                  checked={paymentMode === 'cash'}
                />
                <span
                  style={{
                    backgroundColor:
                      paymentMode === "cash" ? "#31ccb0" : "transparent",
                  }}
                ></span>
              </div>
            </label>
          </div>
        </div>
      ) : null}

      <button
        id="desktop-confirm-order-button"
        className={styles.payment__confirm__order__desktop__btn}
        onClick={confirmOrderHandler}
        disabled={bookingInitiated}
        style={{
          backgroundColor: userDetails?.user?.token ? "#E00646" : "#A2A2A2"
        }}
      >
        {bookingInitiated ? <CircularProgress style={{ color: "white" }} thickness={5} size={20} /> : "Confirm Order"}
      </button>
    </div>
  );
}

export default Payment;
