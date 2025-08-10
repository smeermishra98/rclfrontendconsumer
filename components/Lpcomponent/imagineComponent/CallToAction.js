import React from "react";
import * as styles from "./CallToAction.module.css"
import { FaPhoneAlt } from "react-icons/fa"

const Calltoaction = () => {
    return (
        <div className={styles.stillLookingDiv}>
            <div className={styles.stillDiv}>
                <div className={styles.lookingDiv1}>
                    <span className={styles.lookingTitle}>Still Looking?</span>
                    <span className={styles.lookingSubTitle}>
                        If you couldn&apos;t find what you were looking for &apos; try uploading
                        prescription
                    </span>
                </div>
                <div className={styles.lookingDiv2}>
                    {" "}
                    <a style={{ color: "#e5184e" }} href={`tel:+918988980101`}>
                        <span className={styles.radioLogyBtn}>
                            <FaPhoneAlt />
                            898 898 0101
                        </span>{" "}
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Calltoaction