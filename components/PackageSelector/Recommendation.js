import React from "react";
import styles from "./Recommentdation.module.css";
import Image from "next/image";
import { useDeviceType } from "../../customHooks";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useRouter } from "next/router";
import MobileTitleBarV2 from "../../components/MobileTitleBarV2";

const Recommendation = () => {
  const deviceType = useDeviceType();
  const router = useRouter();

  const handleGetStarted = () => {
    router.push("/recommendation/add-member");

    //handle GA events for get started btn in package selector
    window.gtag("event", "pkg_get_started", {
      page_title: "Package Selector",
    });
  };

  return (
    <>
      {deviceType !== "mobile" ? <Header /> : null}

      <section className={`${styles.container} main-container`}>
        <MobileTitleBarV2 title={"Package Selector"} />
        <div className={styles.container_for_pack_selector}>
          {deviceType !== "mobile" ? (
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/7230ce9e-8153-4857-acf0-af7d43d016de.png"
              width={1040}
              height={323}
              alt="package selector desktop banner"
              className={styles.img}
            />
          ) : (
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/70b45c76-b71b-4950-9089-8b83f8aa83eb.png"
              width={330}
              height={173}
              alt="package selector mobile banner"
              className={styles.img}
            />
          )}
          <h2 className={styles.heading}>Package Selector</h2>
          <span className={styles.span}>
            Answer few quick questions and we will recommend the best suited
            package for you
          </span>
          <button
            className={styles.get_started_btn}
            onClick={() => handleGetStarted()}
          >
            Get started
          </button>
        </div>
      </section>
      {deviceType !== "mobile" ? <Footer /> : null}
    </>
  );
};

export default Recommendation;
