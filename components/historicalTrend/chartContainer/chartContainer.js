import React from "react";
import styles from "./chartContainer.module.css";
import ParameterChart from "../parameterChart/parameterChart";
import { getFormattedDate } from "../../../shared/utils";

const ChartContainer = ({ testName, parameterName, parameterData, patientId,  isSmartReport = false }) => {

  // let sortedParameterData = parameterData;
  parameterData = parameterData.slice().sort((a, b) => {
    return a.booking_date.localeCompare(b.booking_date);
  }, [])

  parameterData = parameterData?.slice(-5);

  return (
    <div className={styles.graphCard}>
      {/* <div className={styles.outerGraphCard}> */}
      {!isSmartReport && <div className={styles.headerGraphCard}>
        <span>{parameterName}</span>
        <span>Last test date:
          {getFormattedDate(new Date(parameterData[parameterData.length - 1].booking_date))}
        </span>
      </div>}
      {!isSmartReport && <div className={styles.valuesDiv}>
        <div className={styles.innerBoxGraphCard} >
          <span className={styles.keys}>Observed Value</span>
          <span className={styles.values}> {`${parseFloat(parameterData[0].value)} ${parameterData[0].test_unit} `}</span>
        </div>
        <div className={styles.innerBoxGraphCard} >
          <span className={styles.keys}>Bio.Ref.Interval</span>
          <span className={styles.values}>
            {
              (parameterData[0].gender === "male" || parameterData[0].gender === "Male")
                ? `${parameterData[0].test_parameter__lower_bound_male} - ${parameterData[0].test_parameter__upper_bound_male} ${parameterData[0].test_unit}`
                : `${parameterData[0].test_parameter__lower_bound_female} - ${parameterData[0].test_parameter__upper_bound_female} ${parameterData[0].test_unit}`
            }
          </span>
        </div>
      </div>}
      <div className={styles.graphDiv} >
        <ParameterChart id={`${testName}-${parameterName}-${patientId}`} parameterData={parameterData} />
      </div>
      {/* </div> */}
    </div>
  );
};

export default ChartContainer;
