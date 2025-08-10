import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { BiChevronLeft } from "react-icons/bi";
import { ROUTE_CHANGE_ANIMATION } from "../../shared/variables";
import ConfirmModal from "../Prescription/confirm-modal/confirmModal";
import InfoIcon from "../../assets/svg/info_icon.svg";
import styles from "./mobileTitleBar.module.css";

import { ripple } from "../../shared/utils";

const MobileTitleBar = ({
  title,
  subTitle,
  onBack,
  confirmMsg,
  showConfirmModal,
  style={},
  smartReport,
  infoBtnClick
}) => {
  const router = useRouter();

  // confirm modal states
  const [openConfirmModal, setOpenConfirmModal] = useState(false);
  const [confirmModalRes, setConfirmModalRes] = useState(false); // false signifies 'No'

  const backClickHandler = (e) => {
    if (showConfirmModal === true && confirmModalRes === false) {
      setOpenConfirmModal(true);
    }
    if (showConfirmModal === false || confirmModalRes === true) {
      if (onBack) onBack();
      else {
        ripple(e, 150);
        ROUTE_CHANGE_ANIMATION.type = "back";
        router.back();
      }
      setConfirmModalRes(false);
    }
  };

  useEffect(() => {
    if (confirmModalRes) {
      backClickHandler();
    }
  }, [confirmModalRes]);

  return (
    <div className={styles.bar} id="mobile_title_bar" style={style}>
      <div className={styles.iconCont} onClick={backClickHandler}>
        <BiChevronLeft className={styles.icon} />
      </div>
      <div className={styles.text}>
        <div className={styles.title}>
          <p>{title}</p>
          {smartReport && (
          <div className={styles.infoIcon} onClick={infoBtnClick}>
            <InfoIcon style={{ width: '100%', height: '100%' }} />
          </div>
          )}
        </div>
        {subTitle && <span className={styles.subTitle}>{subTitle}</span>}
      </div>

      {/* Confirm Modal */}
      <ConfirmModal
        confirmMsg={confirmMsg}
        openConfirmModal={openConfirmModal}
        setOpenConfirmModal={setOpenConfirmModal}
        setConfirmModalRes={setConfirmModalRes}
      />
    </div>
  );
};

MobileTitleBar.defaultProps = {
  title: "", //Test Page
  subTitle: "", //Checking...
  confirmMsg: "Are you sure you want to exit?",
  showConfirmModal: false,
  smartReport: false,
  infoBtnClick: () => {}
};

export default MobileTitleBar;
