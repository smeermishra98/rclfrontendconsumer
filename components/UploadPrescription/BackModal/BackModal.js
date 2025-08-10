import React from "react";
import styles from "./BackModal.module.css";
import { Modal } from "@mui/material";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { clearPrescriptionId } from "../../../src/slice/uploadPrescriptionSlice-v2";

function BackModal({ open, setOpen, files, setFiles }) {
  const router = useRouter();
  const dispatch = useDispatch();

  return (
    <Modal
      open={open}
      onClose={() => setOpen(false)}
      aria-labelledby="alert-modal-title"
      aria-describedby="alert-modal-description"
    >
      <div className={styles.back__modal__container}>
        <p>Are you sure you want to exit?</p>

        <div>
          <button
            onClick={() => {
              router.back();
              // if (setFiles) {
              //   setFiles([]);
              // }
              dispatch(clearPrescriptionId());
              window.gtag("event", "rx_exit_flow", {
                page_title: "Upload Prescription",
              });
            }}
          >
            Yes
          </button>
          <button onClick={() => setOpen(false)}>No</button>
        </div>
      </div>
    </Modal>
  );
}

export default BackModal;
