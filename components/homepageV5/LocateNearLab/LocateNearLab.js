import React from "react";
import styles from "./LocateNearLab.module.css";
import { TbCurrentLocation } from "react-icons/tb";
import Link from "next/link";

const LocateNearLab = () => {
  function handleClick() {

    //----------------------GA--------------------------------
    window.gtag("event", "home_locate_lab", {
      page_title: "Home Page",
    });

    //------------------Moengage-------------------------
    if (window?.Moengage)
      window.Moengage.track_event("home_locate_lab", {
version: "v5",
        page_title: "Home Page",
        version: "v5",
      });
  }

  return (
    <section className={styles.container}>
      {/* eslint-disable-next-line @next/next/link-passhref */}
      <Link
        href="/lab-centre-network"
        className={styles.anchor}
        onClick={handleClick}
      >
        <div className={styles.find_lab_near_me}>
          <div className={styles.find_lab_desc}>
            <TbCurrentLocation className={styles.find_lab_svg} />
            <p>Find a lab near me</p>
          </div>
          <button className={styles.find_lab_btn}>Locate Now</button>
        </div>
      </Link>
    </section>
  );
};

export default LocateNearLab;
