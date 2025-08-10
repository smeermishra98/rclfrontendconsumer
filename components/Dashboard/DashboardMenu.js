import React from "react";
import styles from "./DashboardMenu.module.css";
import MyProfile from "../MyProfileV5/MyProfile";
import { useLoggedIn, useDeviceType } from "../../customHooks";
import LogoutScreen from "../LogoutScreen/index";
import Loader from "../Loader/Loader";

const DashboardMenu = ({ children, name }) => {
  const isLoggedIn = useLoggedIn();
  const deviceType = useDeviceType();

  return (
    <>
      {isLoggedIn === undefined && <Loader />}
      {isLoggedIn === false && <LogoutScreen text={`Please Log in to view your ${name}`} />}

      {isLoggedIn === true && (
        <div className={styles.dashboard_container}>
          {deviceType !== 'mobile' &&
            <div className={styles.dashboard_myprofile_box}>
              <MyProfile />
            </div>
          }
          <div className={styles.dashboard_child_component}>{children}</div>
        </div>
      )}
    </>
  );
};

export default DashboardMenu;
