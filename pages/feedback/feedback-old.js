import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUserStatus } from "../../src/slice/BookingSlice";
import { useRouter } from "next/router";
import Feedback from "../feedback2";
import Feedback2 from "../feedback1";
import CircularProgress from "@mui/material/CircularProgress";
import * as styles from "./feedback.module.css";

const FeedbackMain = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [customerExists, setCustomerExists] = useState(false);
  const [alreadyExists, setAlreadyExists] = useState(false);

  const { userStatus } = useSelector((state) => state.BookingSlice);
  const { userStatusLoading } = useSelector((state) => state.BookingSlice);

  useEffect(() => {
    const data = {
      email: router?.query?.email,
      booking: router?.query?.bookingid,
    };

    try {
      const feedbackQues = JSON.parse(localStorage.getItem("feedbackQues"));
      if (feedbackQues && router?.query?.bookingid ) {
        if (feedbackQues.bookingId === router?.query?.bookingid) {
          if (feedbackQues.ratings.length === 5)
            setAlreadyExists(true);
        } else {
          localStorage.removeItem("feedbackQues");
        }
      }
    } catch {
      localStorage.removeItem("feedbackQues");
    }

    if (data?.email && data?.booking) {
      dispatch(getUserStatus(data));
    }
  }, [router?.query]);

  useEffect(() => {
    if (!userStatusLoading) {
      setCustomerExists(userStatus?.customer_exists);
      // setAlreadyExists(userStatus?.already_exists);
    }
  }, [userStatusLoading]);
  return (
    <div>
      {!userStatusLoading ? (
        customerExists ? (
          alreadyExists ? (
            <Feedback2 alreadyExists={true} />
          ) : (
            <Feedback />
          )
        ) : (
          <div className={styles.unregisterd}>
            <h1>You are not a registered customer</h1>
          </div>
        )
      ) : (
        <div className={styles.unregisterd}>
          <CircularProgress />
        </div>
      )}
    </div>
  );
};
export default FeedbackMain;
