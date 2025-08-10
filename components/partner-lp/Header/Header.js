import React from "react";
import * as styles from "./Header.module.css";
import Image from "next/legacy/image";

function Header({ number }) {
  return (
    <div id="lp_header" className={styles.lp__header__container}>
      <div className={styles.header__image__wrapper}>
        <Image
          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/762d53ff-c9ea-45e1-ab34-2b75f0bb0754.webp"
          width="150"
          height="58"
          layout="intrinsic"
          objectFit="cover"
          quality={100}
        />
      </div>

      {/* <button id="lp_header_call_btn" className={styles.header__call__now__btn}>
        <a href={`tel:+91${number ? number : 8988988585}`}>Call Us Now</a>
      </button> */}
    </div>
  );
}

export default Header;
