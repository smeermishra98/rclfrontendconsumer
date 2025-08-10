import React from "react";
import Image from "next/legacy/image";
import * as styles from "./myHealth.module.css";
import { BiChevronRight } from "react-icons/bi";

const MyHealth = () => {
  const handleReadAllBlog = () => {
    window.location.href = "https://redcliffelabs.com/myhealth/";
  };
  return (
    <section className={styles.myHealth_sec}>
      <div className={`hpContainer ${styles.display}`}>
        <div className={styles.leftside}>
          <div className={styles.container2}>
            <div className={styles.heading}>
              <h2 className="hpHeading">My Health</h2>
            </div>
            <div className={styles.content}>
              <span>
                Myhealth is your one-stop destination to find answers to all
                your health-related queries. My Health allows you to enlighten
                and broaden your understanding about different health topics,
                including your vital organs, your lifestyle, your nutrition and
                much more
              </span>
            </div>
            <div className={styles.btn2}>
              <button onClick={handleReadAllBlog}>
                Read All Blogs
                <div className={styles.arrowdiv2}>
                  <BiChevronRight />
                </div>
              </button>
            </div>
          </div>
        </div>
        <div className={styles.rightside}>
          <Image
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/fd4e33fe-a861-43ee-a924-cbb0a29b2ccb.png"
            width={290}
            height={294}
            layout="responsive"
            alt="My Health"
          />
          <hr className={styles.hr}></hr>
        </div>
      </div>
    </section>
  );
};

export default MyHealth;
