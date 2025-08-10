import React from "react";;
import styles from "./redoThankYou.module.css";

function RedoThankYou() {
  return (
    <div className={styles.redoTY}>
      <div className={styles.redoTY_img}>
          <img src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/791f3e7b-a1a1-478b-9604-b76d62688290.svg" alt="Thank You" />
      </div>
      <div className={styles.redoTY_text}>
        <p>
          "Thank you For your submission! One of our health advisors will get in
          touch with you shortly. "
        </p>
      </div>
    </div>
  );
}

export default RedoThankYou;
