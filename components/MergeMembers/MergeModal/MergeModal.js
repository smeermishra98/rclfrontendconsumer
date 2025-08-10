import React from "react";
import styles from "./MergeModal.module.css";
import Modal from "@mui/material/Modal";

function MergeModal({ open, setOpen, setOpenPatientList }) {
  const handleClose = () => setOpen(false);

  return (
    <>
      <Modal
        open={open}
        onClose={handleClose}
        sx={{
          border: "0px !important",
        }}
      >
        <div className={styles.merge__modal__wrapper}>
          <h4>
            It seems like you have a duplicate member. Would you like to merge
            the members?
          </h4>

          <div>
            <p>Why Merge</p>
            <ul>
              <li>Remove Redundant Member</li>
              <li>Easy Report Tracking</li>
              <li>Avoid Erroneous Booking</li>
              <li>Simplify Records</li>
            </ul>
          </div>

          <div>
            <button
              onClick={() => {
                setOpen(false);
                setOpenPatientList(true);
              }}
            >
              Yes
            </button>
            <button onClick={() => setOpen(false)}>No</button>
          </div>
        </div>
      </Modal>
    </>
  );
}

export default MergeModal;
