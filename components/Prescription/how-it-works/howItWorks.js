import React from "react";
import Image from "next/legacy/image";

// styles
import styles from "./howItWorks.module.css";

// External Assests

const HowItWorks = () => {
  // images links
  let prescriptionIcon =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/a439fe43-7a25-467b-a1b9-5dabd1c62031.png";
  let injectionIcon =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/6fbdc57c-c6e3-4f6c-88ad-81eb60f93ca5.png";
  let cartIcon =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/651f04d6-d838-4174-9ea4-c3d778e54fe5.png";

  return ( 
    <>
      <div className={styles.howItWorks} id="how_it_works">
        <p className={styles.howItWorks__heading}>How it works?</p>
        <p className={styles.howItWorks__subHeading}>
          Upload prescription for one person at a time.
        </p>
        <div className={styles.howItWorks__steps}>
          <div className={styles.howItWorks__step} id="upload">
            <div className={styles.howItWorks__stepText}>
              <span className={styles.howItWorks_stepTextHeading}>
                1 Upload
              </span>
              <span className={styles.howItWorks_stepTextDesp}>
                Choose a file for upload
              </span>
            </div>
            <div className={styles.howItWorks__stepImage_upload}>
              <Image
                src={prescriptionIcon}
                alt="upload prescription"
                width={38}
                height={38}
                layout="responsive"
              />
            </div>
          </div>

          <div className={styles.howItWorks__step} id="discover">
            <div className={styles.howItWorks__stepText}>
              <span className={styles.howItWorks_stepTextHeading}>
                2 Discover
              </span>
              <span className={styles.howItWorks_stepTextDesp}>
                We will find the right tests as per the need in 45-60 mins
              </span>
            </div>
            <div className={styles.howItWorks__stepImage}>
              <Image
                src={injectionIcon}
                alt="upload prescription"
                width={38}
                height={38}
                layout="responsive"
              />
            </div>
          </div>

          <div className={styles.howItWorks__step} id="checkout">
            <div className={styles.howItWorks__stepText}>
              <span className={styles.howItWorks_stepTextHeading}>
                3 Checkout
              </span>
              <span className={styles.howItWorks_stepTextDesp}>
                We will add that test to your cart
              </span>
            </div>
            <div className={styles.howItWorks__stepImage}>
              <Image
                src={cartIcon}
                alt="upload prescription"
                width={40}
                height={40}
                layout="responsive"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HowItWorks;
