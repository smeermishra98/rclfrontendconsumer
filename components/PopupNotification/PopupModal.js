import React, { useState, useEffect } from "react";
import Image from "next/legacy/image";
import CloseIcon from "@mui/icons-material/Close";
import styles from "./popup.module.css";
import { Modal, Box } from "@mui/material";
import { timelineClasses } from "@mui/lab";

let popUpTimeoutId = "";

function PopupModal({ footerTel, free, time, hide, free1 }) {
  const number = footerTel;
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const numberHref = `tel:+91 ${number}`;
  const onOpenModal = () => setOpenSuccessModal(true);

  useEffect(() => {
    popUpTimeoutId && clearTimeout(popUpTimeoutId);
    popUpTimeoutId = setTimeout(() => {
      onOpenModal();
    }, time);
  }, [time]);

  return (
    <>
      {hide && (
        <Modal
          classNames={{
            overlay: "customOverlay",
            modal: "notificationPopup_modal",
            root: "notificationPopup_modal_root",
          }}
          open={openSuccessModal}
          onClose={() => setOpenSuccessModal(false)}
          center
        >
          <Box className={styles.centreModal}>
            <div className={styles.main_container}>
              <div className={styles.popup_container}>
                <div className={styles.popup_sec1}>
                  <div className={styles.popup_sec1Logo}>
                    <Image
                      src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/119541da-addd-4248-a768-913ca17b433d.png"
                      alt="Redcliffe Logo"
                      width={120}
                      height={47}
                    />

                    <CloseIcon
                      onClick={() => setOpenSuccessModal(false)}
                      className={styles.closeIcon}
                    />
                  </div>

                  <div className={styles.popup_sec1Text}>
                    <p>
                      Didn&apos;t find
                      <br /> the test you are
                      <br /> looking for?
                    </p>
                  </div>
                </div>

                <div className={styles.popup_sec2}>
                  <div className={styles.popup_sec2Cards}>
                    <div className={styles.popup_sec2Card}>
                      <Image
                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/748fbd16-bd3d-42cf-b908-f3a9218e6776.svg"
                        alt="Home Icon"
                        width={36}
                        height={39}
                      />
                      <p className={styles.sec2card_Heading}>3600+ Tests Available</p>
                      <p className={styles.sec2card_Para}>Diabetes, Kidney, Liver, Vitamin, Thyroid, Heart tests</p>
                    </div>

                    <div className={styles.popup_sec2Card}>
                      <Image
                        src="https://static-redcliffelabs.s3.amazonaws.com/media/gallary-file/None/1f74a9bd-1789-4dd6-be80-5d954e915856.svg"
                        alt="Delivery Man"
                        width={36}
                        height={39}
                      />
                      <p className={styles.sec2card_Heading}>Guaranteed Report Correctness</p>
                      <p className={styles.sec2card_Para}>or 100% Moneyback</p>
                    </div>

                    <div className={styles.popup_sec2Card}>
                      <Image
                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/4de6b783-86f3-4919-b59d-c6dc59ceb58e.svg"
                        alt="Offer Icon"
                        width={36}
                        height={39}
                      />
                      <p className={styles.sec2card_Heading}>Upto 50% Off on Blood Tests</p>
                      <p className={styles.sec2card_Para}>Get Instant Discount with VIP Membership</p>
                    </div>
                  </div>

                  <div className={styles.popup_sec2Btn}>
                    <p>To book tests today!</p>
                    <a href={numberHref} className={styles.sec2CallBtn}>
                      Call {number}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Box>
        </Modal>
      )}
    </>
  );
}

PopupModal.defaultProps = {
  number: "898 898 8787",
  time: 60000,
};

export default PopupModal;
