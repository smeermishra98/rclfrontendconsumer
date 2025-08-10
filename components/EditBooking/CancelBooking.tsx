import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { CircularProgress, SwipeableDrawer } from "@mui/material";
import React from "react";
import {
  getDrawerAnchor,
  getDrawerBorderRadius,
  getDrawerWidth,
} from "../../shared/utils";
import CloseIcon from "@mui/icons-material/Close";

import styles from "./edit.module.scss";
import { useDispatch, useSelector } from "react-redux";
import {
  resetUpdateBooking,
  updateBooking,
} from "../../src/slice/BookingSlice";
import { Booking } from "../../src/providers/types";
// import { useRouter } from "next/router";

type Props = {
  showCancelBooking: boolean;
  setShowCancelBooking: React.Dispatch<React.SetStateAction<boolean>>;
  bookingDetails: Booking;
  setOpenRescheduleDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  setCollectionDate: React.Dispatch<React.SetStateAction<string>>;
  setCollectionSlot: React.Dispatch<React.SetStateAction<any>>;
};

type DeleteBookingOptionProps = {
  id: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value: string;
  checked: boolean;
  name: string;
};

const DeleteBookingOption = ({
  id,
  onChange,
  value,
  checked,
  name,
}: DeleteBookingOptionProps) => {
  return (
    <div
      className={styles.edit__deleteBooking__option}
      style={{
        backgroundColor: checked ? "#184571" : "#fff",
      }}
    >
      <input
        type="radio"
        name={name}
        id={id}
        onChange={onChange}
        value={value}
        checked={checked}
      />
      <label
        htmlFor={id}
        style={{
          color: !checked ? "#000000" : "#fff",
        }}
      >
        {id.slice(0, 1).toUpperCase() + id.slice(1)}
      </label>
    </div>
  );
};

const CancelBooking = ({
  showCancelBooking,
  setShowCancelBooking,
  bookingDetails,
  setOpenRescheduleDrawer,
  setCollectionDate,
  setCollectionSlot,
}: Props) => {
  const [yesOrNo, setYesOrNo] = useState<string>("");
  const [currentStep, setCurrentStep] = useState(0);
  const [cancelReason, setCancelReason] = useState("");

  const [cancelLoading, setCancelLoading] = useState<boolean>(false);

  const dispatch = useDispatch<any>();

  const router = useRouter();

  // const router = useRouter();

  const userDetails = useSelector(
    (state: any) => state.loginPageSlice.userDetails
  );

  const { updateBookingStatus } = useSelector(
    (state: any) => state.BookingSlice
  );

  const inputOnChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setYesOrNo(e.target.id);
  };

  const cancelReasonHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCancelReason(e.target.id);
  };

  const btnOnclickHandler = () => {
    const token = userDetails?.user?.token;
    if (yesOrNo === "no" && currentStep === 0) {
      setCurrentStep((prevCount) => prevCount + 1);
    } else if (yesOrNo === "yes" && currentStep === 0) {
      setShowCancelBooking(false);
      setOpenRescheduleDrawer(true);
      setCollectionDate(bookingDetails?.collection_date);
      // setCollectionSlot(bookingDetails?.collection_slot);
      setCurrentStep(0);
    }
    if (cancelReason && currentStep === 1) {
      setCancelLoading(true);
      dispatch(
        // @ts-ignore
        updateBooking({
          body: {
            booking_status: "cancelled",
            verification_remark: cancelReason,
            all: true,
          },
          token,
          id: bookingDetails?.pk,
        })
      );
      // @ts-ignore
      window.gtag("event", "cancel_booking_confirmation", {
        cancellation_reason: cancelReason,
      });
    }
  };

  // resetting the state once the drawer closes
  useEffect(() => {
    if (!showCancelBooking) {
      setYesOrNo("");
      setCurrentStep(0);
      setCancelReason("");
    }
  }, [showCancelBooking]);

  // this will also trigger when the booking collection date/slot is updated
  useEffect(() => {

    const packages = [
      ...bookingDetails?.packages,
      ...bookingDetails?.additional_members?.flatMap(
        (member: any) => member.packages || []
      ),
    ];

    const items = packages.reduce((acc: any, cur: any) => {
      if (!acc[cur?.id]) {
        return {
          ...acc,
          [cur?.id]: { id: cur?.id, name: cur?.name, price: cur?.offer_price },
        };
      }
      return acc;
    }, {});
    if (updateBookingStatus?.success) {
      // @ts-ignore
      window.gtag("event", "refund", {
        currency: "INR",
        transaction_id: bookingDetails?.pk,
        value: bookingDetails?.amount?.total_paid_amount,
        items: JSON.stringify(Object.values(items)),
      });

    // if the booking that is cancelled is the same one in the localstorage,
    // then removing the booking from the local storage also.
    const lastSeenActiveBooking = JSON.parse(localStorage.getItem("activeBooking"));
    if (updateBookingStatus?.success) {
      if(lastSeenActiveBooking?.booking_id === bookingDetails?.pk){
        localStorage.removeItem("activeBooking");
      }

      setTimeout(() => {
        setCancelLoading(false);
        router.replace("/dashboard/orders");
        // window.location.href = "/dashboard/orders";
        // router.replace("/dashboard/orders");
        dispatch(resetUpdateBooking());
      }, 1000);
    }
  }
}, [updateBookingStatus]);

  return (
    <SwipeableDrawer
      anchor={getDrawerAnchor()}
      open={showCancelBooking}
      onClose={() => setShowCancelBooking(false)}
      onOpen={() => setShowCancelBooking(true)}
      sx={{
        "& .MuiDrawer-paper": {
          borderRadius: getDrawerBorderRadius(),
          minWidth: getDrawerWidth(),
        },
      }}
    >
      <div className={styles.edit__deleteBooking}>
        <div className={styles.edit__deleteBooking__top}>
          <h2>Request Cancellation</h2>
          <CloseIcon
            className={styles.edit__reschedule__close}
            onClick={() => setShowCancelBooking(false)}
          />
        </div>

        {/* dispay yes/no */}
        <div className={styles.edit__deleteBooking__options}>
          {currentStep === 0 && (
            <>
              <p>Would you like to book another slot?</p>
              {["yes", "no"].map((option, index) => {
                return (
                  <DeleteBookingOption
                    name="yesOrNo"
                    id={option}
                    onChange={inputOnChangeHandler}
                    value={yesOrNo}
                    checked={yesOrNo === option}
                    key={index}
                  />
                );
              })}
            </>
          )}

          {currentStep === 1 && yesOrNo === "no" && (
            <>
              <p>
                We&#39;re sorry to see you go, please tell us why, so we can
                help serve you better
              </p>
              {[
                "Incorrect Test Booked",
                "Found better price elsewhere",
                "Address related",
                "Not happy with report delivery time",
                "Incorrect person selected",
                "Duplicate Booking",
                "Payment Issue",
                "Test not needed",
                "Booked by mistake",
                "Need to add/remove tests",
              ].map((option, index) => {
                return (
                  <DeleteBookingOption
                    name="cancelReason"
                    id={option}
                    onChange={cancelReasonHandler}
                    value={cancelReason}
                    checked={cancelReason === option}
                    key={index}
                  />
                );
              })}
            </>
          )}
          <button type="button" onClick={btnOnclickHandler}>
            {currentStep === 1 ? cancelLoading ? <CircularProgress size="16px" color="inherit" /> : "Confirm" : "Continue"}
          </button>
        </div>
      </div>
    </SwipeableDrawer>
  );
};

export default CancelBooking;
