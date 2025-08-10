import React, { useState, useEffect } from "react"
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/router";
import { ListItem, ListItemButton, ListItemText, ListItemIcon } from "@mui/material";
import { emptyCart } from "../../headerSlice";
import { setCart, setBookingDetails, getLocalCart, setSelectedTime } from "../../../../src/slice/localcartSlice";
import crossIcon from "../../../../assets/svg/metroCross.svg"
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import * as mobileMenuStyles from "../MobileMenuDrawer/MobileMenuDrawer.module.css"
import * as mobileRadiologyStyles from "./MobileRadiology.module.css"
import Modal from "react-responsive-modal";

const MobileRadiology = ({ setOpenMobileMenuDrawer, openMobileImgModal, setOpenMobileImgModal }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const familyCartDetails = useSelector((state) => state.CartPageSlice.familyCartData);
  const cartItems = useSelector(getLocalCart);
  const [cartLength, setCartLength] = useState(0);
  const [openImg, setOpenImg] = useState(false);

  const citySelect = useSelector((state) => state.city.citySelect);

  useEffect(() => {

    // let len = 0;
    // if (typeof cartItems === Array) {
    //   cartItems.forEach((pack) => {
    //     len += pack?.members?.length
    //   })
    // }
    setCartLength(cartItems.length);
  }, [cartItems]);

  useEffect(() => {
    openMobileImgModal && setOpenImg(true);
  }, [openMobileImgModal])

  const onRadiologyClick = () => {

    if (cartLength) {

      setOpenImg(true);
      document.getElementById("mobile-menu").style.visibility = "hidden";
    } else {
      // router.push("/imaging");
      window.location.href = `${process.env.BASE_URL}/imaging`
    }
  };

  const onCloseModalImg = () => {
    (setOpenMobileImgModal !== undefined) && setOpenMobileImgModal(false);
    setOpenImg(false);
    setOpenMobileMenuDrawer && setOpenMobileMenuDrawer(false);
  }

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
        setOpenMobileMenuDrawer && setOpenMobileMenuDrawer(false);
        (setOpenMobileImgModal !== undefined) && setOpenMobileImgModal(false);
        setTimeout(() => {
          // router.push("/imaging");
          openMobileImgModal === undefined
            ? window.location.href = `${process.env.BASE_URL}/imaging`
            : window.location.href = `/imaging/health-checkup-packages-${citySelect.replaceAll(" ", "_").toLowerCase()}`
        }, 1000);
      } else {
        // router.push("/imaging");
        setOpenMobileMenuDrawer && setOpenMobileMenuDrawer(false);
        (setOpenMobileImgModal !== undefined) && setOpenMobileImgModal(false);
        localStorage.removeItem("localCart");
        setTimeout(() => {
          openMobileImgModal === undefined
            ? window.location.href = `${process.env.BASE_URL}/imaging`
            : window.location.href = `/imaging/health-checkup-packages-${citySelect.replaceAll(" ", "_").toLowerCase()}`
        }, 1000)
      }
    } catch {
      localStorage.removeItem("localCart");
      openMobileImgModal === undefined
        ? window.location.href = `${process.env.BASE_URL}/imaging`
        : window.location.href = `/imaging/health-checkup-packages-${citySelect.replaceAll(" ", "_").toLowerCase()}`
    }
  };

  return (
    <>
      {/* RADIOLOGY TAB */}
      {openMobileImgModal === undefined &&
        <ListItem onClick={onRadiologyClick} className={mobileMenuStyles.listItem}>
          <ListItemButton className={mobileMenuStyles.listButton}>
            <ListItemText
              sx={{
                '& .MuiTypography-root': {
                  fontSize: "2.2rem",
                  fontFamily: "Jost",
                  color: "#707070"
                }
              }}
            >
              Radiology
            </ListItemText>
            <ListItemIcon sx={{ alignSelf: "center", display: "flex", justifyContent: "flex-end" }}>
              <ArrowForwardIosIcon className={mobileMenuStyles.forwardIcon} />
            </ListItemIcon>
          </ListItemButton>
        </ListItem>
      }
      {/* MODAL TO SHOW IF CART IS NOT EMPTY  */}
      <Modal
        open={openImg}
        onClose={onCloseModalImg}
        center
        classNames={{
          modal: mobileRadiologyStyles.modal
        }}
        closeIcon={crossIcon}
      >
        <div className={mobileRadiologyStyles.container}>
          <h2 className={mobileRadiologyStyles.ques}>
            Are you sure you want to empty your cart ?
          </h2>
          <div className={mobileRadiologyStyles.optionsDiv}>
            <span
              className={mobileRadiologyStyles.option}
              onClick={onCloseModalImg}
            >
              No
            </span>
            <span
              className={mobileRadiologyStyles.option}
              onClick={handleEmptyCartSubmit}
            >
              Yes
            </span>
          </div>
        </div>
      </Modal>

      {/* <Modal
        open={openImg}
        onClose={onCloseModalImg}
        center
        classNames={{
          overlay: "customFooterOverlay",
          modal: "customFooterModal",
        }}
      >
        <div onClick={onCloseModalImg} className="modalCloseButton">
          <img className="crossButton" src={metroCross} alt="" />
        </div>
        <div className="footer-modal">
          <h2>Are you sure you want to empty your cart ?</h2>
          <div className="modal-inner">
            <Link to="/" className="modal-link" onClick={onCloseModalImg}>
              No
            </Link>
            <div className="modal-link" onClick={handleSubmit}>
              Yes{" "}
            </div>
          </div>
        </div>
      </Modal> */}
    </>
  );
}

MobileRadiology.defaultProps = {
  openMobileImgModal: undefined,
  setOpenMobileImgModal: undefined,
  setOpenMobileMenuDrawer: undefined,
}

export default MobileRadiology;

