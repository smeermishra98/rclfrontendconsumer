import React from "react";
import Image from "next/image";

// CSS
import styles from "./popup.module.css";

function Popup({number,free}) {
  const numberHref = `tel:+91 ${number}`
  return (
    <div className={styles.main_container}>
      <div className={styles.popup_container}>
        <div className={styles.popup_sec1}>
          <div className={styles.popup_sec1Logo}>
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/119541da-addd-4248-a768-913ca17b433d.png"
              alt="Redcliffe Logo"
              width={120}
              height={47}
            />
          </div>
          <div className={styles.popup_sec1Text}>
            <p>
              Didn&apos;t find
              <br /> the test you are
              <br /> looking for?
            </p>
          </div>
        </div>

        <div className={styles.popup_sec2}>
          <div className={styles.popup_sec2Cards}>
            <div className={styles.popup_sec2Card}>
              <Image
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/748fbd16-bd3d-42cf-b908-f3a9218e6776.svg"
                alt="Home Icon"
                width={36}
                height={39}
              />
              <p className={styles.sec2card_Heading}>3600+</p>
              <p className={styles.sec2card_Para}>Tests Available</p>
            </div>

            <div className={styles.popup_sec2Card}>
              <Image
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/5b521c28-3e83-4de2-919a-0434b49fbfa0.svg"
                alt="Delivery Man"
                width={36}
                height={39}
              />
              <p className={styles.sec2card_Heading}>{free}</p>
              <p className={styles.sec2card_Para}>
                Home Sample
                <br /> Collection
              </p>
            </div>

            <div className={styles.popup_sec2Card}>
              <Image
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/4de6b783-86f3-4919-b59d-c6dc59ceb58e.svg"
                alt="Offer Icon"
                width={36}
                height={39}
              />
              <p className={styles.sec2card_Heading}>Upto 50%</p>
              <p className={styles.sec2card_Para}>
                Discount on
                <br /> all tests
              </p>
            </div>
          </div>

          <div className={styles.popup_sec2Btn}>
            <p>To book tests today!</p>
            <a href={numberHref} className={styles.sec2CallBtn}>
              Call {number}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

Popup.defaultProps={
  number:"898 898 8787",
}

export default Popup;
