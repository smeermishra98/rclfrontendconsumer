import React, { useState, useEffect } from "react";

// styles
import styles from "./confirmModal.module.css";

// External Assests
import { Modal } from "@mui/material";
import Box from "@mui/material/Box";
import CrossIcon from "../../../assets/svg/crossIcon.svg";
import { CircularProgress } from "@mui/material";

const ModalDetails = ({ confirmMsg, setOpenConfirmModal, setConfirmModalRes, showCircularProgress }) => {
  return (
    <>
      <div className={styles.confirmModal} id="confirm_modal">
        <CrossIcon
          className={styles.confirmModal__crossIcon}
          onClick={() => setOpenConfirmModal(false)}
        />
        <div
          className={styles.confirmModal__msg}
          dangerouslySetInnerHTML={{
            __html: confirmMsg
          }}></div>
        <div className={styles.confirmModal__btnGroup}>
          <div
            className={styles.confirmModal__btn_no}
            onClick={() => setOpenConfirmModal(false)}
          >
            No
          </div>
          <div
            className={styles.confirmModal__btn_yes}
            onClick={() => setConfirmModalRes(true)}
          >
            {showCircularProgress ? (
              <CircularProgress size={15} thickness={6} style={{ color: "white" }} />
            ) : "Yes"}
          </div>
        </div>
      </div>
    </>
  );
};

const ConfirmModal = ({
  confirmMsg,
  openConfirmModal,
  setOpenConfirmModal,
  setConfirmModalRes,
  showCircularProgress,
}) => {
  //  handling Screen Size Change
  const [windowWidth, setWindowWidth] = useState(480);
  useEffect(() => {
    setWindowWidth(window.screen.width);
  }, []);

  // Modal Styles
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: windowWidth > 720 ? 400 : 320,
    outline: "none",
  };

  return (
    <Modal
      open={openConfirmModal}
      onClose={() => setOpenConfirmModal(false)}
      aria-labelledby="confirm-modal-title"
      aria-describedby="confirm-modal-description"
    >
      <Box sx={style}>
        <ModalDetails
          confirmMsg={confirmMsg}
          setOpenConfirmModal={setOpenConfirmModal}
          setConfirmModalRes={setConfirmModalRes}
          showCircularProgress={showCircularProgress}
        />
      </Box>
    </Modal>
  );
};

export { ConfirmModal as default, ModalDetails };
