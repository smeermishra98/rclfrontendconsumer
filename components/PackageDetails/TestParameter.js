import React, { useState } from "react";
import { RiArrowUpSLine } from "react-icons/ri";
import { IoIosArrowDown } from "react-icons/io";
import styles from "./testParameter.module.css";

const TestParameter = ({ data }) => {
  const [show, setShow] = useState(false);
  const { name, package_details } = data;
  return (
    <div className={styles.accordionDiv}>
      <div className={styles.topAccordion}>
        {package_details?.length == 0 ? (
          <h4 className={styles.AccordionHeading}>
            {name} {package_details?.length == 0 ? "" : package_details?.length}
          </h4>
        ) : (
          <h4
            className={styles.AccordionHeading}
            onClick={() => setShow(!show)}
          >
            {name} ({package_details?.length})
          </h4>
        )}

        {package_details?.length == 0
          ? null
          : !show && <IoIosArrowDown onClick={() => setShow(!show)} />}

        {show && <RiArrowUpSLine onClick={() => setShow(!show)} />}
      </div>
      {package_details && show && (
        <div className={styles.bottomAccrodion}>
          <ol className={styles.AccordionUL}>
            {package_details.map((item, index) => {
              return <li key={index}>{item.name}</li>;
            })}
          </ol>
        </div>
      )}
    </div>
  );
};

export default TestParameter;
