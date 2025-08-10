import { getFormattedDate } from "../../../shared/utils";
import styles from "../chartContainer/chartContainer.module.css"

const ParameterPositiveNegative = ({ testName, parameterName, parameterData }) => {
  return (
    <div className={styles.graphCard}>
      <div className={styles.headerGraphCard}>
        <span>{parameterName}</span>
        <span>Last test date:
          {getFormattedDate(new Date(parameterData[parameterData.length - 1].booking_date))}
        </span>
      </div>
      <div className={styles.datesAndValuesCont}>
        {parameterData.map((data) => {
          return (
            <div className={styles.dateValue}>
              <span className={styles.date}>{getFormattedDate(new Date(data.booking_date))}&nbsp;:&nbsp;</span>
              <span
                className={styles.value}
                style={{ color: (data?.value === "positive" || data?.value === "Positive") ? "#34DB3E" : "#E5184E" }}
              >
                {data?.value ?? ""}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ParameterPositiveNegative;