import { useEffect } from "react";
import { Modal, Box, Fade, Backdrop } from "@mui/material";
import styles from "./AlertModalV5.module.css";

const AlertModalV5 = ({
  open,
  setOpen,
  onClose,
  message,
  btnText,
  onBtnClick,
  btnBackgroundColor,
}) => {
  const closeHandler = () => {
    if (onClose) onClose();
    else setOpen(false);
  };

  const btnClickHandler = (e) => {
    if (onBtnClick) onBtnClick();
    else if (onClose) onClose();
    else setOpen(false);
  };

  useEffect(() => {
    !message && open && setOpen && setOpen(false);
  }, [message]);

  return (
    <Modal
      open={open}
      onClose={closeHandler}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 500,
        },
      }}
      sx={{
        "&.MuiModal-root": {
          zIndex: 2500,
        },
      }}
    >
      <Fade in={open}>
        <Box className={styles.centre}>
          <div className={styles.cont}>
            <p
              dangerouslySetInnerHTML={{
                __html: message,
              }}
            ></p>
            <button
              onClick={btnClickHandler}
              className={
                btnBackgroundColor
                  ? styles.selectedAlertButton
                  : styles.alertButton
              }
            >
              {btnText}
            </button>
          </div>
        </Box>
      </Fade>
    </Modal>
  );
};

export default AlertModalV5;
