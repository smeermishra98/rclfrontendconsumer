import React, { useState, useRef, useEffect } from "react";
import ProfileIcon from "../../../../assets/svg/user.svg";
import { BsChevronDown } from "react-icons/bs";
import * as profileStyles from "./Profile.module.css";
import ProfileMenu from "../ProfileMenu/ProfileMenu";

import {
  selectloginSlider,
  setloginSliderstate,
  selectVerifySlider,
  selectOnCloseDisableLoginSlider,
  setUserDetails,
  setDocToggle,
  getUserProfile,
} from "../../../../src/slice/LoginPageSlice";
import { useDispatch, useSelector } from "react-redux";

const Profile = () => {
  const profileRef = useRef(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [login, setLogin] = useState(false);

  const dispatch = useDispatch();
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
        setDocToggle(true);
        
      }
    }
    catch {
      // setLogin(false)
      // dispatch(clearUserDetails());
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

  const handleProfileClick = () => {

    if (login) {
      // Track moengage event
      window.Moengage?.track_event("rcl_profile_click");
      setShowProfileMenu(true);
    } else {
      dispatch(setDocToggle(true));
      dispatch(setloginSliderstate(true));
      
    }
  };

  return (
    <>
      <div
        className={profileStyles.header_profileSection}
        onBlur={() => {
          setTimeout(() => {
            setShowProfileMenu(false);
          }, 200);
        }}
        ref={profileRef}
      >
        <ProfileIcon className={profileStyles.profileIcon} />
        <span
          onClick={handleProfileClick}
          className={profileStyles.profileText}
        >
          &nbsp;Profile
          <BsChevronDown className={profileStyles.dropDownIcon} />
        </span>
        {showProfileMenu ? (
          <div className={profileStyles.dropDownlist}>
            <ProfileMenu
              showProfileMenu={showProfileMenu}
              setShowProfileMenu={setShowProfileMenu}
              menuAnchorEl={profileRef.current}
              menuFontSize="1rem"
            />

            {/* <ToggleMenu
            setCartLength={setCartLength}
            isLoginfun={setLogin}
          /> */}
          </div>
        ) : null}
      </div>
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
  );
};

export default Profile;
