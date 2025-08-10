import React, { useState, useEffect } from "react";
import { Modal, Box, CircularProgress, Fade, Backdrop } from "@mui/material";

import styles from "./ConfirmModalV5.module.css";

const ModalDetails = ({ confirmMsg, setOpenConfirmModal, setConfirmModalRes, showCircularProgress, onClose }) => {
  return (
    <div className={styles.confirmModal} id="confirm_modal">
      {/* <CrossIcon
        className={styles.confirmModal__crossIcon}
        onClick={() => setOpenConfirmModal(false)}
      /> */}
      <div
        className={styles.confirmModal__msg}
        dangerouslySetInnerHTML={{
          __html: confirmMsg
        }}></div>
      <div className={styles.confirmModal__btnGroup}>
        <button
          className={styles.confirmModal__btn_yes}
          onClick={() => setConfirmModalRes(true)}
          disabled={showCircularProgress}
        >
          {showCircularProgress ? (
            <CircularProgress size={15} thickness={6} style={{ color: "#0E3F6C" }} />
          ) : "Yes"}
        </button>
        <button
          className={styles.confirmModal__btn_no}
          onClick={onClose}
          disabled={showCircularProgress}
        >
          No
        </button>
      </div>
    </div>
  );
};

const ConfirmModalV5 = ({
  confirmMsg,
  openConfirmModal,
  setOpenConfirmModal,
  setConfirmModalRes,
  showCircularProgress,
  onClose
}) => {

  const [messageToShow, setMessageToShow] = useState("");

  useEffect(() => {
    confirmMsg && setMessageToShow(confirmMsg)
  }, [confirmMsg])

  const modalCloseHandler = () => {
    onClose ? onClose() : (!showCircularProgress && setOpenConfirmModal(false))
  }

  return (
    <Modal
      open={openConfirmModal}
      onClose={modalCloseHandler}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 500,
        },
      }}
    >
      <Fade in={openConfirmModal}>
        <Box className={styles.centre}>
          <ModalDetails
            confirmMsg={confirmMsg || messageToShow}
            setOpenConfirmModal={setOpenConfirmModal}
            setConfirmModalRes={setConfirmModalRes}
            showCircularProgress={showCircularProgress}
            onClose={modalCloseHandler}
          />
        </Box>
      </Fade>
    </Modal>
  );
};

ConfirmModalV5.defaultProps = {
  onClose: null,
}

export { ConfirmModalV5 as default, ModalDetails };
