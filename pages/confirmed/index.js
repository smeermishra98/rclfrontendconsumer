/* eslint-disable react-hooks/rules-of-hooks */
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { default as BookingNew } from "components/BookingConfirmed/index.tsx";
import Loader from "../../components/Loader/Loader";
import { RED_SCREEN_SIZES } from "../../shared/variables";
import { getUserProfile } from "../../src/slice/LoginPageSlice";
import { PrefixApi } from "../../src/slice/PrefixApi";

const index = () => {
  const [bookingDetails, setBookingDetails] = useState({});
  const [paymentStatus, setPaymentStatus] = useState("");
  const [bookingId, setBookingId] = useState("");
  const router = useRouter();
  const dispatch = useDispatch();

  const fetchBookingDetails = async (bookingId) => {
    const userDta = JSON.parse(localStorage.getItem("user"));
    const token = userDta?.token;
    const data = await fetch(
      `${PrefixApi}booking/customer_booking/?booking_id=${bookingId}`,
      {
        headers: {
          Authorization: `Token ${token}`,
        },
      }
    );
    const response = await data.json();
    setBookingDetails(response?.results[0]);
    // Seng google conversion event
    if (window && window !== undefined) {
      window.gtag('event', 'conversion', {
        'send_to': 'AW-369432368/c56sCPmEycQYELCulLAB',
        'value': response?.results[0]?.amount?.total_amount,
        'currency': 'INR',
        'transaction_id': bookingId,
        'event_callback': () => {console.log("gtag conversion event sent")}
      });
    }
  };

  const [isVip, setIsVip] = useState(false);
  const [isCoupon, setIsCoupon] = useState(false);
  const [isRedCash, setIsRedCash] = useState(false);
  const [isGiftCard, setIsGiftCard] = useState(false);
  const [discountedAmount, setDiscountedAmount] = useState(0);

  useEffect(() => {
    if (router?.query?.paymentStatus && router?.query?.bookingId) {
      setPaymentStatus(router?.query?.paymentStatus);
      fetchBookingDetails(router?.query?.bookingId);

      const userDta = JSON.parse(localStorage.getItem("user"));
      const token = userDta?.token;
      setTimeout(() => {
        dispatch(getUserProfile({ token: token }));
      }, 2000);
    }
  }, [router]);

  useEffect(() => {
    if (bookingDetails?.pk) {
      if (bookingDetails?.amount?.subscription_discount_amount > 0)
        setIsVip(true);
      if (bookingDetails?.amount?.coupon_discount > 0) setIsCoupon(true);
      if (bookingDetails?.amount?.redcash > 0) setIsRedCash(true);
      if (bookingDetails?.amount?.giftcard > 0) setIsGiftCard(true);

      let link = document.getElementById("wappLink");
      let para = `https://wa.me/?text=Hey, %0aI have booked a test with Redcliffe Labs${
        isMobile ? " 💉" : ""
      } Here are my details - %0aDate: ${
        bookingDetails?.collection_date
      } %0aTime: ${bookingDetails?.slot_time?.slot} %0aBooking Id: ${
        bookingDetails?.pk
      } `;
      if (link) {
        link.href = para;
      }

      let count = 0;
      bookingDetails?.additional_members?.forEach((pack) => {
        count += pack.packages.length;
      });
      count += bookingDetails?.packages?.length;
      setBookingCount(count);

      const existUser = JSON.parse(
        localStorage.getItem("AlreadyExist") || "{}"
      );
      setIsOldUser(
        existUser?.already_exists || existUser?.payload?.already_exists || false
      );
    }
  }, [bookingDetails]);

  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    if (window && window.screen.width > RED_SCREEN_SIZES.XS_MAX_WIDTH) {
      setIsMobile(false);
    }
  }, []);

  const [isOldUser, setIsOldUser] = useState(false);

  //-------- ga4 ecommerce end---------

  const backToHomePage = () => {
    router.push("/");
  };

  let [bookingCount, setBookingCount] = useState(0);

  const [startTime] = useState(new Date().getTime());

  const checkOrderTapGtm = (endTime) => {
    const calculateTimeSpentSec = Math.floor((endTime - startTime) / 1000);
    if (window && window !== undefined) {
      dataLayer = window.dataLayer || [];
      gtag("event", "order_confirmation_checkorder_tap", {
        amount_of_cart: bookingDetails?.amount.total_paid_amount,
        number_of_packages: bookingCount,
        user: isOldUser ? "repeat_user" : "new_user",
        time_spent: calculateTimeSpentSec,
        payment_status: paymentStatus,
      });
      // Add Moengage event
      window.Moengage?.track_event("order_confirmation_checkOrder_tap", {
version: "v5",
        amount_of_cart: bookingDetails?.amount.total_paid_amount,
        number_of_packages: bookingCount,
        user: isOldUser ? "repeat_user" : "new_user",
        time_spent: calculateTimeSpentSec,
        payment_status: paymentStatus,
      });
    }
  };

  const supportTapGtm = (endTime) => {
    const calculateTimeSpentSec = Math.floor((endTime - startTime) / 1000);
    if (window && window !== undefined) {
      dataLayer = window.dataLayer || [];
      gtag("event", "order_confirmation_support_tap", {
        amount_of_cart: bookingDetails?.amount.total_paid_amount,
        number_of_packages: bookingCount,
        user: isOldUser ? "repeat_user" : "new_user",
        time_spent: calculateTimeSpentSec,
        payment_status: paymentStatus,
      });
      // Add Moengage event
      window.Moengage?.track_event("order_confirmation_Support_tap", {
version: "v5",
        amount_of_cart: bookingDetails?.amount.total_paid_amount,
        number_of_packages: bookingCount,
        user: isOldUser ? "repeat_user" : "new_user",
        time_spent: calculateTimeSpentSec,
        payment_status: paymentStatus,
      });
    }
  };

  const whatsAppTapGtm = (endTime) => {
    const calculateTimeSpentSec = Math.floor((endTime - startTime) / 1000);
    if (window && window !== undefined) {
      dataLayer = window.dataLayer || [];
      gtag("event", "order_confirmation_WA_tap", {
        amount_of_cart: bookingDetails?.amount.total_paid_amount,
        number_of_packages: bookingCount,
        user: isOldUser ? "repeat_user" : "new_user",
        time_spent: calculateTimeSpentSec,
        payment_status: paymentStatus,
      });
      // Add Moengage event
      window.Moengage?.track_event("order_confirmation_WA_tap", {
version: "v5",
        amount_of_cart: bookingDetails?.amount.total_paid_amount,
        number_of_packages: bookingCount,
        user: isOldUser ? "repeat_user" : "new_user",
        time_spent: calculateTimeSpentSec,
        payment_status: paymentStatus,
      });
    }
  };

  useEffect(() => {
    setDiscountedAmount(
      bookingDetails?.amount?.coupon_discount +
        bookingDetails?.amount?.giftcard +
        bookingDetails?.amount?.redcash +
        bookingDetails?.amount?.referral +
        bookingDetails?.amount?.subscription_discount_amount
    );
  }, [bookingDetails]);

  // console.log(bookingDetails, "bookingDetails");

  return !bookingDetails?.pk ? <Loader /> : <BookingNew bookingDetails={bookingDetails} />

  // return (
  //   <>
  //     {bookingDetails?.pk ? (
  //       <>
  //         {isMobile ? (
  //           <MobileTitleBar title="Order Confirmed" onBack={backToHomePage} />
  //         ) : (
  //           <DesktopHeader />
  //         )}
  //         <div className={styles.mainOrderConfirmed}>
  //           <BookingDetails
  //             bookingDetails={bookingDetails}
  //             paymentStatus={paymentStatus}
  //             bookingCount={bookingCount}
  //             isOldUser={isOldUser}
  //           />

  //           {discountedAmount > 0 && (
  //             <DisplaySaving
  //               medium=""
  //               savingAmount={discountedAmount}
  //               isVip={isVip}
  //             />
  //           )}

  //           {/* {isVip ? (
  //             <DisplaySaving
  //               medium="Membership benefits"
  //               savingAmount={
  //                 bookingDetails?.amount?.subscription_discount_amount
  //               }
  //             />
  //           ) : null}
  //           {isCoupon ? (
  //             <DisplaySaving
  //               medium="Coupon"
  //               savingAmount={bookingDetails?.amount?.coupon_discount}
  //             />
  //           ) : null}
  //           {isRedCash ? (
  //             <DisplaySaving
  //               medium="redcash"
  //               savingAmount={bookingDetails?.amount?.redcash}
  //             />
  //           ) : null}
  //           {isGiftCard ? (
  //             <DisplaySaving
  //               medium="giftcard"
  //               savingAmount={bookingDetails?.amount?.giftcard}
  //             />
  //           ) : null} */}
  //           <VerificationBooking
  //             bookingDetails={bookingDetails}
  //             bookingCount={bookingCount}
  //             isOldUser={isOldUser}
  //             startTime={startTime}
  //             paymentStatus={paymentStatus}
  //           />
  //           {bookingDetails?.additional_members?.length
  //             ? bookingDetails?.additional_members?.map((addMember) => {
  //                 return (
  //                   <AddonBookingInfo
  //                     key={addMember.id}
  //                     addMember={addMember}
  //                     bookingDetails={bookingDetails}
  //                   />
  //                 );
  //               })
  //             : null}
  //           <div className={styles.checkOrderDiv}>
  //             <button
  //               onClick={() => {
  //                 router.push("/dashboard/orders");
  //                 const endTime = new Date().getTime();
  //                 checkOrderTapGtm(endTime);
  //               }}
  //               className={styles.checkOrderBtn}
  //             >
  //               Check Your Orders
  //             </button>
  //             <div className={styles.callAndShareBtn}>
  //               <button
  //                 onClick={() => {
  //                   router.push("/dashboard/helpandsupport");
  //                   const endTime = new Date().getTime();
  //                   supportTapGtm(endTime);
  //                 }}
  //               >
  //                 {" "}
  //                 <Support /> Call Support
  //               </button>
  //               <button
  //                 onClick={() => {
  //                   const endTime = new Date().getTime();
  //                   whatsAppTapGtm(endTime);
  //                 }}
  //               >
  //                 <a id="wappLink" target="_blank">
  //                   <Whatsapp className={styles.whatsappIcon} /> Share
  //                 </a>
  //               </button>
  //             </div>
  //           </div>
  //         </div>
  //       </>
  //     ) : (
  //       <Loader />
  //     )}
  //   </>
  // );
};

export default index;
