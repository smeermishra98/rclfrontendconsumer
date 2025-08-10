import React from "react";
import styles from "./membership.module.css";
import Header from "../../components/Header";
import VIPMembershipV5 from "../../components/CartV5/VIPMembershipV5/VIPMembershipV5";

const Index = () => {

  return (
    <>
      <div className={styles.membershipMainDiv__header__wrapper}>
        <Header />
      </div>
      <div className={styles.membershipMainDiv}>
        <VIPMembershipV5 />
      </div>
    </>
  );
};

export default Index;
