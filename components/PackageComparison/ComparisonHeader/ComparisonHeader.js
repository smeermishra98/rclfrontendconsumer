import React from "react";
import styles from "./ComparisonHeader.module.scss";
import { BiChevronLeft } from "react-icons/bi";
import { useRouter } from "next/router";

function ComparisonHeader() {
  const router = useRouter();

  return (
    <div className={styles.header__wrapper}>
      <div className={styles.left}>
        <BiChevronLeft
          color="#000000"
          size={22}
          onClick={() => router.back()}
        />

        <p>Compare Package</p>
      </div>
      {/* <div className={styles.right}>
        <p>
          Scroll horizontally <br /> for comparisons
        </p>
      </div> */}
    </div>
  );
}

export default ComparisonHeader;
