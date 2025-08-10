import React from 'react'
import styles from "./booking.module.scss";

type Props = {
  title: string;
  css?: React.CSSProperties
}

const NoBookingsOrReports = ({ title, css }: Props) => {
  return (
    <div className={styles.noBookings} style={css}>
        <p>No {title} Found</p>
      </div>
  )
}

export default NoBookingsOrReports