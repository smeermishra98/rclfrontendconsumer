import React, { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setloginSliderstate,
} from "../../../src/slice/LoginPageSlice";
import ProfileIcon from "../../../assets/svg/profile.svg";
import * as styles from "./profile.module.css";
import dynamic from "next/dynamic";
import BackdropLoader from "../../backdropLoader/backdropLoader";
import { ripple } from "../../../shared/utils";
import { getVIP_Status } from "../../../src/slice/userSlice";
import IsVIPMember from "../../homepage/membership/isVIPMember";
import ProfileCrown from "../../../assets/svg/profile-crown.svg";
import { useCart } from "../../../src/providers/cart";

const DesktopProfileMenu = dynamic(
  () => import("../desktopHeader/desktopProfileMenu/desktopProfileMenu"),
  { loading: () => <BackdropLoader />, ssr: false }
);
const MobileProfileDrawer = dynamic(
  () => import("../mobileHeader/mobileProfileDrawer/mobileProfileDrawer"),
  { loading: () => <BackdropLoader />, ssr: false }
);

const Profile = () => {
  const dispatch = useDispatch();
  const profileRef = useRef(null);
  const [isMobile, setIsMobile] = useState(true);
  const [login, setLogin] = useState(false);
  const VIP_Status = useSelector(getVIP_Status);
  // 'undefined'  SIGNIFY THAT MENU OR DRAWER IS NOT CALLED YET
  const [showProfileMenu, setShowProfileMenu] = useState(undefined);
  const [openMobileProfileDrawer, setOpenMobileProfileDrawer] =
    useState(undefined);

  const userDetails = useSelector((state) => state.loginPageSlice.userDetails);
  // const customerData = useSelector((state) => state?.loginPageSlice?.useProfile?.profile);
  const { subscriptionInCart } = useCart();

  useEffect(() => {
    if (window && window.screen.width > 480) setIsMobile(false);
    if (window && window.showProfileDrawer === true) {
      setOpenMobileProfileDrawer(true);
      setTimeout(() => {
        window.showProfileDrawer = false;
        document.body.style.pointerEvents = "all";
      }, 1000);
    }
  }, []);

  useEffect(() => {
    if (userDetails?.user?.token) {
      setLogin(true);
      // const token = userDetails?.user?.token
      // !customerData && dispatch(getUserProfile({ token: token }));
    } else {
      setLogin(false);
    }
  }, [userDetails]);

  const profileClickHandler = (e) => {
    ripple(e, 250);

    if (login) {
      // isMobile ? setOpenMobileProfileDrawer(true) : setShowProfileMenu(true);
      setOpenMobileProfileDrawer(true);
      window.Moengage?.track_event("rcl_profile_click", {
version: "v5",});
    } else {
      dispatch(setloginSliderstate(true));
    }
  };

  const gtagEvent = () => {
    gtag("event", "profile_homepage_icon_tap", {
      screen_name: "homepage",
      user: userDetails?.user?.token ? "logged-in" : "not logged-in",
    });
  };

  return (
    <>
      <div style={{ position: "relative" }} onClick={() => gtagEvent()}>
        <div
          className={styles.header_profileSection}
          onClick={profileClickHandler}
          onBlur={() => {
            setTimeout(() => {
              setShowProfileMenu(false);
            }, 200);
          }}
          ref={profileRef}
        >
          <ProfileIcon className={styles.profileIcon} />
        </div>
        {!subscriptionInCart.subscription && VIP_Status ? (
          <ProfileCrown className={styles.vipMember} />
        ) : null}
      </div>

      {showProfileMenu === true || showProfileMenu === false ? (
        <DesktopProfileMenu
          showProfileMenu={showProfileMenu}
          setShowProfileMenu={setShowProfileMenu}
          menuAnchorEl={profileRef.current}
        />
      ) : null}

      {openMobileProfileDrawer === true || openMobileProfileDrawer === false ? (
        <MobileProfileDrawer
          openProfileDrawer={openMobileProfileDrawer}
          setOpenProfileDrawer={setOpenMobileProfileDrawer}
        />
      ) : null}
      <IsVIPMember />
    </>
  );
};

export default Profile;
