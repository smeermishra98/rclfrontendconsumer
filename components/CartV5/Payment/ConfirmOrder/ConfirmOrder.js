import { CircularProgress } from "@mui/material";
import TotalSavings from "../TotalSavings/TotalSavings";

import { useCart } from "../../../../src/providers/cart";
import { useRouter } from "next/router";

import { ripple } from "../../../../shared/utils";
import styles from "./ConfirmOrder.module.css";
import { useValidateCoupon } from "../../../../customHooks/index";

const ConfirmOrder = ({ paymentMode }) => {
  const router = useRouter();
  const {
    cart,
    cartInfo,
    bookingInitiated,
    createBooking,
    razorpayPayment,
    resetCart,
    isExpressSlot,
    collectionSlot,
    offer,
    isHardCopyAdded,
    editBookingData,
    diagnosticCharge
  } = useCart();
  const hardCopyCharges = isHardCopyAdded ? 150 : 0;

  const purchaseEvent = (bookingData) => {
    let itemsArr = cart.map((cartItem) => {
      if (cartItem?.members?.length) {
        return {
          item_id: cartItem?.product?.package?.id + "",
          item_name: cartItem?.product?.package?.name,
          coupon: bookingData?.amount?.redcash
            ? "REDCASH_APPLIED"
            : bookingData?.amount?.coupon_discount
            ? bookingData?.coupon_applied + ""
            : "",
          item_brand: "RedCliffe Labs",
          item_category: cartItem?.product?.package?.package_or_test,
          item_list_id: "cart_purchase",
          item_list_name: "Cart Purchase",
          price:
            (cartItem?.product?.package?.package_city_prices?.offer_price ||
              cartItem?.product?.package?.offer_price) *
            Math.ceil(
              cartItem?.members?.length /
                (cartItem?.product?.package?.no_patients || 1)
            ),
          quantity: Math.ceil(
            cartItem?.members?.length /
              (cartItem?.product?.package?.no_patients || 1)
          ),
        };
      }
      return null;
    });

    let filteredItems = itemsArr.filter((item) => !!item);
    const totalDiscount =
      (bookingData?.amount?.redcash || 0) +
      (bookingData?.amount?.coupon_discount || 0) +
      (bookingData?.amount?.subscription_discount_amount || 0);
    const len = filteredItems.length;
    filteredItems.forEach((item, index) => {
      item.index = index;
      item.discount =
        index === len - 1
          ? totalDiscount - Math.floor(totalDiscount / len) * index
          : Math.floor(totalDiscount / len);
    });

    //---------------------Gtag Purchase Event----------------------------
    gtag &&
      gtag("event", "purchase", {
        transaction_id: bookingData.pk + "",
        value: bookingData?.amount?.total_paid_amount,
        tax: bookingData?.amount?.subscription_amount || 0,
        shipping: bookingData?.amount?.phlebo_cost || 0,
        currency: "INR",
        coupon: bookingData?.amount?.subscription_discount_amount
          ? "VIP_APPLIED"
          : "",
        payment_method: paymentMode,
        items: filteredItems,
      });

    gtag &&
      gtag("event", "express_slot", {
        status: isExpressSlot(collectionSlot)
          ? 1
          : window.express_slot_selected
          ? -1
          : 0,
      });

    //---------------------Moengage Purchase Event----------------------------
    window?.Moengage?.track_event("purchase", {
      version: "v5",
      currency: "INR",
      value: bookingData?.amount?.total_paid_amount,
      transaction_id: bookingData?.pk,
      items: filteredItems,
    });
  };

  const redirectToConfirmationPage = (bookingId, status) => {
    useValidateCoupon();
    // setTimeout(() => {
      // window.location.replace(process.env.BASE_URL);
      // window.history.replaceState(null, '', process.env.BASE_URL)
      // window.history.go(-3);
      router.replace({
        pathname: `/confirmed`,
        query: {
          bookingId: bookingId,
          paymentStatus: status,
          bookingEdited : editBookingData ? true : false,
        },
      });

      setTimeout(() => {
        resetCart();
      }, 1500);
    // }, 2000)
  };

  const payableAndPaidAmountDiff = () => {
    let amountPaid = editBookingData?.amountPaid - (editBookingData?.redcashUsed ?? 0);
    if (amountPaid > 0) {
      return (
        cartInfo?.discountedPrice +
        cartInfo?.subscriptionAmount +
        (cartInfo?.coupon?.coupon?.collection_charge ?? 0) +
        hardCopyCharges + diagnosticCharge - amountPaid
      )
    } else {
      return (
        cartInfo?.discountedPrice +
        cartInfo?.subscriptionAmount +
        (cartInfo?.coupon?.coupon?.collection_charge ?? 0) +
        hardCopyCharges + diagnosticCharge
      )
    }
  };
  
  const getRefundAmount = (bookingDetails) => {
    const paidAmount = bookingDetails?.amount?.paid_amount-bookingDetails?.amount?.redcash;
    const bookingAmount =
      bookingDetails?.amount?.total_amount +
      bookingDetails?.amount?.subscription_amount +
      bookingDetails?.amount?.phlebo_cost -
      (bookingDetails?.amount?.subscription_discount_amount +
        bookingDetails?.amount?.coupon_discount +
        bookingDetails?.amount?.giftcard +
        bookingDetails?.amount?.redcash +
        bookingDetails?.amount?.referral);
    return paidAmount - bookingAmount;
  };

  const confirmOrderHandler = async (e) => {
    ripple(e, 250);

    const bookingRes = await createBooking();
    if (bookingRes?.pk) {
      purchaseEvent(bookingRes);
      if (paymentMode === "online" && bookingRes?.amount?.receivable_amount > 0) {
        try {
          let razorpayPaymentRes = await razorpayPayment(bookingRes, "cart");
          // console.log("razorpayPaymentRes", razorpayPaymentRes);
          if (razorpayPaymentRes.status)
            redirectToConfirmationPage(bookingRes?.pk, "success");
          else
            redirectToConfirmationPage(
              bookingRes?.pk,
              bookingRes?.amount?.paid_amount ? "partial" : "failed"
            );
        } catch (err) {
          console.log("catch error", err);
          // alert(err)
          redirectToConfirmationPage(
            bookingRes?.pk,
            bookingRes?.amount?.paid_amount ? "partial" : "failed"
          );
        }
      } else {
        if (bookingRes?.amount?.receivable_amount == 0) {
          redirectToConfirmationPage(
            bookingRes?.pk,
            getRefundAmount(bookingRes) > 0 ? "refund" : "success"
          );
        } else {
          redirectToConfirmationPage(
            bookingRes?.pk,
            bookingRes?.amount?.paid_amount ? "partial" : "pending"
          );
        }
      }
    }
  };

  return (
    <div className={styles.savingsAndConfirm}>
      <TotalSavings />
      <div className={styles.confirm}>
        <div className={styles.total}>
          {payableAndPaidAmountDiff() !== 0 ?
            (
              <>
                <p>
                  {payableAndPaidAmountDiff() < 0
                    ? "Amount to be refunded"
                    : "Grand Total"}
                </p>
                <span>₹{Math.abs(payableAndPaidAmountDiff())}</span>
              </>
            ) : (   
                <>
                  <p>
                    Grand Total
                  </p>
                  <span>₹ 0</span>
                </>
            )
          } 
        </div>

        <button
          id="cart-v5-confirm-order-button"
          className={styles.confirmBtn}
          onClick={confirmOrderHandler}
          disabled={bookingInitiated}
        >
          {bookingInitiated ? (
            <CircularProgress
              style={{ color: "white" }}
              thickness={5}
              size={20}
            />
          ) : (payableAndPaidAmountDiff() > 0 && paymentMode === 'online') ? (
            "Confirm & Pay"
          ) : (
            "Confirm"
          )}
        </button>
      </div>
    </div>
  );
};

export default ConfirmOrder;
