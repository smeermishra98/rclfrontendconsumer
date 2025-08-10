import React, { useState } from "react";
import styles from "./TestName.module.css";
import { RiArrowUpSLine } from "react-icons/ri";
import { IoIosArrowDown } from "react-icons/io";
import Trickicon from "../../../assets/svg/Trickicon.svg";

const TestName = ({ data }) => {
  const [show, setShow] = useState(false);
  const { display_name, name , package_details } = data;
  return (
    <div className={styles.testname_container}>
      <div className={styles.accordionDiv}>
        <div className={styles.topAccordion}>
          {package_details?.length == 0 ? (
            <h4 className={styles.AccordionHeading}>
              {display_name ? display_name : name}
              {package_details?.length == 0 ? "" : package_details?.length}
            </h4>
          ) : (
            <h4
              className={styles.AccordionHeading}
              onClick={() => setShow(!show)}
            >
              {display_name ? display_name : name} ({package_details?.length})
            </h4>
          )}

          {package_details?.length == 0
            ? null
            : !show && <IoIosArrowDown onClick={() => setShow(!show)} />}

          {show && <RiArrowUpSLine onClick={() => setShow(!show)} />}
        </div>
        {package_details && show && (
          <div className={styles.bottomAccrodion}>
            <ol className={styles.AccordionUL} >
              {package_details.map((item, index) => {
                return <li key={index}><Trickicon className={styles.test_icon}/>{item.name}</li>;
              })}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
};

export default TestName;
