import React from "react";
import PrescriptionListing from "../../../components/UploadPrescription/PrescriptionListing/PrescriptionListing";
import MobileTitleBar from "../../../components/MobileTitleBarV2/index";
import Header from "../../../components/Header";
import styles from "./style.module.css";
import { useDeviceType } from "../../../customHooks";
import DashboardMenu from "../../../components/Dashboard/DashboardMenu";
import Footer from "../../../components/Footer";

function Index() {
  const deviceType = useDeviceType();

  return (
    <>
      <div className={styles.prescription___header}>
        <Header />
      </div>

      {deviceType === "mobile" ? (
        <>
          <MobileTitleBar title={"My Prescription"} />
        </>
      ) : null}

      <div className={styles.prescription__main__section}>
        <DashboardMenu name = {"uploadprescription"}>
          <PrescriptionListing />
        </DashboardMenu>
      </div>
      <div className={styles.prescription___header}>
        <Footer />
      </div>
    </>
  );
}

export default Index;
