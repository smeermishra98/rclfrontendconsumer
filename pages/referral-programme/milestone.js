import Image from "next/legacy/image";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { BiChevronLeft } from "react-icons/bi";
import { useDispatch, useSelector } from "react-redux";
import {
    getReferralPassbook, getReferralPoints
} from "../../src/slice/referralSlice";
import styles from "../../styles/referralPrograme/referralMilestone.module.css";

const ReferralMilestone = () => {
  const isEmpty = (obj) => {
    return Object.keys(obj).length === 0 && obj.constructor === Object;
  };
  const router = useRouter();

  const state = useSelector((state) => state.referralSlice);
  const [userAgent, setUserAgent] = useState("");

  const dispatch = useDispatch();

  const getUserAgent = (ua) => {
    if (ua === "RedcliffeLabsAndroidApp" || ua === "RedcliffeLabs/1.0.47") {
      setUserAgent("Andriod App");
      return "Andriod App";
    } else if (ua === "RedcliffeLabsIOSApp") {
      setUserAgent("IOS App");
      return "IOS App";
    } else {
      setUserAgent("Web");
      return "Web";
    }
  };

  useEffect(() => {
    if (typeof window !== undefined) {
      const user = JSON.parse(localStorage.getItem("user"));
      dispatch(getReferralPoints(user?.token));
      dispatch(getReferralPassbook(user?.token));

      setUserAgent(getUserAgent(window.navigator.userAgent));
    }
  }, []);

  return (
    <div className={styles.mileStoneContainer}>
      {userAgent !== "Andriod App" && (
        <div className={styles.topNav}>
          <BiChevronLeft
            onClick={() => {
              gtag("event", "referral", {
                eventAction: `${getUserAgent(
                  window.navigator.userAgent
                )} | Milestone`,
                eventLabel: `back`,
                non_interaction: "FALSE",
              });

              router.back();
            }}
          />
          <span>Referral Milestones</span>
        </div>
      )}
      <div className={styles.milestoneContent}>
        <div className={styles.mileStoneContainerCard}>
          <Image
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/3b0d3b99-9eba-48a4-ad7b-bc88b4edd030.png"
            width={35}
            height={40}
            alt="money"
            layout="fixed"
          />
          <div className={styles.mileStoneContainerBalance}>
            <h3>
              {!isEmpty(state?.total_balance) &&
                state?.total_balance?.current_point}
            </h3>
            <p>Available points </p>
          </div>
          <div className={styles.mileStoneContainerBalanceEarned}>
            <div>
              <h4>
                {!isEmpty(state?.total_balance) &&
                  state?.total_balance?.total_point}
              </h4>
              <p>Total points earned</p>
            </div>
            <div>
              <h4>
                {!isEmpty(state?.total_balance) &&
                  state?.total_balance?.total_point_spent}
              </h4>
              <p>Total points spent</p>
            </div>
          </div>
        </div>

        <div
          onClick={() => {
            gtag("event", "referral", {
              eventAction: `${getUserAgent(
                window.navigator.userAgent
              )} | Milestone`,
              eventLabel: `${
                !isEmpty(state?.total_balance) &&
                state?.total_balance?.total_point
              }| ${
                !isEmpty(state?.total_balance) &&
                state?.total_balance?.total_point_spent
              }| ${
                !isEmpty(state?.total_balance) &&
                state?.total_balance?.current_point
              }`,
              non_interaction: "TRUE",
            });
          }}
          className={styles.mileStoneContainerPassbookContainer}
        >
          {state.passbook?.length > 0 && <h3>Points Passbook</h3>}

          {state.passbook?.length > 0 &&
            state.passbook?.map((pasbk, index) => (
              <>
                {pasbk.status === "debit" && (
                  <div
                    key={index}
                    className={styles.mileStoneContainerPassbookSpend}
                  >
                    <div
                      className={styles.mileStoneContainerPassbookSpendContent}
                    >
                      <p>Spent on ID : {pasbk?.booking?.booking_id}</p>
                    </div>
                    <p>{new Date(`${pasbk?.created_at}`).toDateString()}</p>
                    <div
                      className={styles.mileStoneContainerPassbookSpendBalance}
                    >
                      <p>-{pasbk?.redeam_coins}</p>
                      <p>Bal : {pasbk?.total_point}</p>
                    </div>
                  </div>
                )}

                {pasbk.status === "credit" && (
                  <div
                    key={index}
                    className={styles.mileStoneContainerPassbookReceived}
                  >
                    <div
                      className={
                        styles.mileStoneContainerPassbookReceivedEarned
                      }
                    >
                      <p>
                        Earned from <span>{pasbk?.booking?.customer_name}</span>
                      </p>
                      <p>
                        COUPON USED :{" "}
                        <span> {pasbk?.booking?.coupon_code}</span>
                      </p>
                    </div>
                    <p>{new Date(`${pasbk?.created_at}`).toDateString()}</p>
                    <div
                      className={
                        styles.mileStoneContainerPassbookReceivedBalance
                      }
                    >
                      <p>{pasbk?.earn_coins}</p>
                      <p>Bal : {pasbk?.total_point}</p>
                    </div>
                  </div>
                )}
              </>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ReferralMilestone;
