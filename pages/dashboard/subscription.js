import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import GiftCards from "../../components/Dashboard/GiftCards";
import Header from "../../components/Header";
import MobileTitleBar from "../../components/mobileTitleBar/mobileTitleBar";

import styles from "./subscription.module.css";
import { useSelector } from "react-redux";


function Subscription() {
  const [isMobile, setIsMobile] = useState(false);

  const { giftCardDetails } = useSelector(
    (state) => state.BookingSlice
  );

  const router = useRouter();

  useEffect(() => {
    if (window.screen.width < 768) {
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }
  }, []);

  return (
    <section className={styles.giftCard} style={{ overflow: giftCardDetails?.results?.length < 4 ? "hidden" : "" }}>
      {!isMobile && <Header />}
      <div className={styles.giftCard__container}>
        <MobileTitleBar onBack={() => router.back()} title="My Gift Cards" style={{ marginBottom: '0' }} />
        <GiftCards />
      </div>
    </section>
  );
}

export default Subscription;
