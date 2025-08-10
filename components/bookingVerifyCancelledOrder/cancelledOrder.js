import styles from "./cancelledOrder.module.css"
import CancelledOrderDetail from "./cancelledOrderDetail"
import CancelledOrderPatientDetail from "./cancelledOrderPatientDetail"

const CancelledOrder = ({ details }) => {
  return (
    <>
      <div className={styles.mainContainer}>
        <CancelledOrderDetail data={details} />

        <div className={styles.patientINFOHeading}>
          <span className={styles.patientINFOHeading1}>
            PATIENT INFORMATION
          </span>
        </div>
        <CancelledOrderPatientDetail data={details} />
        {details?.additional_members?.map((memberDetails, index) => (
          <CancelledOrderPatientDetail key={index} data={memberDetails} />
        ))}
      </div>
    </>
  )
}

export default CancelledOrder