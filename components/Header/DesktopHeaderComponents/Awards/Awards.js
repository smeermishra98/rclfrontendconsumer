import React from "react";
import { useState } from "react";
import { FaRegTimesCircle } from "react-icons/fa";
import { useAddFeedbackMutation } from "../../../../src/services/addFeedback";
//  import styles from "../Awards.modeule.css";
import styles from "./Awards.module.css";

const Awards = () => {
  const { isLoading } = useAddFeedbackMutation();
  const [show, setShow] = useState(false);
  const [successdiv, setSuccssDiv] = useState(false);
  const [disable, setDisable] = useState(false);

  const [feedbackMsg, setFeedback] = useState("");

  const [addFeedback, { isLoading: isUpdating, isSuccess, reset }] =
    useAddFeedbackMutation();

  const handelClose = () => {
    setShow(!show);
    setSuccssDiv(false);
  };

  return (
    <div
      className={
        show
          ? `${styles.feedback} ${styles.feedbackNew}  ${styles.onScreen} ${styles.onScreenNew}`
          : `${styles.feedback} ${styles.feedbackNew}  ${styles.offScreen}`
      }
    >
      <div className={styles.feedbackContent}>
        <div className={styles.desktop}>
          <img
            className={styles.desktopimage}
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c642c334-1051-4888-9506-3468bc17f51d.png"
          />
        </div>

        <div className={styles.mobile}>
          <img
            className={styles.mobileimage}
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c642c334-1051-4888-9506-3468bc17f51d.png"
          />
        </div>

        <span className={styles.pinkFeedbackNew} onClick={handelClose}>
          Best Brands <br /> Awards Winner &nbsp;
          {show ? <FaRegTimesCircle onClick={handelClose} /> : null}
        </span>
      </div>
    </div>
  );
};

export default Awards;
