import React from "react";
import * as styles from "../Banner/Banner.module.css";
import Package from "./Package/Package";

function Banner({ data, promotionalPackageName }) {

  return (
    <div className={styles.sponsor__lp__banner__container}>
      <div className={styles.sponsor__lp__banner__image}>
        <img
          // src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/532a5935-595c-4280-873a-678e73f2e279.webp"
          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/4d235458-e22d-4a25-93ee-d30bfb040c17.webp"
          height="100%"
          width="100%"
          alt=""
        />
      </div>

      <div className={styles.sponsor__lp__banner__image_mobile}>
        <img
          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/3489fd79-c5f5-4783-ad13-9e19cef7b5ed.webp"
          height="100%"
          width="100%"
          alt=""
        />
      </div>

      <div className={styles.sponsor__package__container}>
        <Package packages={data} promotionalPackageName={promotionalPackageName} />
      </div>
    </div>
  );
}

export default Banner;
