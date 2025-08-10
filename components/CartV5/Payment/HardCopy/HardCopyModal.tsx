import React from "react";
import { Modal } from "@mui/material";
import styles from "./HardCopy.module.scss";

function HardCopyModal({ open, setOpen }) {
  const handleClose = () => setOpen(false);

  return (
    <>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <div className={styles.hard_copy_modal_wrapper}>
          <p>
            Hard copy reports will be delivered to your sample collection
            address within 3-5 days after digital report generation
          </p>
          <button onClick={() => setOpen(false)}>Okay</button>
        </div>
      </Modal>
    </>
  );
}

export default HardCopyModal;
