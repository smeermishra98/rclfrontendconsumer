import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router'
import dynamic from 'next/dynamic';
import Cart from "../headerV2/cart/cart"
import ShimmerPageLoader from '../shimmerPageLoader/shimmerPageLoader';
import { ripple } from '../../shared/utils';
import { BOTTOM_NAV_BAR_MOBILE } from '../../shared/variables';
import { useCart } from '../../src/providers/cart';

// -------------SVGS---------------
import HomeIcon from "../../assets/svg/home_icon.svg";
import ActivityIcon from "../../assets/svg/activity_icon.svg";
import PhoneIcon from "../../assets/svg/phone-call-feather.svg";
import MenuIcon from "../../assets/svg/menu_icon.svg";
import NavBarShape from "../../assets/svg/bottom-nav-bar.svg"
// -------------END SVGS-----------

import styles from "./bottomNavBarMobile.module.css";

const MobileMenuDrawer = dynamic(
  () =>
    import(
      "../Header/MobileHeaderComponents/MobileMenuDrawer/MobileMenuDrawer"
    ),
  { loading: () => <ShimmerPageLoader />, ssr: false }
);

const BottomNavBarMobile = () => {
  const router = useRouter()

  const [visible, setVisible] = useState(true);
  const [activeTab, setActiveTab] = useState('/');

  const { cart } = useCart()

  const handleScroll = () => {


    if (typeof window !== undefined) {
      if (
        window.scrollY > BOTTOM_NAV_BAR_MOBILE.lastScrollY &&
        !BOTTOM_NAV_BAR_MOBILE.cartLength
      ) {
        setVisible(false);
      } else {
        setVisible(true);
      }
    }
    BOTTOM_NAV_BAR_MOBILE.lastScrollY = window.scrollY;
  };

  useEffect(() => {
    // setVisible(true);

    // window.addEventListener('hashchange', () => {
    //   if (window.location.hash !== 'nav-menu') {
    //     setShowMenu(false);
    //   }
    // })

    BOTTOM_NAV_BAR_MOBILE.lastScrollY = 0;
    // window.addEventListener("scroll", handleScroll);

    // document.getElementById('mobile-bottom-nav-bar').style.transitionDelay = '5500ms'
    // setTimeout(() => {
    //   let ele = document.getElementById('mobile-bottom-nav-bar')
    //   if (ele)
    //     ele.style.transitionDelay = '0ms'
    // }, 6000)

    // return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    BOTTOM_NAV_BAR_MOBILE.cartLength = cart.length;
    if (cart.length) {
      setVisible(true);
    }
  }, [cart]);

  const setPillPos = (newUrl) => {
    let ele = document.getElementById("bottom-nav-bar-hr");
    if (ele) {
      ele.style.display = "block";
      if (newUrl === "/") {
        ele.style.left = "calc(1rem + 10vw - 0.2rem - 12px)";
      } else if (newUrl === "/activity") {
        ele.style.left = "calc(1rem + 30vw - 0.6rem - 12px)";
      } else if (newUrl === "/checkout") {
        ele.style.left = "calc(1rem + 70vw - 1.4rem - 12px)";
      } else if (newUrl.includes("nav-menu")) {
        ele.style.left = "calc(1rem + 90vw - 1.8rem - 12px)";
      } else {
        ele.style.display = "none";
      }
    }
  };

  useEffect(() => {
    if (router?.asPath?.includes("nav-menu")) {
      setActiveTab("nav-menu");
    } else {
      setActiveTab(router.asPath);
    }
    setPillPos(router.asPath);


  }, [router]);

  const handleTabClick = (e, newUrl) => {
    ripple(e, 350);
    if (router.asPath !== newUrl) {
      setPillPos(newUrl);
      setActiveTab(newUrl)
      if (window?.gtag) {
        if (newUrl === "/") {
          gtag("event", "bottom_nav", {
            eventAction: `Tap Home`,
            eventLabel: `https://redcliffelabs.com${router.asPath}`,
            non_interaction: "FALSE",
          });
        }
        if (newUrl === "/activity") {
          gtag("event", "bottom_nav", {
            eventAction: `Tap Activity`,
            eventLabel: `https://redcliffelabs.com${router.asPath}`,
            non_interaction: "FALSE",
          });
        }
        if (newUrl === "/checkout") {
          gtag("event", "bottom_nav", {
            eventAction: `Tap Cart`,
            eventLabel: `https://redcliffelabs.com${router.asPath}`,
            non_interaction: "FALSE",
          });
        }
      }
      // if (newUrl !== '/checkout')
        router.push(newUrl);
    }
  };

  const handleCallClick = (e) => {
    // ripple(e, 250, 'rgba(0,12,102,1)')
    // e.target.classList.add()
    gtag("event", "bottom_nav", {
      eventAction: `Tap Call`,
      eventLabel: `https://redcliffelabs.com${router.asPath}`,
      non_interaction: "FALSE",
    });
  };

  const handleMenuClick = (e) => {
    ripple(e, 350);
    if (activeTab !== 'nav-menu') {
      setActiveTab("nav-menu")
      gtag("event", "bottom_nav", {
        eventAction: `Tap Menu`,
        eventLabel: `https://redcliffelabs.com${router.asPath}`,
        non_interaction: "FALSE",
      });
      router.push({
        pathname: router.asPath,
        hash: "nav-menu",
      });
    }
  };

  return (
    <>
      <div
        id="mobile-bottom-nav-bar"
        className={styles.mainContainerBottomNav}
        style={{
          transition: "bottom 0.5s",
          bottom: visible ? "0" : "-10rem",
        }}
      >
        <NavBarShape className={styles.bottomNavShape} />
        <div className={styles.tabs}>
          <div
            onClick={(e) => handleTabClick(e, "/")}
            className={styles.iconCont}
          >
            <HomeIcon
              className={`${styles.icon} ${activeTab === "/" ? styles.iconActive : ""
                }`}
            />
          </div>

          <div
            onClick={(e) => handleTabClick(e, "/activity")}
            className={styles.iconCont}
          >
            <ActivityIcon
              className={`${styles.icon} ${activeTab === "/activity" ? styles.iconActive : ""
                }`}
            />
          </div>

          <div style={{ width: "calc(20vw - 0.4rem)" }} />

          <div
            onClick={(e) => handleTabClick(e, "/checkout")}
            className={`${styles.iconCont} ${activeTab === "/checkout" ? styles.cartActive : ""
              } ${styles.cartCont}`}
          >
            <Cart onClick={() => { }} />
          </div>

          <div onClick={handleMenuClick} className={styles.iconCont}>
            {/* {showMenu===true ? <Image className={styles.iconActive} src={menuIconActive} width='18' height='18' /> : <Image className={styles.noticonActive} src={menuIcon} width='18' height='18' />} */}
            <MenuIcon
              style={{ fontSize: "2.2rem" }}
              className={`${styles.icon} ${activeTab === "nav-menu" ? styles.iconActive : ""
                }`}
              stroke="#659ac9"
            />
          </div>
        </div>

        <div
          className={styles.phoneIconDivWrapper}
          onClick={(e) => handleCallClick(e)}
        >
          <a href="tel:+918988988787" style={{ cursor: "none" }} title="call">
            <div className={styles.phoneIconCont}>
              <PhoneIcon className={styles.phoneIcon} />
            </div>
          </a>
        </div>

        <hr id="bottom-nav-bar-hr" className={styles.pill} />
      </div>
      {activeTab === 'nav-menu' && <MobileMenuDrawer />}
    </>
  )
}

export default BottomNavBarMobile;
