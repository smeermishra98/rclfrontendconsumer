import Image from "next/legacy/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import * as styles from "./downloadApp.module.css";

const DownloadApp = () => {
  const [screenwidth, setScreenwidth] = useState("");
  useEffect(() => {
    setScreenwidth(screen.width);
  }, []);
  return (
    <>
      {screenwidth > 480 ? (
        <section className="hpContainer" style={{display:"none"}}>
          <div className={styles.image}>
            <div>
              <Image
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/46a68401-f1a8-47b5-8cd9-7d8aeb6c1b7f.png"
                width={1300}
                height={210}
                // layout="responsive"
                style={{ borderRadius: "10px" }}
                alt="Download App"
              />
            </div>
            <div className={styles.downloadappnew_Container}>
              <Link
                href="https://play.google.com/store/apps/details?id=com.redcliffelabs"
                passHref={true}
              >
                <a target="_blank" rel="noreferrer">
                  <Image
                    className={styles.imgLink}
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/2d9761b1-3062-4375-8f00-da28a1e23126.png"
                    width={180}
                    height={68}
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
                    className={styles.imgLink}
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/0f959dad-f102-4504-ab09-5cd9b4572ba9.png"
                    width={180}
                    height={50}
                    alt="appstore image"
                  />
                </a>
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <section className="hpContainer">
          <div className={styles.image}>
            <Image
              width={500}
              height={245}
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/05fd738d-3e9d-42ae-8fad-460bc807f8b6.webp"
              alt="Download App"
            />
            <div className={styles.downloadappnew_Container}>
              <Link
                href="https://play.google.com/store/apps/details?id=com.redcliffelabs"
                passHref={true}
              >
                <a target="_blank" rel="noreferrer">
                  <Image
                    className={styles.imgLink}
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/2d9761b1-3062-4375-8f00-da28a1e23126.png"
                    width={180}
                    height={80}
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
                    className={styles.imgLink}
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/0f959dad-f102-4504-ab09-5cd9b4572ba9.png"
                    width={180}
                    height={60}
                    alt="appstore image"
                  />
                </a>
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
};
export default DownloadApp;
