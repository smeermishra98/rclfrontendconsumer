import Image from "next/legacy/image";
import React from "react";
import styles from "./whatsAppIcon.module.css";

const WhatsAppIcon = () => {
  return (
    <>
      <div className={styles.waContainer}>
        <a href="https://api.whatsapp.com/send?phone=918988980606&amp;text=Hi, can you assist me?">
          <Image
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/3ff33d33-2530-49ba-852e-7b9f53f41b0e.png"
            width={70}
            height={70}
            className={styles.whatsapp}
            alt="whatsapp chat"
          />
        </a>
      </div>
    </>
  );
};

export default WhatsAppIcon;
