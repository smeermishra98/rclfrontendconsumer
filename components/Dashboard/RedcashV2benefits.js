import React from "react";
import * as styles from "./RedcashV2benefits.module.css";


function  RedcashV2benefit() {
  return (
    <div>
      <section className={styles.main__container}>
        <h2>What is RedCash?</h2>
        <p className={styles.redcash__text}>
          Redcash is an additional amount you earn as cashback on booking a test
          at Redcliffe Labs. This amount comes with limited validity and can be
          redeemed while booking the test next time.
        </p>
        <div className={styles.main__subContainer}>
          <h2>Here are the benefits:</h2>
          <ul className={styles.redcash__benefits_points}>
           
            <li>RedCash is the key to Book More and Save More.</li>
            <li>Receive 100% cashback as RedCash on your 1st booking and 5% on all subsequent bookings.</li>
            <li>You can use 5% of RedCash to avail additional discounts on your cart</li>
            <li>
            The validity of RedCash is 1 year; Use within the time limit to avail of all the benefits.
            </li>
           
          </ul>
        </div>
      </section>
    </div>
  );
}

export default RedcashV2benefit;
