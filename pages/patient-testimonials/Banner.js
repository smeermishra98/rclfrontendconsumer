import React from "react";
// import "./Banner.css";
import * as styles from "./Banner.module.css";

// import samBanner from "../../Assets/newAsset/imaging/sam.webp";

function Banner({title}) {
  return (
    <div className={styles.Banner_testimonial}>
      <div className={styles.bannerChild}>
        <div className={`${styles.lefSide_testimonial} ${styles.w50}`}>
          <h1>{title}</h1>
        </div>

        {/* <div className={`${stylesright_sideTestimonial} ${styles.w50}`}> */}
          {/* <img src={samBanner} alt={samBanner} width="100%" /> */}
        {/* </div> */}
      </div>
    </div>
  );
}

export default Banner;