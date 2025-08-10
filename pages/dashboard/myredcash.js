import styles from "./myredcash.module.css";
import Footer from "../../components/Footer";
import React from "react";
import DashboardMenu from "../../components/Dashboard/DashboardMenu";
import Header from "../../components/Header";
import RedcashV2 from "../../components/Dashboard/RedcashV2";
import MobileTitleBar from "../../components/MobileTitleBarV2/index";
import { useDeviceType } from "../../customHooks";

function myredcash() {
  const deviceType = useDeviceType();
  return (
    <>
      <div className={styles.family__friends__wrapper}>
        <div className={styles.member__header}>
          <Header />
        </div>
        <div className={styles.member__main__section}>
          <DashboardMenu name = {"myredcash"}>
            {deviceType === "mobile" ? (
              <MobileTitleBar
                title="Redcash"
                style={{ marginBottom: "0" }}
              />
            ) : null}
            <h2 className={styles.red_cash}>Redcash</h2>
            <RedcashV2 />
          </DashboardMenu>
        </div>
        <div className={styles.member__header}>
          <Footer />
        </div>
      </div>
    </>
  );
}

export default myredcash;
