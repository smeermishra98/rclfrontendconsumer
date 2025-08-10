import React from "react";
import DashboardMenu from "../../../components/Dashboard/DashboardMenu";
import Footer from "../../../components/Footer";
import Header from "../../../components/Header";
import MemberSection from "../../../components/MergeMembers/MembersSection/MemberSection";
import styles from "./style.module.css";

function familyfriends() {
  return (
    <div className={styles.family__friends__wrapper}>
      <div className={styles.member__header}>
        <Header />
      </div>

      <div className={styles.member__main__section}>
        <DashboardMenu name = {"familyfriends"}>
          <MemberSection />
        </DashboardMenu>
      </div>
      <div className={styles.member__header}>
        <Footer />
      </div>
    </div>
  );
}

export default familyfriends;
