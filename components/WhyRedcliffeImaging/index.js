import React, { useEffect, useState } from "react";
import styles from "./WhyRedcliffeImaging.module.css";
import Image from "next/legacy/image";

// Assets
import network from "./assets/global-network.png";
import endtoend from "./assets/Outline.png";
import salary from "./assets/salary.png";
import surface1 from "./assets/surface1.png";

const HowItWorks = () => {
  const [home, setHome] = useState(false);

  useEffect(() => {
    if (window.screen.width < 780) {
      setHome(true);
    } else {
      setHome(false);
    }
  }, []);
  return (
    <div style={{ width: "100%" }}>
      <div className={styles.why_imaging}>
        <div className={styles.why_imaging_top_section}>
          <h4>Why Redcliffe Imaging</h4>
        </div>
        <div className={styles.Why_imagingrow}>
          <div className={styles.card}>
            <div
              className={`d_flex  ${
                home ? "w_80 mx-1 d_JSF" : " d_JCC"
              }    AIS`}
            >
              <div className="d_flex  ">
                <Image
                  height={home ? 30 : 50}
                  width={home ? 30 : 56}
                  src={network}
                  alt="why"
                />
              </div>
              <div className={styles.XraycardContent}>
                <h5>Largest network</h5>
                <span>of high-quality imaging centres</span>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div
              className={`d_flex  ${
                home ? "w_80 mx-1 d_JSF" : " d_JCC"
              }    AIS`}
            >
              <div className="d_flex  ">
                <Image
                  height={home ? 30 : 50}
                  width={home ? 30 : 56}
                  src={endtoend}
                  alt="why"
                />
              </div>
              <div className={styles.XraycardContent}>
                <h5>End To End Patient</h5>
                <span>facilitation and assistance</span>
              </div>
            </div>
          </div>
          <div className={styles.card}>
            <div
              className={`d_flex  ${
                home ? "w_80 mx-1 d_JSF" : " d_JCC"
              }    AIS`}
            >
              <div className="d_flex  ">
                <Image
                  height={home ? 30 : 50}
                  width={home ? 30 : 56}
                  src={salary}
                  alt="why"
                />
              </div>
              <div className={styles.XraycardContent}>
                <h5>Most Affordable</h5>
                <span>and transparent tests pricing</span>
              </div>
            </div>
          </div>

          <div className={`${styles.card}   d_JCC`}>
            <div className={`d_flex  ${home ? "w_80" : ""}   d_JFS AIS`}>
              <div className="d_flex my-1 ">
                <Image
                  height={home ? 30 : 50}
                  width={home ? 30 : 50}
                  src={surface1}
                  alt="why"
                />
              </div>

              <div className={`${styles.XraycardContent} `}>
                <h5>Accurate Reports</h5>
                <span>from Accredited centres</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default HowItWorks;
