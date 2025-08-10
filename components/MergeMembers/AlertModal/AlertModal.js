import React from "react";
import { Modal } from "@mui/material";
import styles from "./AlertModal.module.css";

function AlertModal({
  open,
  setOpen,
  setOpenPatientList,
  setCheckedState,
  setOpenPrimaryMemberModal,
}) {
  const closeHandler = () => {
    setOpenPatientList(false);
    setCheckedState([]);
    setOpenPrimaryMemberModal(false);
    setOpen(false);
  };

  return (
    <div className={styles.back__modal__container}>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        aria-labelledby="alert-modal-title"
        aria-describedby="alert-modal-description"
        sx={{
          zIndex: 2500,
        }}
      >
        <div className={styles.back__modal__container}>
          <p>Are you sure you want to abandon process?</p>

          <div>
            <button
              onClick={() => {
                closeHandler();
              }}
            >
              Yes
            </button>
            <button onClick={() => {
              setOpen(false);
            }}>No</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default AlertModal;
