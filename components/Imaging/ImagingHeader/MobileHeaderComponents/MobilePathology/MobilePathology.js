import React, { useState, useEffect } from "react"
import { useSelector } from "react-redux";
import { useRouter } from "next/router";
import { ListItem, ListItemButton, ListItemText, ListItemIcon } from "@mui/material";
import { emptyCart } from "../../../../Header/headerSlice";
import crossIcon from "../../../../../assets/svg/metroCross.svg"
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import * as mobileMenuStyles from "../MobileMenuDrawer/MobileMenuDrawer.module.css"
import * as mobilePathologyStyles from "./MobilePathology.module.css"
import Modal from "react-responsive-modal";

const MobilePathology = ({ setOpenMobileMenuDrawer }) => {
  const router = useRouter();
  const cartDetails = useSelector((state) => state.BookingSlice.cartData);
  const [cartLength, setCartLength] = useState(0);
  const [openPath, setOpenPath] = useState(false);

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
      document.getElementById("mobile-menu").style.visibility = "hidden";
    } else {
      router.push("/");
      // window.location.href = `${process.env.BASE_URL}`
    }
  };

  const onCloseModalPath = () => {
    setOpenPath(false);
    setOpenMobileMenuDrawer(false);
  }

  const handleEmptyCartSubmit = () => {
    try {
      const userProfile = JSON.parse(localStorage.getItem("user"));
      const token = userProfile && userProfile.token;
      if (token) {
        dispatch(emptyCart({ token: token }));
        setTimeout(() => {
          router.push("/");
          // window.location.href = `${process.env.BASE_URL}`;
          setOpenMobileMenuDrawer(false);
        }, 400);
      } else {
        router.push("/");
        // window.location.href = `${process.env.BASE_URL}`;
        setOpenMobileMenuDrawer(false);
      }
    } catch {
      router.push("/");
      // window.location.href = `${process.env.BASE_URL}`;
    }
  };

  return (
    <>
      {/* PATHOLOGY TAB */}
      <ListItem onClick={onPathologyClick} className={mobileMenuStyles.listItem}>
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
            Pathology
          </ListItemText>
          <ListItemIcon sx={{ alignSelf: "center", display: "flex", justifyContent: "flex-end" }}>
            <ArrowForwardIosIcon className={mobileMenuStyles.forwardIcon} />
          </ListItemIcon>
        </ListItemButton>
      </ListItem>

      {/* MODAL TO SHOW IF CART IS NOT EMPTY  */}
      <Modal
        open={openPath}
        onClose={onCloseModalPath}
        center
        classNames={{
          modal: mobilePathologyStyles.modal
        }}
        closeIcon={crossIcon}
      >
        <div className={mobilePathologyStyles.container}>
          <h2 className={mobilePathologyStyles.ques}>
            Are you sure you want to empty your cart ?
          </h2>
          <div className={mobilePathologyStyles.optionsDiv}>
            <span
              className={mobilePathologyStyles.option}
              onClick={onCloseModalImg}
            >
              No
            </span>
            <span
              className={mobilePathologyStyles.option}
              onClick={handleEmptyCartSubmit}
            >
              Yes
            </span>
          </div>
        </div>
      </Modal>
    </>
  );
}

export default MobilePathology;