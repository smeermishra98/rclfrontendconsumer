import React from "react";
import Image from "next/legacy/image";
import * as styles from "./FeaturedOn.module.css";

const FeaturedOn = () => {
   
  return (
    <div className="container">
      <div className="head">
        <div className="heading">Featured On</div>
      </div>
      <div className={styles.featured}>
        <Image
          width={180}
          height={18}
          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/b40e30d8-504f-4002-b5f5-06e612d95288.webp"
          alt=""
        ></Image>
        <Image width={190} height={34} src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/74732fca-1d5d-4862-bc2b-f8479767b79d.png" alt=""></Image>
        <Image width={150} height={55} src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/d1054858-87d4-46e7-a3a5-45a815bce267.png" alt=""></Image>
        <Image width={190} height={50} src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/5796b316-74c1-4bf4-b41d-31aa7f51bd7f.png" alt=""></Image>
        <Image width={190} height={24} src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/a11267a0-51b5-4c08-9e54-aae4e5474295.png" alt=""></Image>
      </div>
    </div>
  );
};
export default FeaturedOn;