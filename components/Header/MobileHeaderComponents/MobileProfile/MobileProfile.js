import React, { useState, useEffect } from "react"
import { FaUserAlt } from "react-icons/fa";
import * as mobileHeaderStyles from "../../MobileHeader.module.css"
import MobileProfileDrawer from "../MobileProfileDrawer/MobileProfileDrawer"

import {
  selectloginSlider,
  setloginSliderstate,
  selectVerifySlider,
  selectOnCloseDisableLoginSlider,
  setUserDetails,
  getUserProfile,
} from "../../../../src/slice/LoginPageSlice";
import { useSelector, useDispatch } from "react-redux";


const MobileProfile = () => {
  const dispatch = useDispatch();

  const [openProfileDrawer, setOpenProfileDrawer] = useState(false);
  const [login, setLogin] = useState(false);

  const loginSlider = useSelector(selectloginSlider);
  const verifySlider = useSelector(selectVerifySlider);
  const onCloseLoginSliderDeactive = useSelector(selectOnCloseDisableLoginSlider);
  const userDetails = useSelector((state) => state.loginPageSlice.userDetails);
  const customerData = useSelector((state) => state?.loginPageSlice?.useProfile?.profile);

  useEffect(() => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const token = user && user?.token;
      if (token) {
        dispatch(setUserDetails(user));
        setLogin(true);
      }
    }
    catch {
      // setLogin(false)
      // dispatch(clearUserDetails());
    }
    if (window && window.showProfileDrawer === true) {
      setOpenProfileDrawer(true);
    }
  }, [])

  useEffect(() => {
    if (userDetails?.user) {
      setLogin(true);
      const token = userDetails?.user?.token
      !customerData && dispatch(getUserProfile({ token: token }));
    }
    else {
      setLogin(false);
    }
  }, [userDetails])

  const handleMobileProfileClick = () => {
    if (login) {
      // Track moengage event
      window.Moengage?.track_event("rcl_profile_click",{
      version: "v5",});
      setOpenProfileDrawer(true);
    } else {
      dispatch(setloginSliderstate(true));
    }
  };

  return (
    <>
      <div className={mobileHeaderStyles.iconContainer} onClick={handleMobileProfileClick}>
        <FaUserAlt className={mobileHeaderStyles.profileIcon} />
      </div>
      {openProfileDrawer && <MobileProfileDrawer setOpenProfileDrawer={setOpenProfileDrawer} />}
      {/* <Drawer
        anchor="right"
        open={loginSlider}
        onClose={() => {
          if (onCloseLoginSliderDeactive) {

          } else {
            dispatch(setloginSliderstate(false));
          }
        }}
      >
        <Login />
      </Drawer>
      <Drawer
        anchor="right"
        open={verifySlider}
        onClose={() => dispatch(setVerifyOtpSliderstate(false))}
      >
        <VerifyOtp />
      </Drawer> */}
    </>
  )
}

export default MobileProfile;