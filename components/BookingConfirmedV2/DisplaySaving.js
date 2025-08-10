import React from "react";
import PlaneCrown from "../../assets/svg/PlaneCrown.svg";
import Redcash from "../../assets/svg/redcash.svg";
import styles from "./bookingConfirmed.module.css";

const DisplaySaving = ({ medium, savingAmount, isVip }) => {
  return (
    <div className={styles.displaySavingMain}>
      <div className={styles.savingSvg}>
        {isVip ? <PlaneCrown /> : <Redcash className={styles.redcashSvg} />}

        {/* {medium === "Membership benefits" ?<PlaneCrown /> : null}
        {medium === "Coupon" ?<Coupon /> : null}
        {medium === "redcash" ?<Redcash className={styles.redcashSvg} /> : null}
        {medium === "giftcard" ? <Giftcard /> : null} */}
      </div>
      <div className={styles.savingtext}>
        <span className={styles.topText}>
          ₹{savingAmount} total Savings on this booking
        </span>
        {/* <span className={styles.bottomText}>with your {medium}</span> */}
      </div>
    </div>
  );
};

export default DisplaySaving;
