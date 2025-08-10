import React from "react";
import Image from "next/legacy/image";
import styles from "./helpandsupport.module.css";
import MobileTitleBarV2 from "../../components/MobileTitleBarV2";
import { useRouter } from "next/router";
import Header from "../../components/HeaderV5/Header";
import IconCall from "../../assets/svg/IconCall.svg";
import IconWhatsapp from "../../assets/svg/IconWhatsapp.svg";
import IconEmail from "../../assets/svg/IconEmail.svg";
import { useDeviceType } from "../../customHooks";
import Footer from "../../components/FooterV5/Footer";

function HelpAndSupport() {
  const router = useRouter();
  const deviceType = useDeviceType();

  const helpToBack = async () => {
    router.back();
  };

  return (
    <>
      {deviceType !== "mobile" ? <Header deviceType={deviceType} /> : null}
      <section className="main-container">
        <MobileTitleBarV2
          title={"Help & Support"}
          onBack={() => helpToBack()}
        />
        <div className={styles.support_main_div}>
          <div className={styles.support_main_banner}>
            <div className={styles.support_main_img_div}>
              <Image
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/08995e3f-b932-4773-8a6a-3526e5f2a264.png"
                width={128}
                height={128}
                alt="help and support banner"
              />
            </div>
            <h3 className={styles.heading}>We&apos;re here to help!</h3>
            <p className={styles.content}>
              If you have any queries related to any of our tests or packages,
              you can contact us on the below mentioned phone number or email.
            </p>
          </div>
          <div className={styles.support_main_content}>
            <a href="tel:+91 898 898 8787" className={styles.anchor}>
              <div className={styles.support_data}>
                <div className={styles.support_data_svg}>
                  <IconCall />
                </div>
                <div className={styles.support_decs}>
                  <p className={styles.support_main_h1}>Call</p>
                  <p className={styles.support_main_p}>898 898 8787 </p>
                </div>
              </div>
            </a>
            <a
              href="https://api.whatsapp.com/send?phone=918988980606&text=Hi, can you assist me?"
              className={styles.anchor}
            >
              <div className={styles.support_data}>
                <div className={styles.support_data_svg}>
                  <IconWhatsapp />
                </div>
                <div className={styles.support_decs}>
                  <p className={styles.support_main_h1}>Message</p>
                  <p className={styles.support_main_p}>Chat On WhatsApp</p>
                </div>
              </div>
            </a>
            <a href="mailto:care@redcliffelabs.com" className={styles.anchor}>
              <div className={styles.support_data}>
                <div className={styles.support_data_svg}>
                  <IconEmail />
                </div>
                <div className={styles.support_decs}>
                  <p className={styles.support_main_h1}>Email</p>
                  <p className={styles.support_main_p}>
                    care@redcliffelabs.com
                  </p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>
      {deviceType !== "mobile" ? <Footer deviceType={deviceType} /> : null}
    </>
  );
}

export default HelpAndSupport;
