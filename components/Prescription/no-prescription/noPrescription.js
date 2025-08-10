import React from "react";
import Image from "next/legacy/image";

// styles
import styles from "./noPrescription.module.css";

// External Assests

const NoPrescription = ({ heading, subHeading, imgSrc }) => {

  return (
    <>
      <div className={styles.noPrescription} id="no_prescription">
        <div className={styles.noPrescription__img}>
          <Image
            src={imgSrc}
            width={128}
            height={128}
            layout="responsive"
            alt="no prescription"
          />
        </div>
        <p className={styles.noPrescription__heading}>{heading}</p>
        <p className={styles.noPrescription__subHeading}>{subHeading}</p>
      </div>
    </>
  );
};

export default NoPrescription;
