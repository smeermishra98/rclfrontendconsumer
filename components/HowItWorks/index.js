import React from "react";
import Image from "next/legacy/image";
import * as styles from "./HowItWorks.module.css";

const HowItWorks = () => {
  return (
    <div style={{ width: "100%" }}>
      <div className={styles.howItWorksCont}>
        <div className={styles.getSafeTxt}>
          Get safe testing with Redcliffe labs
        </div>

        <div className={styles.howItWorksCards}>
          <div className={`${styles.howItWorksCard} ${styles.howItWorksCard1}`}>
            <Image
              width={100}
              height={80}
              style={{ marginInline: "auto" }}
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c7b06f36-6203-4de5-b108-7b0c408142e0.png"
              alt=""
            />
            <div className={styles.absImg}>
              <Image
                width={70}
                height={75}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/f6bef7d1-37c9-44e7-aa55-904c973b475a.png"
                alt=""
              />
            </div>
            <div className={styles.howItWorksCardDesc}>
              <span className={styles.redTxt}>Call and Schedule</span> an
              appointment with our Redcliffe Expert
            </div>
          </div>
          <div className={styles.howItWorksCard}>
            <Image
              width={110}
              height={80}
              style={{ marginInline: "auto" }}
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/891e8496-6271-4b94-a74f-5a1173c3edf3.png"
              alt=""
            />
            <div className={styles.absImg}>
              <Image
                width={70}
                height={75}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/e87253c6-322c-4b4b-af5d-e422c3d19275.png"
                alt=""
              />
            </div>
            <div className={styles.howItWorksCardDesc}>
              Redcliffe Phlebos will{" "}
              <span className={styles.redTxt}>pick-up</span> sample from your
              home
            </div>
          </div>
          <div className={styles.howItWorksCard}>
            <Image
              width={110}
              height={80}
              style={{ marginInline: "auto" }}
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/2b18861c-8812-4e5e-9c24-4e5744102e11.png"
              alt=""
            />
            <div className={styles.absImg}>
              <Image
                width={70}
                height={75}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/7370a6a7-6068-454c-90a4-8475e8d0d41b.png"
                alt=""
              />
            </div>
            <div className={styles.howItWorksCardDesc}>
              <span className={styles.redTxt}> High-quality</span> lab testing
              is done in our ISO certified labs
            </div>
          </div>
          <div className={styles.howItWorksCard}>
            <Image
              width={110}
              height={80}
              style={{ marginInline: "auto" }}
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/ecbb60ce-9fa9-48d0-8d2d-65c52373abbf.png"
              alt=""
            />
            <div className={styles.absImg}>
              <Image
                width={70}
                height={75}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/d9293d06-f492-49ed-bc03-12e539303894.png"
                alt=""
              />
            </div>
            <div className={styles.howItWorksCardDesc}>
              We send reports on{" "}
              <span className={styles.redTxt}>Mail & WhatsApp</span> after test
              are completed
            </div>
          </div>
          <div className={styles.howItWorksCard}>
            <Image
              width={110}
              height={80}
              style={{ marginInline: "auto" }}
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/4ba768fd-cc83-4e98-b7d7-5196d597a39e.png"
              alt=""
            />
            <div className={styles.absImg}>
              <Image
                width={70}
                height={75}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/9ce6291c-c200-4e99-910c-bd8ceff65614.png"
                alt=""
              />
            </div>
            <div className={styles.howItWorksCardDesc}>
              <span className={styles.redTxt}>Free report consultation</span>{" "}
              with best medical attention you need
            </div>
          </div>
        </div>

        <div className={styles.howItWorksMobile}></div>
      </div>
    </div>
  );
};
export default HowItWorks;
