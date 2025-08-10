import axios from "axios";
import type { GetServerSideProps, NextPage } from "next";
import Head from "next/head";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { PrefixApiBeta } from "../../src/slice/PrefixApi";
import Loader from "../../components/Loader/Loader";
import styles from "./view.module.scss";
// import MobileTitleBarV2 from "./MobileTitleBarV2";
import ViewBooking from "../../components/ViewBooking";
import Header from "../../components/HeaderV5/Header";
import { getStepRemark } from "../../src/slice/BookingSlice";
import MobileTitleBarV2 from "../../components/MobileTitleBarV2";

interface Props {
  bookingId: string;
  type: string; // 0 -> active booking, 1 -> past booking
}

const ViewBookingPage: NextPage<Props> = ({ bookingId, type }) => {
  const dispatch = useDispatch();

  const [bookingDetails, setBookingDetails] = useState<any>();
  // @ts-ignore
  const [msgData, setMsgData] = useState<any>("");

  const userDetails = useSelector(
    (state: any) => state.loginPageSlice.userDetails
  );

  const { setpRemark: stepRemark } = useSelector((state: any) => state.BookingSlice);


  // getting the details for the individual booking
  useEffect(() => {
    if (userDetails?.user) {
      const token = userDetails?.user?.token;

      const fetchBooking = async () => {
        try {
          const response = await axios.get(
            `${PrefixApiBeta}core/bookings/customer?booking_id=${bookingId}`,
            {
              headers: {
                Authorization: `Token ${token}`,
              },
            }
          );

          setBookingDetails(response.data?.results[0]);
        } catch (err: any) {
          throw Error(err);
        }
      };
      fetchBooking();
    }
  }, [userDetails]);

  // getting the timeline details for a booking
  useEffect(() => {
    if (bookingId && userDetails?.user?.token) {
      dispatch(
        // @ts-ignore
        getStepRemark({
          token: userDetails?.user?.token,
          id: bookingId,
        })
      );
    }
  }, [bookingId, userDetails]);

  // getting the individual step details
  useEffect(() => {
    if(stepRemark) {
      if (bookingDetails?.created_at !== null) {
        setMsgData(stepRemark?.booking_created)
      }
      if (bookingDetails?.verification_time !== "" && stepRemark?.verification_time !== null) {
        setMsgData(stepRemark?.booking_verified)
      }
      if (bookingDetails?.phlebo_assign_time !== null) {
        setMsgData(stepRemark?.phlebo_assigned)
      }
      if (bookingDetails?.phlebo_start_time !== null) {
        setMsgData(stepRemark?.phlebo_left_for_location)
      }
      if (bookingDetails?.phlebo_end_time !== null) {
        setMsgData(stepRemark?.phlebo_reached_your_location)
      }
      if (bookingDetails?.pickup_time !== null) {
        setMsgData(stepRemark?.sample_collected)
      }
      if (bookingDetails?.sample_reached_time !== null) {
        setMsgData(stepRemark?.sample_received_at_lab)
      }
      if (bookingDetails?.report_status !== "none" && bookingDetails?.report_status !== "pending" && bookingDetails?.report_status !== null && bookingDetails?.report_status !== "dismissed") {
        setMsgData(stepRemark?.report_generated)
      }
    }
  }, [stepRemark])

  // console.log("msgData", msgData);


  return (
    <div>
      <Head>
        <title>Redcliffe Labs - View Booking {bookingId}</title>
      </Head>
      {!bookingDetails ? (
        <Loader />
      ) : (
        <>
          {/* @ts-ignore */}
          <Header deviceType={"desktop"} />
          <div className={styles.viewBooking}>
            {/* <MobileTitleBarV2 title="Booking Details" bookingDetails={bookingDetails}/> */}
            <MobileTitleBarV2 title="Booking Details" />
            <div className={styles.viewBooking__container}>
              <ViewBooking bookingDetails={bookingDetails} type={type} />
            </div>
          </div>
        </>
      )}
    </div>
  );
};
export const getServerSideProps: GetServerSideProps = async (context) => {
  const { bookingId, type } = context.query;

  return {
    props: {
      bookingId,
      type
    },
  };
};

export default ViewBookingPage;
