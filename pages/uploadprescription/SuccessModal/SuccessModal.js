import React from "react";
import styles from "./SuccessModal.module.css";

function SuccessModal() {
  return (
    <div className={styles.success__modal__container}>
      <h4>Uploaded Successfully!</h4>

      <p>
        we&apos;ll notify you within 15 mins when the test are ready. You can book
        the test and get reports only.
      </p>

      <p>
        To access it anytime go to <br />{" "}
        <strong>{"Profile > My prescriptions"}</strong>
      </p>
    </div>
  );
}

export default SuccessModal;
