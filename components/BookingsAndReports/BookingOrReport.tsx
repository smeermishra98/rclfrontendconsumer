import React from "react";
import { useRouter } from "next/router";

import styles from "./booking.module.scss";

interface Props {
  bookingsOrReports: "bookings" | "reports" | "";
  notificationCount: { bookings: number; reports: number };
  setNotificationCount: React.Dispatch<
    React.SetStateAction<{ bookings: number; reports: number }>
  >;
}

const BookingOrReport: React.FC<Props> = ({
  bookingsOrReports,
  notificationCount,
  setNotificationCount,
}) => {
  const router = useRouter();

  const conditionalStyle: React.CSSProperties = {
    background: "linear-gradient(225.9deg, #0E3F6C 0%, #235B8E 101.63%)",
    borderRadius: "30px",
    color: "white",
  };

  return (
    <div className={styles.bookingsOrReportsSwitch} id="bookingsOrReports">
      <div className={styles.bookingsOrReportsSwitch__container}>
        {["Bookings", "Reports"].map((cur, index) => (
          <button
            key={index}
            type="button"
            style={
              bookingsOrReports === cur?.toLowerCase() ? conditionalStyle : {}
            }
            onClick={() => {
              // setBookingsOrReports(cur?.toLowerCase() as "bookings" | "reports")
              setNotificationCount({ bookings: 0, reports: 0 });
              router.replace({
                pathname: "/dashboard/orders",
                query: {
                  ...router.query,
                  tab: cur?.toLowerCase(),
                  member_id_highlight: ""
                },
              });
            }}
          >
            {cur}{" "}
            {notificationCount[cur?.toLowerCase()] > 0 && (
              <span>{notificationCount[cur?.toLowerCase()]}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default BookingOrReport;
