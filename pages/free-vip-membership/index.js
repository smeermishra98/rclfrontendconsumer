import React, { useState, useEffect } from "react";
import FreeVipContainer from "../../components/free-vip";
import styles from "./membership.module.css";
import Header from "../../components/HeaderV5/Header";
import { useDeviceType } from "../../customHooks";
import { useRouter } from "next/router";
import VIPCrown from "../../assets/svg/vipCrown.svg";
import Image from "next/image";

const VIP_IMG =
  "https://staticcdn.redcliffelabs.com/media/gallary-file/None/64167489-a6a6-4775-91ce-9f10080f9fc6.png";

const FreeVip = () => {
  const deviceType = useDeviceType();
  const [successMessage, setSuccessMessage] = useState(null);
  const router = useRouter();

  useEffect(() => {
    if (successMessage) {
      setTimeout(() => {
        router.push("/");
        setSuccessMessage(null);
      }, 5000);
    }
  }, [successMessage])

  return (
    <div>
      <div className={styles.membershipMainDiv__header__wrapper}>
        <Header deviceType={deviceType} />
      </div>
      {successMessage ? (
        <div className={styles.successMessageContainer}>
          <div className={styles.freevip_container_vip}>
            <div className={styles.freevip_container_vip_crown}>
              <VIPCrown style={{ width: "100%", height: "100%" }} />
            </div>
            <Image
              src={VIP_IMG}
              alt="vip logo"
              width={131}
              height={60}
              style={{ display: "block" }}
            />
            <p>MEMBERSHIP</p>
          </div>
          <p>
            {successMessage}
          </p>
        </div>
      ) : (
        <div className={styles.membershipMainDiv}>
          <FreeVipContainer setSuccessMessage={setSuccessMessage} />
        </div>
      )}
    </div>
  );
};

export default FreeVip;

