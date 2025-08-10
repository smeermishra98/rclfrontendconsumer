import React, { useState, useEffect } from "react";
import Image from "next/legacy/image";

// styles
import styles from "./alertModal.module.css";

// External Assests
import { Modal } from "@mui/material";
import Box from "@mui/material/Box";

const ModalDetails = ({
  iconSrc,
  altText,
  imgWidth,
  imgHeight,
  drawerDesc,
  btnText,
  setOpenAlertModal,
}) => {
  return (
    <>
      <div className={styles.alertDrawer} id="alertBox">
        <div
          className={styles.alertDrawer__icon}
          style={{ width: imgWidth, height: imgHeight }}
        >
          <Image
            src={iconSrc}
            alt={altText}
            width={imgWidth}
            height={imgHeight}
            layout="responsive"
          />
        </div>
        <p className={styles.alertDrawer__desc} dangerouslySetInnerHTML={{__html: drawerDesc}} />
        <div
          className={styles.alertDrawer__btn}
          onClick={() => setOpenAlertModal(false)}
        >
          {btnText}
        </div>
      </div>
    </>
  );
};

const AlertModalV2 = ({
  openAlertModal,
  setOpenAlertModal,
  imgHeight,
  imgWidth,
  btnText,
  iconSrc,
  altText,
  drawerDesc,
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
    width: windowWidth > 720 ? 640 : 320,
    outline: "none",
  };

  return (
    <Modal
      open={openAlertModal}
      onClose={() => setOpenAlertModal(false)}
      aria-labelledby="alert-modal-title"
      aria-describedby="alert-modal-description"
    >
      <Box sx={style}>
        <ModalDetails
          iconSrc={iconSrc}
          altText={altText}
          imgWidth={imgWidth}
          imgHeight={imgHeight}
          drawerDesc={drawerDesc}
          btnText={btnText}
          setOpenAlertModal={setOpenAlertModal}
        />
      </Box>
    </Modal>
  );
};

export { AlertModalV2 as default, ModalDetails };
