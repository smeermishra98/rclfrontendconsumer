import React, { useState, useEffect } from "react";
import styles from "./UnlockBenefits.module.scss";
import { useDispatch, useSelector } from "react-redux";
import { useDeviceType, useLoggedIn } from "../../../customHooks";
import {
  setloginSliderstate,
  setOnLoginSuccess,
} from "../../../src/slice/LoginPageSlice";
import DiscountIcon from "../../../assets/svg/UnlockDiscount.svg";
import ClipboardIcon from "../../../assets/svg/ClipboardCopy.svg";
import AlertSnackbar from "../../CartV2/AlertSnackbar/AlertSnackbar";
import { PrefixApi } from "../../../src/slice/PrefixApi";
import MuiAlert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

function UnlockBenefits({ setShowPackageDetailsDrawer }) {
  const dispatch = useDispatch();
  const isLoggedIn = useLoggedIn();
  const token = useSelector(
    (state) => state.loginPageSlice?.userDetails?.user?.token
  );
  const coupon = JSON.parse(localStorage.getItem("coupon"));
  const device = useDeviceType();

  const [open, setOpen] = useState(false);
  const [generateCoupon, setGenerateCoupon] = useState(false);

  useEffect(() => {
    const header = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
    };

    if (token && generateCoupon) {
      fetch(`${PrefixApi}coupon/customer/unlock-discount/`, header)
        .then((res) => res.json())
        .then((data) => {
          localStorage.setItem("coupon", JSON.stringify(data));
        });
    }
  }, [token, generateCoupon]);

  const copyHandler = () => {
    navigator.clipboard.writeText(coupon?.code);
    setOpen(true);
  };

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }

    setOpen(false);
  };

  return (
    <>
      {token && coupon?.code && (
        <>
          <div
            className={styles.coupon__code__container}
            onClick={() => {
              copyHandler();
            }}
          >
            <div className={styles.coupon__left}>
              <div className={styles.discount__icon}>
                <DiscountIcon />
              </div>
              <p>
                Get <strong>{coupon?.discount}% discount </strong>
                with this coupon code
              </p>
            </div>
            <div className={styles.coupon__right}>
              <div className={styles.code__wrapper}>
                <p>{coupon?.code}</p>
                <ClipboardIcon />
              </div>
            </div>
          </div>
        </>
      )}

      {!token && (
        <div className={styles.unlock__container}>
          <div className={styles.left__div}>
            <p>
              Unlock{" "}
              <span>
                special <br /> discount{" "}
              </span>
              on <br /> this package
            </p>
          </div>
          <div
            className={styles.right__div}
            onClick={() => {
              dispatch(setloginSliderstate(true));
              setGenerateCoupon(true);
            }}
          >
            <p>
              Login to Unlock
              <span> 🔓 </span>
            </p>
          </div>
        </div>
      )}

      <Snackbar open={open} autoHideDuration={5000} onClose={handleClose}>
        <Alert
          onClose={handleClose}
          // severity="success"
          sx={{
            width: "100%",
            backgroundColor: "#2e2e2e",
            fontSize: `${device === "mobile" ? "1.5rem" : "1.2rem"}`,
            margin: "0 auto",
          }}
        >
          Discount code copied to clipboard 🎉
        </Alert>
      </Snackbar>
    </>
  );
}

export default UnlockBenefits;
