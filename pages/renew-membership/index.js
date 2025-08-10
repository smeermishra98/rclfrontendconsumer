import React from "react";
import styles from "./renewMemberShip.module.css";
import Header from "../../components/Header";
import RenewVIPMembership from "../../components/CartV5/RenewVIPMembership/VIPMembershipV5";

const Index = () => {
  return (
    <>
      <div className={styles.membershipMainDiv__header__wrapper}>
        <Header />
      </div>
      <div className={styles.membershipMainDiv}>
        <RenewVIPMembership />
      </div>
    </>
  );
};

export default Index;
