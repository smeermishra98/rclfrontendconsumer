import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Modal from "react-responsive-modal";
import crossIcon from "../../assets/svg/metroCross.svg";
import {
    setBookingDetails,
    setCart,
    setSelectedTime
} from "../../src/slice/localcartSlice";
import radiologyModalStyles from "../Header/DesktopHeaderComponents/Radiology/RadiologyModal.module.css";
import { emptyCart } from "../Header/headerSlice";

const RedcliffeImaging = () => {
  const modalStyle = {
    width: "auto",
  };

  const router = useRouter();
  const dispatch = useDispatch();
  const familyCartDetails = useSelector(
    (state) => state.CartPageSlice.familyCartData
  );
  const localCartData = useSelector((state) => state.LocalCartSlice.localCart);
  const [cartLength, setCartLength] = useState(0);
  const [openImg, setOpenImg] = useState(false);
  const onCloseModalImg = () => setOpenImg(false);

  useEffect(() => {
    Array.isArray(localCartData) && setCartLength(localCartData.length);
  }, [localCartData]);

  const onRadiologyClick = () => {
    if (cartLength) {
      setOpenImg(true);
    } else {
      window.location.href = `${process.env.BASE_URL}/imaging`;
    }
  };

  const handleEmptyCartSubmit = () => {
    try {
      const userProfile = JSON.parse(localStorage.getItem("user"));
      const token = userProfile && userProfile.token;
      dispatch(setCart([]));
      dispatch(setBookingDetails({}));
      dispatch(setSelectedTime({}));
      if (token) {
        dispatch(emptyCart({ token: token }));
        localStorage.removeItem("localCart");
        setTimeout(() => {
          window.location.href = `${process.env.BASE_URL}/imaging`;
        }, 1000);
      } else {
        localStorage.removeItem("localCart");

        window.location.href = `${process.env.BASE_URL}/imaging`;
      }
    } catch {
      localStorage.removeItem("localCart");
      window.location.href = `${process.env.BASE_URL}/imaging`;
    }
  };

  return (
    <>
      <div onClick={onRadiologyClick} style={{ cursor: "pointer" }}>
        Redcliffe Imaging
      </div>

      {/* MODAL TO SHOW IF CART IS NOT EMPTY  */}
      <Modal
        open={openImg}
        onClose={onCloseModalImg}
        center
        styles={{
          modal: modalStyle,
        }}
        closeIcon={crossIcon}
      >
        {/* <div onClick={onCloseModalImg} className={radiologyModalStyles.modalCloseButton}>
          <CrossIcon />
        </div> */}
        <div className={radiologyModalStyles.container}>
          <h2 className={radiologyModalStyles.ques}>
            Are you sure you want to empty your cart ?
          </h2>
          <div className={radiologyModalStyles.optionsDiv}>
            <span
              className={radiologyModalStyles.option}
              onClick={onCloseModalImg}
            >
              No
            </span>
            <span
              className={radiologyModalStyles.option}
              onClick={handleEmptyCartSubmit}
            >
              Yes
            </span>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default RedcliffeImaging;
