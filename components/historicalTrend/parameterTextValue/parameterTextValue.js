
import { getFormattedDate } from "../../../shared/utils";
import styles from "../chartContainer/chartContainer.module.css"

const ParameterTextValue = ({ testName, parameterName, parameterData }) => {

  let count = 0;

  for (let i = 0; i < parameterData.length; i++) {
    const cur = parameterData[i];
    if (cur.value?.toLowerCase() === "head" || cur.value?.toLowerCase() === "absent" || cur.value?.toLowerCase() === "na") count++;
  }

  return (
    <>
      {count !== parameterData.length && <div className={styles.graphCard}>
        <div className={styles.headerGraphCard}>
          <span>{parameterName}</span>
          <span>Last test date:
            {getFormattedDate(new Date(parameterData[parameterData.length - 1].booking_date))}
          </span>
        </div>
        <div className={styles.datesAndValuesCont}>
          {parameterData.map((data) => {
            return (
              <>
                {<div className={styles.txtDateValue}>
                  <span className={styles.txtDate}>{getFormattedDate(new Date(data.booking_date))}&nbsp;:&nbsp;</span>
                  <span className={styles.txtValue}>
                    Value:&nbsp;
                    <span
                      dangerouslySetInnerHTML={{
                        __html: (
                          data.value === undefined
                          || data.value === null
                          || data.value === ''
                          || data.value === ' '
                          || data.value === "-"
                        ) ? "NA" : data.value
                      }}
                      className={(data?.value?.includes('<div') || data?.value?.includes('<span') || data?.value?.length > 20) ? styles.htmlValue : ""}
                    />
                  </span>
                </div>}
              </>
            )
          })}
        </div>
      </div>}
    </>
  )
}

export default ParameterTextValue;