import ReviewBooking from "./ReviewBooking/ReviewBooking";
import Offers from "./Offers/Offers";
import PriceDetails from "./PriceDetails/PriceDetails";
import Membership from "./Membership/Membership";
import PaymentOptions from "./PaymentOptions/PaymentOptions";
// import ConfirmOrder from "./ConfirmOrder/ConfirmOrder";

import { useEffect } from "react";
import { useCart } from "../../../src/providers/cart";
import { useDeviceType, useLoggedIn } from "../../../customHooks";
import HardCopy from './HardCopy/HardCopy'
import styles from "./Payment.module.css";

const Payment = ({
  currentStep,
  setCartErrorMessage,
  paymentMode,
  setPaymentMode,
}) => {
  const isLoggedIn = useLoggedIn();
  const deviceType = useDeviceType();
  const { fetchUserInfo, fetchCoupons, applyCoupon, addRemoveSubscription } =
    useCart();

  useEffect(() => {
    if (isLoggedIn) {
      fetchCoupons();
      fetchUserInfo();
    }
    return () => {
      if (isLoggedIn) {
        applyCoupon(null);
        addRemoveSubscription(null);
        setPaymentMode("cash");
      }
    };
  }, [isLoggedIn]);

  return (
    <div>
      {currentStep === 3 && (
        <div className={styles.cont}>
          <ReviewBooking />
          <Offers setCartErrorMessage={setCartErrorMessage} />
          {deviceType === "mobile" && <PriceDetails />}
          <Membership />
          <HardCopy/>
          <PaymentOptions
            paymentMode={paymentMode}
            setPaymentMode={setPaymentMode}
          />
          {/* <ConfirmOrder paymentMode={paymentMode} /> */}
        </div>
      )}
    </div>
  );
};

export default Payment;
