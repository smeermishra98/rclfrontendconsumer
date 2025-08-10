import React from "react";
import { useRouter } from "next/router";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";

import BookingsAndReports from "../../components/BookingsAndReports";
import Header from "../../components/HeaderV5/Header";

import BottomNavBarMobileV2 from "../../components/BottomNavBarMobileV2/BottomNavBarMobileV2";

import styles from "./orders.module.css";
import Head from "next/head";

function Index() {

  const router = useRouter();

  const goBackHandler = () => {
    router.back();
  };

  return (
    <>
    <Head>
      <title>Redcliffe Labs - Booking & Reports</title>
    </Head>
    <Header deviceType={"desktop"} />
      <div className={styles.orders}>
        {/* Mobile Top bar */}
        <div className={styles.orders_header}>
          <div className={styles.orders_header_icon} onClick={goBackHandler}>
            <ArrowBackIosIcon style={{ height: "100%", width: "100%" }} />
          </div>
          <p>Booking & Reports</p>
        </div>
        {/* bookings and reports */}
        <BookingsAndReports />
      </div>
      <BottomNavBarMobileV2 />
    </>
  );
}

export default Index;
