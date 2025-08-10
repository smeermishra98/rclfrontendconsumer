import Image from "next/legacy/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import * as styles from "./DownloadApp.module.css";

const DownloadApp = () => {
  const [screenwidth, setScreenwidth] = useState("");
  useEffect(() => {
    setScreenwidth(screen.width);
  }, []);
  return (
    <>
      {screenwidth > 720 ? (
        <div style={{ width: "100%" }}>
          <div className={styles.downlaodAppContainer}>
            <div className={styles.downloadApp_img}>
              <Image
                width={300}
                height={350}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/1df28685-41bf-4472-b60a-19a34e0271fd.png"
                alt="Mobile"
              />
            </div>
            <div className={styles.downloadApp_text}>
              <h1>DOWNLOAD APP</h1>
              <p>
                Keeping a check on your health made easy with the app. Available
                on both Google Play Store and App Store. Get easy access to
                health check ups with quick turnaround time.
              </p>
              <div className={styles.downloadapp_Container}>
                <Link
                  href="https://play.google.com/store/apps/details?id=com.redcliffelabs&showAllReviews=true"
                  passHref={true}
                >
                  <a target="_blank" rel="noreferrer">
                    <Image
                      width={200}
                      height={80}
                      className={styles.imgLink}
                      src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/2d9761b1-3062-4375-8f00-da28a1e23126.png"
                      alt="playstore image"
                    />
                  </a>
                </Link>
                <Link
                  href="https://apps.apple.com/in/app/redcliffe-labs/id1602990503"
                  passHref={true}
                >
                  <a target="_blank" rel="noreferrer">
                    <Image
                      width={200}
                      height={60}
                      className={styles.imgLink}
                      src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/0f959dad-f102-4504-ab09-5cd9b4572ba9.png"
                      alt="appstore image"
                    />
                  </a>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className={styles.mobileContainer}>
          <div className={styles.mobile}>
            <div className={styles.imgMobile}>
              <Image
                alt=""
                width={230}
                height={300}
                src={
                  "https://staticcdn.redcliffelabs.com/media/gallary-file/None/1df28685-41bf-4472-b60a-19a34e0271fd.png"
                }
              />
            </div>
            <div className={styles.mobInfo}>
              <h1>DOWNLOAD APP</h1>
              <p>
                Keeping a check on your health made easy with the app. Available
                on both Google Play Store and App Store. Get easy access to
                health check ups with quick turnaround time.
              </p>
              <div className={styles.downloadapp_Container}>
                <Link
                  href="https://play.google.com/store/apps/details?id=com.redcliffelabs&showAllReviews=true"
                  passHref={true}
                >
                  <a target="_blank" rel="noreferrer">
                    <Image
                      width={200}
                      height={80}
                      className={styles.imgLink}
                      src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/2d9761b1-3062-4375-8f00-da28a1e23126.png"
                      alt="playstore image"
                    />
                  </a>
                </Link>
                <Link
                  href="https://apps.apple.com/in/app/redcliffe-labs/id1602990503"
                  passHref={true}
                >
                  <a target="_blank" rel="noreferrer">
                    <Image
                      width={200}
                      height={60}
                      className={styles.imgLink}
                      src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/0f959dad-f102-4504-ab09-5cd9b4572ba9.png"
                      alt="appstore image"
                    />
                  </a>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
export default DownloadApp;
