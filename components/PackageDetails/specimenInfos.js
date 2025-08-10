import React, { useState } from "react";

// styles
import styles from "./specimenInfos.module.css";

// External Assets
import I_Icon from "../../assets/svg/iIcon.svg";

const SpecimenInfo = ({ specimen_instructions, specimen_more }) => {
  // replacing tabs and line breaks

  function sanitiseData(str) {
    return str
      ? str
          ?.replaceAll(/\r\n|\n|\r/g, "<br/>")
          ?.replaceAll(/\t/g, "&nbsp;&nbsp;&nbsp;&nbsp;")
      : "";
  }

  const [show, setShow] = useState(false);

  return (
    <div className={styles.specimenInfo} id="additionalInfo">
      <h2 className={styles.specimenInfo__heading}>
        <I_Icon className={styles.specimenInfo__iIcon} />
        Additional Instructions
      </h2>

      <div
        className={styles.specimenInfo__description}
        dangerouslySetInnerHTML={{
          __html: sanitiseData(specimen_instructions),
        }}
      />

      {show && (
        <div
          className={styles.specimenInfo__description}
          dangerouslySetInnerHTML={{ __html: sanitiseData(specimen_more) }}
        />
      )}

      {specimen_more && (
        <button className={styles.show_more_btn} onClick={() => setShow(!show)}>
          Show {show ? "Less" : "More"}
        </button>
      )}
    </div>
  );
};

export default SpecimenInfo;
