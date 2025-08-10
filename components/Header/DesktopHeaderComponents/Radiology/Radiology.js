import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { emptyCart } from "../../headerSlice";
import crossIcon from "../../../../assets/svg/metroCross.svg";
import * as headerStyles from "../../DesktopHeader.module.css";
import * as radiologyModalStyles from "./RadiologyModal.module.css";
import Modal from "react-responsive-modal";
import { getLocalCart, setCart, setBookingDetails, setSelectedTime } from "../../../../src/slice/localcartSlice"
const modalStyle = {
  width: "550px",
};

const Radiology = ({ openImgModal, setOpenImgModal }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const familyCartDetails = useSelector(
    (state) => state.CartPageSlice.familyCartData
  );
  const citySelect = useSelector((state) => state.city.citySelect);
  // const cartOnly = useSelector((state) => state.BookingSlice.cartData);
  const [cartLength, setCartLength] = useState(0);
  const [openImg, setOpenImg] = useState(false);
  const localCart = useSelector(getLocalCart);
  useEffect(() => {

    let len = 0;
    // if (cartOnly && Array.isArray(cartOnly)) {
    //   cartOnly[0].pros.forEach((pack) => {
    //     len += cartOnly?.length;
    //   });
    // }\\

    // const LocalCart = reduxCart; // localStorage.getItem("localCart") ? JSON.parse(localStorage.getItem("localCart")) : []

    if (localCart?.length) {

      setCartLength(localCart.length);
    }
    else {
      setCartLength(0);
    }

  }, [localCart]);


  useEffect(() => {
    openImgModal && setOpenImg(true);
  }, [openImgModal])

  const onRadiologyClick = () => {
    if (cartLength) {
      setOpenImg(true);
    } else {
      router.push("/imaging");
      window.location.href = `${process.env.BASE_URL}/imaging`;
    }
  };

  const onCloseModalImg = () => {
    setOpenImgModal !== undefined && setOpenImgModal(false)
    setOpenImg(false)
  };

  const handleEmptyCartSubmit = () => {
    try {
      const userProfile = JSON.parse(localStorage.getItem("user"));
      const token = userProfile && userProfile.token;
      dispatch(setCart([]));
      dispatch(setBookingDetails({}));
      dispatch(setSelectedTime({}))
      if (token) {
        dispatch(emptyCart({ token: token }));
        (setOpenImgModal !== undefined) && setOpenImgModal(false);
        localStorage.removeItem("localCart");
        setTimeout(() => {
          // router.push("/imaging");
          openImgModal === undefined
            ? window.location.href = `${process.env.BASE_URL}/imaging`
            : window.location.href = `/imaging/health-checkup-packages-${citySelect.replaceAll(" ", "_").toLowerCase()}`
        }, 1000);
      } else {
        // router.push("/imaging");
        (setOpenImgModal !== undefined) && setOpenImgModal(false);
        localStorage.removeItem("localCart");
        setTimeout(() => {
          openImgModal === undefined
            ? window.location.href = `${process.env.BASE_URL}/imaging`
            : window.location.href = `/imaging/health-checkup-packages-${citySelect.replaceAll(" ", "_").toLowerCase()}`
        }, 1000)
      }
    } catch {
      localStorage.removeItem("localCart");
      openImgModal === undefined
        ? window.location.href = `${process.env.BASE_URL}/imaging`
        : window.location.href = `/imaging/health-checkup-packages-${citySelect.replaceAll(" ", "_").toLowerCase()}`
    }
  };

  return (
    <>
      {/* RADIOLOGY TAB */}
      <div
        className={`${headerStyles.navTab}`}
        onClick={onRadiologyClick}
        style={{ cursor: "pointer" }}
      >
        <span className={`${headerStyles.navTabText}`}>Radiology</span>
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

Radiology.defaultProps = {
  openImgModal: undefined,
  setOpenImgModal: undefined,
}

export default Radiology;
