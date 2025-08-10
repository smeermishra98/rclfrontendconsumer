import React from "react";

import styles from "./edit.module.scss";
import { Booking } from "../../src/providers/types";
import EditIcon from "/assets/svg/edit_square.svg";

type Props = {
  bookingDetails: Booking;
  // setOpenModal?: React.Dispatch<React.SetStateAction<boolean>>;
  // setModalMsg?: React.Dispatch<React.SetStateAction<string>>;
  // setModalBtnTxt?: React.Dispatch<React.SetStateAction<string>>;
  onEditClick?: () => void;
  showEditIcon: boolean;
  className?: string;
};

const MemberName = ({
  bookingDetails,
  // setOpenModal,
  // setModalMsg,
  // setModalBtnTxt,
  onEditClick,
  showEditIcon,
  className,
}: Props) => {
  return (
    <div
      className={`${styles.edit__tests__member__name} ${className ? className : ""
        }`}
    >
      <h3>
        {bookingDetails?.customer_name} | {bookingDetails?.customer_age} |{" "}
        {bookingDetails?.customer_gender}
      </h3>
      {showEditIcon && (
        <div
          className={styles.edit__title__icon}
          onClick={() => {
            // setOpenModal(true);
            // setModalMsg("You can modify your tests by adding or removing them while the sample collection is taking place.");
            // setModalBtnTxt("Ok, Got it!");
            onEditClick();
            // @ts-ignore
            window.gtag("event", "edit_booking_patient_detail", {
              page_title: "Edit Booking",
            });
          }}
        >
          <EditIcon style={{ width: "100%", height: "100%" }} />
        </div>
      )}
    </div>
  );
};

export default MemberName;