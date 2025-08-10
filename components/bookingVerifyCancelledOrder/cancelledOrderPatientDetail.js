import styles from "./cancelledOrder.module.css"

const CancelledOrderPatientDetail = ({ data }) => {
  return (
    <div className={styles.Container1}>
      <div className={styles.Container3}>
        <div className={styles.patientINFO}>
          <div className={styles.patientInfoRow}>
            <span>Name : </span>
            <span>{data.customer_name}</span>
          </div>
          <div className={styles.patientInfoRow}>
            <span>Gender : </span>
            <span style={{ textTransform: 'capitalize' }}>{data.customer_gender}</span>
          </div>
          <div className={styles.patientInfoRow}>
            <span>Age : </span>
            <span>{data.customer_age}&nbsp;yrs.</span>
          </div>
          <div className={styles.patientInfoRow}>
            <span>Test: </span>
            <div>
              {data.packages?.map((val, index) => (
                <p key={index} >{val?.name?.startsWith("Recommendation Package")
                ? "Your Special Package"
                : val?.name + (index !== data?.packages?.length - 1 ? ',' : '')}</p>
              ))}
            </div>
          </div>
          {/* <span>
            Booking Status : <span className={styles.patientDetails22}>Cancelled</span>
          </span> */}
        </div>
      </div>
    </div>
  )
}

export default CancelledOrderPatientDetail