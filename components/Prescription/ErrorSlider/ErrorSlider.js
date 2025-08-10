import React, { useEffect } from "react";
import styles from "./ErrorSlider.module.css";
import { SwipeableDrawer } from "@mui/material";
import {
  getDrawerAnchor,
  getDrawerBorderRadius,
  isMobile,
} from "../../../shared/utils";
import Image from "next/image";

function ErrorSlider({ open, setOpen, error, iconSrc }) {
  useEffect(() => {
    open &&
      window.gtag("event", "rx_upload_error", {
        page_title: "Upload Prescription",
      });
  }, [open]);

  return (
    <>
      <SwipeableDrawer
        anchor={getDrawerAnchor()}
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => {
          setOpen(false);
        }}
        sx={{
          "& .MuiDrawer-paper": {
            // height: getDrawerHeight(),
            borderRadius: getDrawerBorderRadius(),
            overflowY: isMobile() ? "visible" : "scroll",
          },
          "&.MuiDrawer-modal": {
            zIndex: "2100",
          },
        }}
      >
        <div className={styles.error__slider__container}>
          <div className={styles.image}>
            <Image src={iconSrc} alt="error" height={25} width={28} />
          </div>

          <p
            dangerouslySetInnerHTML={{
              __html: error,
            }}
          ></p>

          <button onClick={() => setOpen(false)}>Upload Again</button>
        </div>
      </SwipeableDrawer>
    </>
  );
}

export default ErrorSlider;
