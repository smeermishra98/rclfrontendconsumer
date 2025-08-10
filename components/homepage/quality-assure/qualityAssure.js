import Image from "next/legacy/image";
import React from "react";

// styles
import styles from "./qualityAssure.module.css";

const QualityAssure = () => {
  let NABL_Logo =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/0d0408ce-ce58-4a43-b9d8-a4349973ae49.png";
  return (
    <>
      <div className={`${styles.qualityAssure}`}>
        <div className={styles.qualityAssure__logo}>
          <Image
            src={NABL_Logo}
            width={64}
            height={64}
            layout="responsive"
            alt="NABL Quality Assure"
          />
        </div>
        <div className={styles.qualityAssure__desp}>
          We are NABL compliant with a motto for{" "}
          <span className={styles.qualityAssure__desp__bold}>
            “exceptional customer service”
          </span>
        </div>
      </div>
    </>
  );
};

export default QualityAssure;
