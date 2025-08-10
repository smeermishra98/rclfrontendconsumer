import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useCart } from "../../../src/providers/cart";
import { useDeviceType } from "../../../customHooks";

import ConfirmModalV5 from "../ConfirmModalV5/ConfirmModalV5";
import { cartSteps } from "../CartStepsCont/CartStepsCont";

import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import styles from "./EditExitButton.module.css";

const EditExitButton = () => {
  const router = useRouter();
  const { loading, setEditBookingData, deleteCart } = useCart()
  const deviceType = useDeviceType();

  const [openConfirmModal, setOpenConfirmModal] = useState(false);
  const [confirmModalRes, setConfirmModalRes] = useState(false);

  useEffect(() => {
    if (router?.query?.booking && (deviceType === 'mobile') && sessionStorage.getItem('booking-edit')) {
      setOpenConfirmModal(true);
    }
  }, [router])

  const exitEditMode = async () => {
    window.sessionStorage.removeItem('booking-edit') // redundant
    await deleteCart();
    setEditBookingData(null);
    localStorage?.removeItem('selectedMemberSorting');
    let stepsToGoBack = (deviceType === 'mobile') ? 1 : 0;

    if (!window.location.href.includes('edit')) {
      let hash = window.location.hash?.slice(1);
      for (let index = 0; index < cartSteps.length; index++) {
        if (hash === cartSteps[index].href) {
          stepsToGoBack += (index + 1);
          break;
        }
      }
    }
    window.history.go(-stepsToGoBack);
  }

  useEffect(() => {
    if (confirmModalRes) {
      exitEditMode();
      window.sessionStorage.removeItem("cartInitialized");
    }
  }, [confirmModalRes])

  const confirmModalCloseHandler = () => {
    if (!confirmModalRes) {       //redundant check
      if (deviceType === 'mobile')
        router.push('/checkout')
      !loading && setOpenConfirmModal(false)
    }
  }

  return (
    <>
      <div className={styles.exit} onClick={() => setOpenConfirmModal(true)}>
        <LogoutRoundedIcon />
        <span>{deviceType === 'mobile' ? "Cancel" : "Cancel Edit Process"}</span>
      </div>

      <ConfirmModalV5
        confirmMsg={"Are you sure you want to exit?"}
        openConfirmModal={openConfirmModal}
        setOpenConfirmModal={setOpenConfirmModal}
        setConfirmModalRes={setConfirmModalRes}
        showCircularProgress={loading}
        onClose={confirmModalCloseHandler}
      />
    </>
  )
}

export default EditExitButton;