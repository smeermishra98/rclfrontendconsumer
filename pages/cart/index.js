import React, { useEffect, useState } from "react";
import CartDesktop from "./CartDesktop";
import CartMobile from "./CartMobile";
import styles from "./cart.module.css";
import { useSelector, useDispatch } from "react-redux";
import DesktopHeader from "../../components/Header/DesktopHeader";
import {
  setloginSliderstate,
  selectloginSlider,
  setOnCloseEventLoginSlider,
  selectUserDetails,
} from "../../src/slice/LoginPageSlice";
import Loader from "../../components/Loader/Loader";

const NewCart = () => {
  const [UserInLoacalStorage, setUserInLoacalStorage] = useState(false);
  const loginSliderSt = useSelector(selectloginSlider);
  const userDetailState = useSelector(selectUserDetails);
  const dispatch = useDispatch();

  useEffect(() => {
    const userDetails = JSON.parse(localStorage?.getItem("user"));
    setUserInLoacalStorage(
      JSON.parse(localStorage?.getItem("user")) ? true : false
    );
    if (userDetailState?.user?.token || userDetails?.token) {
      dispatch(setloginSliderstate(false));
    } else {
      dispatch(setloginSliderstate(true));
      dispatch(setOnCloseEventLoginSlider(true));
    }
  }, []);



  return (
    <div>
      <div className={styles.DeskCart}>
        <DesktopHeader />
        {UserInLoacalStorage || userDetailState?.user ? (
          <CartDesktop
            refresh={userDetailState?.user || UserInLoacalStorage}
            user={userDetailState?.user}
          />
        ) : (
          <Loader />
        )}
      </div>
      
      <div className={styles.mobileCart}>
        <CartMobile />
      </div>
    </div>
  );
};

export default NewCart;
