import moment from 'moment';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import useRazorpay from "react-razorpay";
import { useDispatch } from 'react-redux';
import AddressSvg from "../../assets/svg/addressLocation.svg";
import CalenderSvg from "../../assets/svg/Calendar.svg";
import CautionSvg from "../../assets/svg/caution.svg";
import PlaneGreenTick from "../../assets/svg/planeGreenTick.svg";
import LoaderIcon from "../../assets/svg/rolling-1s-25px.svg";
import { paymentUpdate } from '../../src/slice/LoginPageSlice';
import { razorKeyNumber } from '../../src/slice/PrefixApi';
import styles from "./bookingConfirmed.module.css";

const BookingDetails = ({ bookingDetails, paymentStatus, bookingCount, isOldUser }) => {
  const [razorPayLoading, setRazorpayLoading] = useState(false);
  const Razorpay = useRazorpay();
  const dispatch = useDispatch();
  const router = useRouter();

  function getDayInString(day) {
    let dayInString;
    if (day === 1) dayInString = 'Mon'
    else if (day === 2) dayInString = 'Tue'
    else if (day === 3) dayInString = 'Wed'
    else if (day === 4) dayInString = 'Thu'
    else if (day === 5) dayInString = 'Fri'
    else if (day === 6) dayInString = 'Sat'
    else dayInString = 'Sun'
    return dayInString
  };

  const handleRazorPayClick = () => {
    payNowGtm()
    if (bookingDetails?.orderid) {
      setRazorpayLoading(true);
      var options = {
        // key: razorKey,
        key: razorKeyNumber,
        order_id: bookingDetails.orderid,
        image:
        "https://staticcdn.redcliffelabs.com/media/gallary-file/None/965cb1f6-bbce-435f-bd1f-b665e0116e91.webp",
        currency: "INR",
        amount: bookingDetails.amount.receivable_amount * 100,
        currency: "INR",
        name: "Redcliffe Labs",
        description: `Credit Towards ${bookingDetails?.customer_name}`,
        prefill: {
          name: bookingDetails?.customer_name,
          email: bookingDetails?.customer_email,
          contact: bookingDetails?.customer_phonenumber,
        },
        notes: {
          bookingid: bookingDetails?.pk,
          link_type: "web",
        },
        theme: {
          color: "#0a406b",
        },
        handler: function (res) {
          const userDetails = JSON.parse(localStorage.getItem("user"));
          const token = userDetails && userDetails?.token;
          const data = {
            token: token,
            body: {
              paymentid: res?.razorpay_payment_id,
              bookingid: bookingDetails?.pk,
            },
          };
          dispatch(paymentUpdate(data));
          setRazorpayLoading(false);
          router.replace({
            pathname: `/confirmed`,
            query: {
              bookingId: bookingDetails?.pk,
              paymentStatus: "success",
            },
          });
        },
        modal: {
          ondismiss: function () {
            setRazorpayLoading(false);
            router.replace({
              pathname: `/confirmed`,
              query: {
                bookingId: bookingDetails?.pk,
                paymentStatus: "failed",
              },
            });
          },
        },
      };

      var rzp1 = new Razorpay(options);
      rzp1.open();
    }
  };

  const payNowGtm = () => {
    if(window && window !== undefined) {
      window.dataLayer = window.dataLayer || [];
      window.gtag("event", "order_confirmation_pay_now_tap", {       amount_of_cart: bookingDetails?.amount.total_paid_amount,
        number_of_packages: bookingCount,
        user: isOldUser ? "repeat_user" : "new_user"
      })
      if(window.Moengage){
        Moengage.track_event("rcl_order_confirmation_pay_now_tap", {
          amount_of_cart: bookingDetails?.amount.total_paid_amount,
          number_of_packages: bookingCount,
          user: isOldUser ? "repeat_user" : "new_user"
        });
      }
    }
  }

  return (
    <div className={styles.orderSummeryMain}>
      <PlaneGreenTick className={styles.greenTick} />
      <h3>Booking ID : {bookingDetails.pk}</h3>
      <span className={styles.infoPara}>Details will be sent on your registered phone number</span>
      <div className={styles.bookingInfoDiv}>
        <div className={styles.svgDiv}>
          <CalenderSvg />
        </div>
        <div className={styles.bookingInfoDetails}>
          <span className={styles.bookingInfoTitle}>Date & Time</span>
          <span>{bookingDetails?.collection_slot?.start_time1hr} - {bookingDetails?.collection_slot?.end_time1hr} ({getDayInString(new Date(bookingDetails?.collection_date).getDay())}), {moment(bookingDetails?.collection_date).format('Do MMM YY')}</span>
        </div>
      </div>
      <div className={styles.bookingInfoDiv}>
        <div className={styles.svgDiv}>
          <AddressSvg />
        </div>
        <div className={styles.bookingInfoDetails}>
          <span className={styles.bookingInfoTitle}>Collection Address</span>
          <span>{`${bookingDetails?.customer_address}, ${bookingDetails?.address_line2}, ${bookingDetails?.customer_landmark}`}</span>
        </div>
      </div>
      {
          paymentStatus === "pending" ?
          <span className={styles.paymentStatus}> <CautionSvg /> Payment Pending</span> :
          paymentStatus === "success" ? <span className={styles.paymentDoneStatus}> Payment Done ₹{bookingDetails?.amount?.total_paid_amount} </span> : null
      }
      {
        paymentStatus === "failed" ? <>
        <span className={styles.paymentStatus}> <CautionSvg /> Payment Failed</span>
        <span className={styles.paymentFailInfo}>If amount was deducted from your account it'll be refunded in 5-7 days</span> </>
        : null
      }
      {
         paymentStatus === "pending" || paymentStatus === "failed" ?
          <button onClick={() => {
            !razorPayLoading && handleRazorPayClick()
          }} className={styles.payNowbtn}>{ razorPayLoading ? <LoaderIcon /> : `Pay Now ₹${bookingDetails?.amount?.receivable_amount}`}</button> : null
      }
    </div>
  )
}

export default BookingDetails