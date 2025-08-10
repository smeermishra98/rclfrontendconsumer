import type { GetServerSideProps, NextPage } from "next";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Head from "next/head";
import Header from "../../components/HeaderV5/Header";
import MobileTitleBarV2 from "../../components/MobileTitleBarV2";

import styles from "./bookings.module.scss";
import axios from "axios";
import { PrefixApiBeta } from "../../src/slice/PrefixApi";
import Loader from "../../components/Loader/Loader";
import EditBooking from "../../components/EditBooking";

type Props = {
  bookingId: string;
};

const BookingEditPage: NextPage = ({ bookingId }: Props) => {
  const [bookingDetails, setBookingDetails] = useState<any>();

  const userDetails = useSelector(
    (state: any) => state.loginPageSlice.userDetails
  );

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

  return (
    <>
      <Head>
        <title>Redcliffe Labs (Booking - {bookingId})</title>
      </Head>
      {!bookingDetails ? (
        <Loader />
      ) : (
        <>
          {/* @ts-ignore */}
          <Header deviceType={"desktop"} />
          <div className={styles.editBooking}>
            <MobileTitleBarV2 title="Edit Booking" />
            <div className={styles.editBooking__container}>
              <EditBooking bookingDetails={bookingDetails} />
            </div>
          </div>
        </>
      )}
    </>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { bookingId } = context.query;

  return {
    props: {
      bookingId,
    },
  };
};

export default BookingEditPage;
