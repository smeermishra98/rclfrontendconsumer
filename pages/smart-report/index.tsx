import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { getTestsList } from "../../src/slice/historicalTrendSlice";
import type { NextPage } from "next";
import { GetServerSideProps } from "next";
import DigitalReport from "../../components/DigitalReport";
import { getIndividualMember } from "../../src/slice/userSlice";
import axios from "axios";
import { PrefixApiBeta } from "../../src/slice/PrefixApi";
import Header from "../../components/HeaderV5/Header";
import Head from "next/head";
import { useDeviceType } from "../../customHooks";

type Props = {
  bookingId: string;
  customerId: string;
  abnormal: string;
  parameter: "vital" | "all",
  parentId: string;
};

const SmartReportPage: NextPage = ({ bookingId, customerId,abnormal, parameter, parentId }: Props) => {
  const dispatch = useDispatch<any>();

  const { userDetails } = useSelector((state: any) => state.loginPageSlice);
  const { testsList, loadingTestsList } = useSelector(
    (state: any) => state.historicalTrendSlice
  );
  const { individualMember } = useSelector((state: any) => state.user);

  const [bookingDetails, setBookingDetails] = useState<any>([]);

  useEffect(() => {
    if (userDetails?.user?.token) {
      // getting the selected member details
      dispatch(
        // @ts-ignore
        getIndividualMember({
          token: userDetails?.user?.token,
          memberId: parentId ?? customerId,
        })
      );

      // getting booking details based on the booking id.
      const getBookingDetails = async () => {
        const { data } = await axios.get(
          `${PrefixApiBeta}core/bookings/customer?booking_id=${bookingId}`,
          {
            headers: {
              Authorization: `Token ${userDetails?.user?.token}`,
            },
          }
        );

        setBookingDetails(data?.results[0]);
      };

      getBookingDetails();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userDetails]);

  const isMobilePhone = useDeviceType();

  return (
    <>
      <Head>
        <title>Redcliffle labs - Smart Report ({bookingDetails?.pk})</title>
      </Head>
      {/* @ts-ignore */}
      {isMobilePhone !== "mobile" && <Header />}
      <DigitalReport
        loadingTestsList={loadingTestsList}
        bookingDetails={bookingDetails}
        selectedMember={individualMember}
        testData={testsList}
        patientId={customerId}
        bookingId={bookingId}
        abnormal={abnormal}
        parameter={parameter}
      />
    </>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  // getting the booking id and customer id from the URL
  const { bookingId, customerId, abnormal, parameter, parent_id } = context.query;

  return {
    props: {
      bookingId,
      customerId,
      abnormal,
      parameter,
      parentId: parent_id
    },
  };
};

export default SmartReportPage;
