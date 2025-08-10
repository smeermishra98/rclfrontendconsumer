import { useState } from "react";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import { useSelector } from "react-redux";
import { useDeviceType } from "../../../customHooks";
import BackdropLoader from "../../backdropLoader/backdropLoader";
import { ripple } from "../../../shared/utils";
import { getCity } from "../../../src/slice/citySlice";
import styles from "./City.module.css";

import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import { IoLocationOutline } from "react-icons/io5";
import { HiOutlineLocationMarker } from "react-icons/hi";
// import DownArr from "../../../assets/svg/downArrow.svg";

const CityDrawer = dynamic(
  () => import("../../citySelectionDrawer/citySelectionDrawer"),
  { loading: () => <BackdropLoader />, ssr: false }
);

const City = () => {
  const router = useRouter();
  const deviceType = useDeviceType();
  const [openCityDrawer, setOpenCityDrawer] = useState(undefined);

  const citySel = useSelector(getCity);

  const cityClickHandler = (e) => {
    ripple(e, 250);
    setOpenCityDrawer(true);

    //----------------------GA--------------------------------
    window.gtag("event", "select_city", {
      page_title: "Home Page",
    });

    //------------------Moengage-------------------------
    if (window?.Moengage)
      window.Moengage.track_event("select_city", {
        page_title: "Home Page",
        version: "v5",
      });
  };

  return (
    <>
      <div className={styles.city_mobile}>
        <p onClick={cityClickHandler}>
          Sample collection from{" "}
          <HiOutlineLocationMarker size={15}/> 
          <span>{citySel?.replaceAll(/[-_]/g, " ")}</span>
        </p>
        <ExpandMoreRoundedIcon onClick={cityClickHandler} />
      </div>

      <div className={styles.city_desktop} onClick={cityClickHandler} style={{ display: (deviceType === 'mobile' || router.pathname === '/checkout') ? 'none' : 'flex' }}>
        <IoLocationOutline  size={20}/>
        <p>{citySel?.replaceAll(/[-_]/g, " ")}</p>
        <ExpandMoreRoundedIcon />
      </div>

      {(openCityDrawer === true || openCityDrawer === false) && (
        <CityDrawer open={openCityDrawer} setOpen={setOpenCityDrawer} />
      )}
    </>
  );
};

export default City;
