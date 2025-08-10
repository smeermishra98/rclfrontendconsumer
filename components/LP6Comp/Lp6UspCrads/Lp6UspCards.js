import React from "react";
import Image from "next/image";
import styles from "../LP6Comp.module.css"

const Lp6UspCards = ({sysdata,cmsdata}) => {
  return (
    <div className={`${styles.newCardslp} ${styles.lpCard1024}`}>
      <div className={styles.NewlpDivRow}>
        {cmsdata?.tat_time || sysdata?.tat_time ? (
          <div className={`${styles.lpcards} ${styles.lpcardsCMS}`}>
            <div className={`${styles.card__imglp} ${styles.card__imglpCMS}`}>
              <Image
                // width="100%"
                src={
                  "https://staticcdn.redcliffelabs.com/media/gallary-images/None/ac337b36-2d09-4dff-81e9-4de9ad5e805e.webp"
                }
                alt="Get Reports"
                width={52}
                height={52}
              />
            </div>
            <div className={styles.card__contentlp}>
              <span className={styles.mainHeading}>Get Reports in</span>
              <span className={styles.redHeading}>
                {cmsdata?.tat_time ? cmsdata?.tat_time : sysdata?.tat_time}
              </span>
            </div>
          </div>
        ) : null}
        {cmsdata?.fasting_time || sysdata?.tat_time ? (
          <div className={`${styles.lpcards} ${styles.lpcardsCMS}`}>
            <div className={`${styles.card__imglp} ${styles.card__imglpCMS}`}>
              <Image
                src={
                  "https://staticcdn.redcliffelabs.com/media/gallary-images/None/9744cfba-3b7d-478e-b33d-cb4a82a2404b.webp"
                }
                // width="100%"
                alt="fasting time"
                width={52}
                height={52}
              />
            </div>
            <div className={styles.card__contentlp}>
              <span className={styles.mainHeading}>Fasting Requirement</span>
              <span className={styles.redHeading}>
                {cmsdata?.fasting_time
                  ? cmsdata?.fasting_time
                  : sysdata?.fasting_time}
              </span>
            </div>
          </div>
        ) : null}
        {sysdata?.sample ? (
          <div className={`${styles.lpcards} ${styles.lpcardsCMS}`}>
            <div className={`${styles.card__imglp} ${styles.card__imglpCMS}`}>
              <Image
                src={
                  "https://staticcdn.redcliffelabs.com/media/gallary-images/None/3f2cc36c-46ba-4f3b-a0be-9e2a4691f317.webp"
                }
                alt="Sample collection"
                // width="100%"
                width={52}
                height={52}
              />
            </div>
            <div className={styles.card__contentlp}>
              <span className={styles.mainHeading}>Sample Collection</span>
              <span className={styles.redHeading}>{sysdata.sample}</span>
            </div>
          </div>
        ) : null}
        {cmsdata?.home_collection || sysdata?.home_collection ? (
          <div className={`${styles.lpcards} ${styles.lpcardsCMS}`}>
            <div className={`${styles.card__imglp} ${styles.card__imglpCMS}`}>
              <Image
                src={
                  "https://staticcdn.redcliffelabs.com/media/gallary-images/None/3f2cc36c-46ba-4f3b-a0be-9e2a4691f317.webp"
                }
                alt="Home collection"
                // width="100%"
                width={52}
                height={52}
              />
            </div>
            <div className={styles.card__contentlp}>
              <span className={styles.mainHeading}>Home Collection</span>
              <span className={styles.redHeading}>
                {cmsdata?.home_collection == true
                  ? "Available"
                  : cmsdata?.home_collection == false
                  ? "Not Available"
                  : "Available"}
              </span>
            </div>
          </div>
        ) : null}
        {cmsdata?.recommended_age || sysdata?.recommended_age ? (
          <div className={`${styles.lpcards} ${styles.lpcardsCMS}`}>
            <div className={`${styles.card__imglp} ${styles.card__imglpCMS}`}>
              <Image
                src={
                  "https://staticcdn.redcliffelabs.com/media/gallary-images/None/94275e49-7aaf-4718-ae5c-02564223b533.webp"
                }
                alt="age"
                // width="100%"
                width={52}
                height={52}
              />
            </div>
            <div className={styles.card__contentlp}>
              <span className={styles.mainHeading}>Age Group</span>
              <span className={styles.redHeading}>
                {cmsdata?.recommended_age
                  ? cmsdata?.recommended_age
                  : sysdata?.recommended_age}
              </span>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default Lp6UspCards;
