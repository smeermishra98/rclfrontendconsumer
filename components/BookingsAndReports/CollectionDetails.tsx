import React, { useState } from "react";
import moment from "moment";

import styles from "./booking.module.scss";
import { CircularProgress } from "@mui/material";

type Props = {
  cur: any;
  isReceivableAmountPresent: boolean;
  onClick: (a: React.Dispatch<React.SetStateAction<boolean>>) => void;
};

const CollectionDetails = ({
  cur,
  isReceivableAmountPresent,
  onClick,
}: Props) => {
  const [paymentStatusLoading, setPaymentStatusLoading] =
    useState<boolean>(false);

  const getOrdinalIndicator = (day: any) => {
    if (day >= 11 && day <= 13) {
      return "th";
    }

    const lastDigit = day % 10;
    switch (lastDigit) {
      case 1:
        return "st";
      case 2:
        return "nd";
      case 3:
        return "rd";
      default:
        return "th";
    }
  };

  const collectionDate = parseInt(cur?.collection_date?.slice(-2));
  // const monthAndYear = moment(cur?.collection_date).format("MMM' YYYY");
  const receivableAmount =
    cur?.amount?.receivable_amount > 0
      ? cur?.amount?.receivable_amount
      : cur?.amount?.total_paid_amount;

  return (
    <div className={styles.bookingCard__collectionDetails}>
      <h3>Collection date & time</h3>
      <div className={styles.bookingCard__collectionDetails__info}>
        <div className={styles.bookingCard__collectionDetails__info__dateTime}>
          <p>
            {collectionDate}
            <sup>{getOrdinalIndicator(collectionDate)}</sup>
            {" "}
            {/* showing 3 characters of collection day */}
            {moment(cur?.collection_date)?.format("MMM'YY")} | {cur?.collection_slot?.start_time1hr &&
            cur?.collection_slot?.end_time1hr
              ? `${cur?.collection_slot?.start_time1hr} - ${cur?.collection_slot?.end_time1hr}`
              : `${cur?.collection_slot?.slot}`}
          </p>
          {/* <span>
            | <sup>{""}</sup>
          </span> */}
          {/* <p>
            {cur?.collection_slot?.start_time1hr &&
            cur?.collection_slot?.end_time1hr
              ? `${cur?.collection_slot?.start_time1hr} - ${cur?.collection_slot?.end_time1hr}`
              : `${cur?.collection_slot?.slot}`}
            <sup>{""}</sup>
          </p> */}
        </div>
        {cur?.booking_status !== "cancelled" &&
          cur?.pickup_status !== "cancelled" &&
          (isReceivableAmountPresent ? (
            <div
              className={styles.bookingCard__collectionDetails__info__amount}
            >
              {paymentStatusLoading ? (
                <CircularProgress
                  size={"24px"}
                  style={{ position: "relative", zIndex: "-20" }}
                />
              ) : (
                <button
                  type="button"
                  onClick={() => onClick(setPaymentStatusLoading)}
                >
                  Pay ₹{receivableAmount} Now
                </button>
              )}
            </div>
          ) : (
            <p className={styles.bookingCard__collectionDetails__info__amount__paid}>Paid</p>
          ))}
      </div>
    </div>
  );
};

export default CollectionDetails;
