import styles from "./cancelledOrder.module.css"

const CancelledOrderDetail = ({ data }) => {
  return (
    <div className={styles.Container1}>
      <div className={styles.Container2}>
        <div className={styles.bookingcancelled}>
          <span className={styles.bookingHeading}>
            BOOKING CANCELLED
          </span>
        </div>
        <div>
          <img className={styles.bookingcancelledIMG} src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/1322eea1-192d-4d5d-a16b-b2ec0f6c318e.svg" alt="crossIcon" />
        </div>
        <div className={styles.BookingId}>
          <span>
            Booking Id : <span className={styles.BID}>#{data.pk}</span>
          </span><br />
          <span>
            Number of Patient : <span className={styles.BID}>{data?.additional_members?.length > 0 ? data?.additional_members?.length + 1 : 1}</span>
          </span>
        </div>
        <div className={styles.bookingcancelledERR}>
          <span>
            <b>Your booking has been cancelled</b>
          </span>
        </div>
      </div>
    </div>
  )
}

export default CancelledOrderDetail