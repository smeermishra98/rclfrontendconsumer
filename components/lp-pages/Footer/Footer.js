import Image from "next/legacy/image";
import * as styles from "./Footer.module.css";
import React from "react";
import { useState ,useEffect } from "react";

import { AiOutlinePhone, AiOutlineMail } from "react-icons/ai";

function Footer({ number }) {
  const [displaynum, setDisplayNum] = useState(true);
  useEffect(() => {
    if (number) {
      setDisplayNum(true);
    } else {
      setDisplayNum(false);
    }
  }, [number]);
  return (
    <div className={styles.footer__container}>
      <div className={styles.footer__upper__panel}>
        <div className={styles.footer__brand__logo}>
          <Image
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/5a24fe6c-e262-4374-9c90-5e7dc25aa513.png"
            height={53}
            width={148}
            layout="fixed"
          />
        </div>

        <div className={styles.footer__content}>
          <p>
            Redcliffe Labs is an NABL and ICMR accredited advanced diagnostic
            laboratory that aims at providing top-notch consistent and accurate
            laboratory services with modern technology and equipment all
            inclusive of logistics management.
          </p>

          <div className={styles.footer__contact}>
            <p>Contact Us</p>

            <div className={styles.footer__contact__mono}>
              <div className={styles.footer__contact__icon}>
                <AiOutlineMail size={18} color={"#0D3E6B"} />
              </div>
              <a href="mailto:care@redcliffelabs.com">care@redcliffelabs.com</a>
            </div>
            {displaynum ? (
            <div className={styles.footer__contact__mono}>
              <div className={styles.footer__contact__icon}>
                <AiOutlinePhone size={18} color={"#0D3E6B"} />
              </div>
              <a href={`tel:+91${number}`}>
                 {number}
              </a>
            </div>) :null }
          </div>
        </div>
      </div>
      <hr style={{ border: "0.5px solid white" }}/>

      <div className={styles.footer__lower__panel}>
        <p>
          Redcliffe Labs © 2023 - 2024.
          <br />
          All rights reserved.
        </p>
        <p>
          Disclaimer: As per "Pre-Natal Diagnostic Techniques (Regulation and
          prevention of Misuse) Act, 1994", our labs strictly does not determine
          the sex of the fetus.
        </p>
      </div>
    </div>
  );
}

export default Footer;
