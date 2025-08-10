import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";
import Image from "next/image";

import City from "./City/City";
import DesktopCart from "./DesktopCart/DesktopCart";
import Menu from "./Menu/Menu";
import DesktopSearch from "./DesktopSearch/DesktopSearch";

// import redcliffeLogo from "../../assets/images/logo.png";
import { ripple } from "../../shared/utils";
import { useLoggedIn } from "../../customHooks/useLoggedIn";
import { setloginSliderstate, setOnLoginSuccess } from "../../src/slice/LoginPageSlice";
import { selectShowHomepageHeaderSearch } from "../../src/slice/sharedSlice";

import CallIcon from "../../assets/svg/call_new.svg";
import UserIcon from "../../assets/svg/user_new.svg";
import CalendarIcon from "../../assets/svg/calendar_new.svg";
import CalendarIconRed from "../../assets/svg/calendar_new_red.svg";
import BagIcon from "../../assets/svg/bag_new.svg";
import BagIconRed from "../../assets/svg/bag_new_red.svg";

import styles from "./header.module.scss";
import { useRouter } from "next/router";

const DesktopSubHeader = () => {
  const router = useRouter();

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

  const supportCallEvent = () => {
    window?.gtag("event", "rcl_call_us_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });

    window?.Moengage?.track_event("rcl_call_us_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });
  }

  return (
    <div className={styles.header__desktop__container}>
      <div className={`${styles.header__desktop__subMenu} main-container`}>
        {/* menu */}
        <Menu />

        {/* book a test, booking and reports */}
        <div className={styles.header__desktop__subMenu__bookings}>
          <Link
            className={styles.header__desktop__subMenu__bookings__option}
            href="/"
            onClick={()=>{bookTestEvent()}}
          >
            {router.pathname === "/" ? <CalendarIconRed /> : <CalendarIcon />}
            <p
              style={{ color: router.pathname === "/" ? "#E00646" : "#2F3032" }}
            >
              Book a Test
            </p>
          </Link>
          <Link
            className={styles.header__desktop__subMenu__bookings__option}
            href="/dashboard/orders"
            onClick={()=>{bookingReportsEvent()}}
          >
            {router.pathname == "/dashboard/orders" ||
            router.pathname === "/bookings/view" ||
            router.pathname === "/bookings/edit" ? (
              <BagIconRed />
            ) : (
              <BagIcon />
            )}
            <p
              style={{
                color:
                  router.pathname == "/dashboard/orders" ||
                  router.pathname === "/bookings/view" ||
                  router.pathname === "/bookings/edit"
                    ? "#E00646"
                    : "#2F3032",
              }}
            >
              Bookings & Reports
            </p>
          </Link>
        </div>

        {/* call */}
        <a
          href="tel:898 898 8787"
          className={styles.header__desktop__subMenu__call}
          onClick={()=>{supportCallEvent()}}
        >
          <CallIcon />
          898 898 8787
        </a>
      </div>
    </div>
  );
};

const DesktopHeader = ({ combinedData }) => {
  const dispatch = useDispatch();
  const isLoggedIn = useLoggedIn();
  const router = useRouter();

  const getShowSearch = () => {
    return router.pathname !== "/" && router.pathname !== "/[city]" && router.pathname !== "/[city]/package" && router.pathname !== "/[city]/tests";
  };
  // states
  const [showSearch, setShowSearch] = useState(getShowSearch());

  const showHomepageHeaderSearch = useSelector(selectShowHomepageHeaderSearch);

  const profileClickHandler = (e) => {
    ripple(e, 250);
    if (isLoggedIn) {
      router.push("/dashboard/userprofile");
      // window.Moengage?.track_event("rcl_profile_click", {
      //   version: "v5",
      // });
    } else {
      dispatch(setloginSliderstate(true));
      dispatch(setOnLoginSuccess({
        pathToPush: "/dashboard/userprofile"
      }))
    }
  };

  useEffect(() => {
    if (router.pathname === "/" || router.pathname === "/[city]" || router.pathname === "/[city]/package" || router.pathname === "/[city]/tests") {
      setShowSearch(showHomepageHeaderSearch);
    }
  }, [showHomepageHeaderSearch]);

  // ----------------------Events--------------------
  const logoEvent = () => {
    window?.gtag("event", "rcl_header_logo_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });
    window?.Moengage?.track_event("rcl_header_logo_click", {
      screen_name: `https://redcliffelabs.com/${router?.asPath}`
    });
  }

  const profileEvent = () => {
    window?.gtag("event", "rcl_header_profile_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });
    window?.Moengage?.track_event("rcl_header_profile_click", {
      screen_name: `https://redcliffelabs.com/${router?.asPath}`
    });
  }

  return (
    <div className={styles.header}>
      <div className={styles.header__container}>
        <div className={`${styles.header__desktop} main-container`}>
          <div className={styles.header__location}>
            <div className={styles.header__icon} onClick={logoEvent}>
              <Link href="/" passHref>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/03414158-3ba9-4dfb-9064-568f1109a7ea.png"
                  alt="redcliffelabs logo"
                  style={{ width: "100%", height: "100%" }}
                  width={104}
                  height={41}
                  priority
                />
              </Link>
            </div>
            {/* <div className={styles.header__line} /> */}
            <City />
            {showSearch && (
              <div className={styles.header__desktop__search}>
                <DesktopSearch
                  id={"desktop-header"}
                  combinedData={combinedData}
                />
              </div>
            )}
          </div>

          <div className={styles.header__desktop__options}>
            <DesktopCart />
            <div
              className={styles.header__desktop__options__icon}
              onClick={()=>{profileEvent(),profileClickHandler()}}
            >
              <span className={styles.header__desktop__options__icon__text}>
                Profile
              </span>
              <UserIcon />
            </div>
          </div>
        </div>
        <DesktopSubHeader />
      </div>
    </div>
  );
};

export default DesktopHeader;
