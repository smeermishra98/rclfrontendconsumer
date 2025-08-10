import React, { useState, useEffect } from "react";
import styles from "./packageRecommendation.module.css";
import { RED_SCREEN_SIZES } from "../../../shared/variables";
import Image from "next/legacy/image";

const PackageRecommendation = () => {
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    if (window && window.screen.width > RED_SCREEN_SIZES.XS_MAX_WIDTH) {
      setIsMobile(false);
    }
  }, []);

  return (
    <>
      {isMobile ? (
        <section className={`${styles.mobileRec} hpContainer`}>
          <a href="/recommendation">
            <Image
              width={500}
              height={220}
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/473dd067-cf1f-41d7-926c-d508bf43c0fe.png"
              alt="Package Recommendation"
              priority
            />
          </a>
        </section>
      ) : (
        <section className={`${styles.deskRec} hpContainer`}>
          <div className={styles.image}>
            <a href="/recommendation">
              <Image
                width={1300}
                height={160}
                style={{ borderRadius: "10px" }}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/e90f34d4-64e2-4266-9a49-2c72a227dd34.png"
                alt="Package Recommendation"
              />
            </a>
          </div>
        </section>
      )}
    </>
  );
};

export default PackageRecommendation;