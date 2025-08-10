import React, { useState, useEffect } from "react";
import styles from "./QrCode.module.scss";
import Close from "../../../assets/svg/CloseSquare.svg";
import AppStore from "../../../assets/svg/iosLogo.svg";
import PlayStore from "../../../assets/svg/playstoreLogo.svg";
import Image from "next/image";
import { useDeviceType } from "../../../customHooks";

function QrCode() {
  const [show, setShow] = useState<boolean>(true);
  const deviceType = useDeviceType();

  useEffect(() => {
    if (window.sessionStorage.getItem("hideQR")) {
      setShow(false);
    } else {
      setShow(true);
    }
  }, []);

  const hideHandler = () => {
    window.sessionStorage.setItem("hideQR", 'true');
    setShow(false);
  };

  let url =
    "https://static-redcliffelabs.s3.amazonaws.com/media/gallary-file/None/3fad16cf-71b1-45d9-a8c4-d74060822492.png";

  return (
    show &&
    deviceType !== "mobile" && (
      <>
        <div className={styles.qr_code_container}>
          <div className={styles.close_icon} onClick={() => hideHandler()}>
            <Close />
          </div>
          <div className={styles.top}>
            <p>
              Download
              <br />
              <span>Redcliffe Labs</span>
              <br />
              Mobile App
            </p>
          </div>
          <div className={styles.middle}>
            <Image src={url} alt="QR CODE" height={98} width={98} />
          </div>
          <div className={styles.bottom}>
            <div className={styles.app_icon}>
              <AppStore />
            </div>
            <div className={styles.app_icon}>
              <PlayStore />
            </div>
          </div>
        </div>
      </>
    )
  );
}


export default QrCode;
