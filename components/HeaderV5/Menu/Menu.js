import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import BackdropLoader from "../../backdropLoader/backdropLoader";
import { useDeviceType } from "../../../customHooks";
import { ripple } from "../../../shared/utils";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";

import styles from "./Menu.module.css";

const MenuDrawer = dynamic(
  () =>
    import(
      "../../Header/MobileHeaderComponents/MobileMenuDrawer/MobileMenuDrawer"
    ),
  { loading: () => <BackdropLoader />, ssr: false }
);

const Menu = () => {
  const router = useRouter();
  const deviceType = useDeviceType();

  const [openMenuDrawer, setOpenMenuDrawer] = useState(undefined);
  const menuClickHandler = (e) => {
    ripple(e, 250);
    if (deviceType === "mobile") {
      router.push(router.asPath + "#nav-menu");
    }
    setOpenMenuDrawer(true);
  };

  useEffect(() => {
    if (
      deviceType === "mobile" &&
      !router.asPath.includes("nav-menu") &&
      openMenuDrawer
    ) {
      setOpenMenuDrawer(false);
    }

    if (
      deviceType === "mobile" &&
      router.asPath.includes("nav-menu") &&
      !openMenuDrawer
    ) {
      setOpenMenuDrawer(true);
    }
  }, [router]);

  //----------------------------------------------event----------------------------------
  const menuEvent = () => {
    window?.gtag("event", "rcl_header_menu_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });

    window?.Moengage?.track_event("rcl_header_menu_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });

  };

  return (
    <>
      <div className={styles.menu} onClick={()=>{menuEvent(),menuClickHandler()}}>
        <MenuRoundedIcon />
        <p>Menu</p>
      </div>

      {(openMenuDrawer === true || openMenuDrawer === false) && (
        <MenuDrawer
          openMenuDrawer={openMenuDrawer}
          setOpenMenuDrawer={setOpenMenuDrawer}
        />
      )}
    </>
  );
};

export default Menu;
