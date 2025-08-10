import React from "react";
import Modal from "@mui/material/Modal";
import styles from "./InfoModal.module.css";

function InfoModal({ setShowInfo, showInfo }) {
  return (
    <div>
      <Modal open={showInfo} onClose={() => setShowInfo(false)}>
        <div className={styles.info__wrapper}>
          <p>
            Package effectiveness highlights how well the package covers certain
            body vitals
          </p>

          <button onClick={() => setShowInfo(false)}>Got it</button>
        </div>
      </Modal>
    </div>
  );
}

export default InfoModal;
