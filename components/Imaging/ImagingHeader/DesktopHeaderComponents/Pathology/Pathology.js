import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { emptyCart } from "../../../../Header/headerSlice";
import crossIcon from "../../../../../assets/svg/metroCross.svg";
import * as headerStyles from "../../DesktopHeader.module.css";
import * as pathologyModalStyles from "./PathologyModal.module.css";
import Modal from "react-responsive-modal";

const modalStyle = {
  width: "550px",
};

const Pathology = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const cartDetails = useSelector((state) => state.BookingSlice.cartData);
  const [cartLength, setCartLength] = useState(0);
  const [openPath, setOpenPath] = useState(false);
  const onCloseModalPath = () => setOpenPath(false);

  useEffect(() => {

    let len = 0;
    if (cartDetails && cartDetails?.length) {
      len = cartDetails[0]?.product?.length ?? 0;
    }
    setCartLength(len);
  }, [cartDetails]);

  const onPathologyClick = () => {
    if (cartLength) {
      setOpenPath(true);
    } else {
      router.push("/");
      // window.location.href = `${process.env.BASE_URL}`;
    }
  };

  const handleEmptyCartSubmit = () => {
    try {
      const userProfile = JSON.parse(localStorage.getItem("user"));
      const token = userProfile && userProfile.token;
      if (token) {
        dispatch(emptyCart({ token: token }));
        setTimeout(() => {
          router.push("/");
          // window.location.href = `${process.env.BASE_URL}`;
        }, 400);
      } else {
        router.push("/");
        // window.location.href = `${process.env.BASE_URL}`;
      }
    } catch {
      router.push("/");
      // window.location.href = `${process.env.BASE_URL}`;
    }
  };
  return (
    <>
      {/* PATHOLOGY TAB */}
      <div
        className={`${headerStyles.navTab}`}
        onClick={onPathologyClick}
        style={{ cursor: "pointer" }}
      >
        <span className={`${headerStyles.navTabText}`}>Pathology</span>
      </div>

      {/* MODAL TO SHOW IF CART IS NOT EMPTY  */}
      <Modal
        open={openPath}
        onClose={onCloseModalPath}
        center
        styles={{
          modal: modalStyle,
        }}
        closeIcon={crossIcon}
      >
        {/* <div onClick={onCloseModalImg} className={pathologyModalStyles.modalCloseButton}>
          <CrossIcon />
        </div> */}
        <div className={pathologyModalStyles.container}>
          <h2 className={pathologyModalStyles.ques}>
            Are you sure you want to empty your cart ?
          </h2>
          <div className={pathologyModalStyles.optionsDiv}>
            <span
              className={pathologyModalStyles.option}
              onClick={onCloseModalPath}
            >
              No
            </span>
            <span
              className={pathologyModalStyles.option}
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

export default Pathology;
