import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import dynamic from "next/dynamic";

// -------------SVGS---------------
import CalenderIcon from "../../assets/svg/CalendarV2.svg";
import CalenderRedIcon from "../../assets/svg/CalendarRed.svg";
import BagIcon from "../../assets/svg/Bag.svg";
import BagIconRed from "../../assets/svg/BagRed.svg";
import ProfileIcon from "../../assets/svg/ProfileV2.svg";
import ProfileIconRed from "../../assets/svg/ProfileRed.svg";
// -------------END SVGS-----------

import styles from "./BottomNavBarMobile.module.css";
import { getURLObj, ripple } from "../../shared/utils";
import { setOnLoginSuccess, setloginSliderstate } from "../../src/slice/LoginPageSlice";
import { useLoggedIn } from "../../customHooks";
const MyProfile = dynamic(() => import("../MyProfileV5/MyProfile"), {
  ssr: true,
});

const BottomNavBarMobile = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const isLoggedIn = useLoggedIn();
  const [activeTab, setActiveTab] = useState("/");

  // Handling Pill Position
  const setPillPos = (currentUrl) => {
    let ele = document.getElementById("bottom-nav-bar-hr");
    if (ele) {
      ele.style.display = "block";
      if (currentUrl === "/") {
        ele.style.left = "calc(15vw - 6px)";
      } else if (
        currentUrl?.includes("/dashboard/orders") && !currentUrl.includes("#")
      ) {
        ele.style.left = "calc(50vw - 6px)";
      } else if (currentUrl.includes("profile-menu")) {
        ele.style.left = "calc(85vw - 6px)";
      } else {
        ele.style.display = "none";
      }
    }
  };

  // handling active tabs, pill position and drawer on router change
  useEffect(() => {
    if (router.asPath) {
      if (router?.asPath?.includes("profile-menu")) {
        setActiveTab("profile-menu");
        // isLoggedIn === false && dispatch(setloginSliderstate(true));
      } else {
        setActiveTab(router.asPath);
      }
      setPillPos(router.asPath);
    }
  }, [router, isLoggedIn]);

  // Handle Click on Navigation Items
  const handleTabClick = (e, currentPath) => {
    ripple(e, 350);
    if (router.asPath !== currentPath) {
      setPillPos(currentPath);
      setActiveTab(currentPath);
      router.push(currentPath);
    }
  };

  // Handle Profile Icon Click
  const handleProfileClick = (e) => {
    ripple(e, 350);

    if (activeTab !== "profile-menu") {
      if (isLoggedIn) {
        router.push({
          ...getURLObj(router.asPath),
          hash: "profile-menu",
        });
      } else {
        dispatch(setOnLoginSuccess({
          pathToPush: {
            ...getURLObj(router.asPath),
            hash: "profile-menu",
          }
        }))
        dispatch(setloginSliderstate(true));
      }
    }
  };

  //----------------------------------------------event----------------------------------
  const bookTestEvent = () => {
    window?.gtag("event", "rcl_book_test_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });

    window?.Moengage?.track_event("rcl_book_test_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });
  }

  const bookingReportsEvent = () => {
    window?.gtag("event", "rcl_booking_report_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });

    window?.Moengage?.track_event("rcl_booking_report_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });
  }

  const profileEvent = () => {
    window?.gtag("event", "rcl_profile_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });
    window?.Moengage?.track_event("rcl_profile_click", {
      screen_name: `https://redcliffelabs.com/${router?.asPath}`
    });
  }

  return (
    <>
      <div className={styles.bottomNav}>
        <div
          id="bottomNav__bookATest"
          className={`${styles.bottomNav__item} ${styles.bottomNav__item__home}`}
          onClick={(e) => {
            handleTabClick(e, "/");
            // Track Moengage event
            // window.Moengage?.track_event("rcl_home_click", { version: 'v5' });
            bookTestEvent();
          }}
        >
          {activeTab === "/" ? <CalenderRedIcon /> : <CalenderIcon />}
          <span
            className={`${styles.bottomNav__text} ${activeTab === "/" ? styles.bottomNav__textActive : ""
              }`}
          >
            Book a Test
          </span>
        </div>

        <div
          id="bottomNav__reports"
          className={`${styles.bottomNav__item} ${styles.bottomNav__item__reports}`}
          onClick={(e) => {
            handleTabClick(e, "/dashboard/orders?tab=bookings");
            // Track Moengage event
            // window.Moengage?.track_event("rcl_activity_click", { version: 'v5' });
            bookingReportsEvent();
          }}
        >
          {activeTab?.includes("/dashboard/orders") ? (
            <BagIconRed />
          ) : (
            <BagIcon />
          )}
          <span
            className={`${styles.bottomNav__text} ${activeTab?.includes("/dashboard/orders")
              ? styles.bottomNav__textActive
              : ""
              }`}
          >
            Bookings & Reports
          </span>
        </div>

        <div
          id="bottomNav__profile"
          className={`${styles.bottomNav__item} ${styles.bottomNav__item__profile}`}
          onClick={() => {
            handleProfileClick();
            // Track Moengage event
            // window.Moengage?.track_event("rcl_profile_click", { version: 'v5' });
            profileEvent();
          }}
        >
          {activeTab === "profile-menu" ? <ProfileIconRed /> : <ProfileIcon />}
          <span
            className={`${styles.bottomNav__text} ${activeTab === "profile-menu" ? styles.bottomNav__textActive : ""
              }`}
          >
            Profile
          </span>
        </div>

        <hr id="bottom-nav-bar-hr" className={styles.pill} />
      </div>
      {activeTab === "profile-menu" && (isLoggedIn ? <MyProfile /> : null)}
    </>
  );
};

export default BottomNavBarMobile;
