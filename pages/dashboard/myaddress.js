import React from "react";
import DashboardMenu from "../../components/Dashboard/DashboardMenu";
import Header from "../../components/Header";
import Address from "../../components/Dashboard/Address/Address";
import styles from "./myaddress.module.css";
import Footer from "../../components/Footer";

function Myaddress() {
  return (
    <div className={styles.dashboard__profile__wrapper}>
      <div className={styles.address__header}>
        <Header />
      </div>

      <div className={styles.address__main__section}>
        <DashboardMenu name = {"myaddress"}>
          <>
            <Address />
          </>
        </DashboardMenu>
      </div>
      <div className={styles.address__header}>
        <Footer />
      </div>
    </div>
  );
}

export default Myaddress;
