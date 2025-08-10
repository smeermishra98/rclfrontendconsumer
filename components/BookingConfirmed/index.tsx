import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import moment from "moment";
import GreenVerified from "../GreenVerified";
import MobileTitleBarV2 from "../MobileTitleBarV2";
import styles from "./booking.module.scss";
import MakePayment from "./MakePayment";
// import RedcashEarning from "./RedcashEarning";
import BottomNavBar from "../BottomNavBarMobileV2/BottomNavBarMobileV2";
import NotificationUpdate from "./NotificationUpdate";
import SampleCollection from "./SampleCollection";
import BookingDetails from "./BookingDetails";
import DownloadApp from "../homepageV5/DownloadAppV5/DownloadAppV5";
import { Booking } from "../../src/providers/types";
import { useDeviceType } from "../../customHooks";
import DesktopHeader from "../HeaderV5/DesktopHeader";
import Head from "next/head";
import MobileTitleBarEB from "../ViewBooking/MobileTitleBarEB";

interface IProps {
  bookingDetails: Booking;
}

const BookingConfirmed: React.FC<IProps> = ({ bookingDetails }) => {
  const router = useRouter();

  const [collectionDetails, setCollectionDetails] = useState({
    collectionDateTime: "",
    collectionAddress: "",
    customerPhone: "",
  });
  const [paymentStatus, setPaymentStatus] = useState<string>("");

  const goToHomepage = () => router.replace("/");

  const deviceType = useDeviceType();
  
  // get the sample collection date and time
  useEffect(() => {
    if (bookingDetails) {
      window.sessionStorage.removeItem("cartInitialized");
      const results = bookingDetails;
      const collectionDate = moment(results.collection_date).format(
        "Do MMM yyyy"
      );
      const collectionTime = `${results.collection_slot?.start_time1hr} - ${results.collection_slot?.end_time1hr}`;
      const collectionAddress = `${results.customer_address}, ${results.address_line2}, ${results.customer_landmark}`;
      setCollectionDetails({
        collectionAddress,
        collectionDateTime: `${collectionDate} | ${collectionTime}`,
        customerPhone: results.customer_phonenumber,
      });
    }
  }, [bookingDetails]);

  // get the payment status and the booking id from the URL and make the necessary API calls
  useEffect(() => {
    if (router.query?.paymentStatus && router.query?.bookingId) {
      setPaymentStatus(router.query?.paymentStatus as string);
    }
  }, [router]);


  return (
    <>
      <Head>
        <title>
          Booking Confirmed{" "}
          {router?.query?.bookingId ? `- ${router?.query?.bookingId}` : ""}
        </title>
      </Head>
      <div className={styles.bookingConfirmed}>
        {deviceType === "desktop" && (
          <>
            {/* @ts-ignore */}
            <DesktopHeader />
          </>
        )}

        <div className={styles.bookingConfirmed__desktop}>
          
          <div className={styles.bookingConfirmed__desktop__container}>
            <div className={styles.bookingConfirmed__desktop__bookingDetails}>
            <MobileTitleBarEB title="Booking Details" onBack={goToHomepage} bookingDetails={bookingDetails} />
              <BookingDetails bookingDetails={bookingDetails} />
            </div>
            <div className={styles.bookingConfirmed__desktop__info}>
              {/* order booked successful box */}
              <GreenVerified
                title={router?.query?.bookingEdited === "true" ? "Booking updated" :"Booking confirmed"}
                subText={`We are pleased to confirm your Booking ID <span>${bookingDetails?.pk}</span>`}
                iconCss={{
                  width: deviceType === "desktop" ? "94px" : "80px",
                  height:  deviceType === "desktop" ? "94px" : "80px",
                }}
              />
              {/* payment box, for for rendering components based on payment status */}
              <MakePayment
                // receivableAmount={bookingDetails?.amount?.receivable_amount}
                // paidAmount={bookingDetails?.amount?.paid_amount}
                paymentStatus={paymentStatus}
                bookingDetails={bookingDetails}
              />

              {/* earnings through redcash */}
              {/* <RedcashEarning /> */}

              {/* phone number on which the user will receive notificaiton updates */}
              <NotificationUpdate
                customerPhone={collectionDetails.customerPhone}
              />
              {/* sample collection details */}
              <SampleCollection
                collectionAddress={collectionDetails.collectionAddress}
                collectionDateTime={collectionDetails.collectionDateTime}
              />
            </div>
          </div>
        </div>

        <div className={styles.bookingConfirmed__mobile}>
          <MobileTitleBarV2 title="Booking Details" onBack={goToHomepage} />
          <div className={styles.bookingConfirmed__container}>
            {/* order booked successful box */}
            <GreenVerified
              title={router?.query?.bookingEdited === "true" ? "Booking updated" :"Booking confirmed"}
              subText={`We are pleased to confirm your Booking ID <span>${bookingDetails?.pk}</span>`}
            />

            {/* payment box, for for rendering components based on payment status */}
            <MakePayment
              // receivableAmount={bookingDetails?.amount?.receivable_amount}
              // paidAmount={bookingDetails?.amount?.paid_amount}
              paymentStatus={paymentStatus}
              bookingDetails={bookingDetails}
            />

            {/* earnings through redcash */}
            {/* <RedcashEarning /> */}

            {/* phone number on which the user will receive notificaiton updates */}
            <NotificationUpdate
              customerPhone={collectionDetails.customerPhone}
            />

            <DownloadApp />

            {/* booking details for members and packages */}
            <BookingDetails bookingDetails={bookingDetails} />

            {/* sample collection details */}
            <SampleCollection
              collectionAddress={collectionDetails.collectionAddress}
              collectionDateTime={collectionDetails.collectionDateTime}
              style={deviceType === "mobile" ? { marginBottom: "80px" } : {}}
            />
          </div>
        </div>
      </div>
      <BottomNavBar />
    </>
  );
};

export default BookingConfirmed;
