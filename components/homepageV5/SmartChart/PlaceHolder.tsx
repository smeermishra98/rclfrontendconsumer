import Image from "next/image";
import styles from "./info.module.scss";
import Info from "./assets/Info.svg";
const PlaceHolder = ({
  bookingId,
  smartReport,
  createdDate,
  noDataAvailable,
  selectedMember,
}) => {

    const viewFullReportEvent = (testLink: any) => {
        window.gtag("event", "rcl_home_smart_chart_vew_report_click", {
          test_link: testLink,
          event_id: "view_report_smart_report",
        });
    
        window.Moengage.track_event("rcl_home_smart_chart_vew_report_click", {
          test_link: testLink,
          event_id: "view_report_smart_report",
        });
      };
      
  return (
    <div className={styles.placeholder_outer}>
      <div className={styles.placeholder_heading}>
        <h1>
          View{" "}
          { smartReport
            ? `Smart Reports`
            : `Reports`}{" "}
          Here
        </h1>
        <div className={styles.date}>
          <span>{createdDate}</span>
        </div>
      </div>
      <div className={styles.placeholder_img}>
        <Image
          src="https://static-redcliffelabs.s3.amazonaws.com/media/gallary-file/None/fd98ca7a-8c55-44da-afd7-f1c473ab8024.webp"
          width={500}
          height={50}
          alt="bar"
          className={styles.img}
        />
      </div>
      <div className={styles.placeholder_bottom}>
        <p>
          <Info className={styles.icon} />{" "}
          {noDataAvailable ? noDataAvailable && smartReport ? "View your Smart report here" : "View your report here" : `Your ${
                smartReport ? `smart reports` : `reports`
              } will be visible here soon`}
          .
        </p>
        <a
          onClick={() =>
            noDataAvailable
              ? viewFullReportEvent(
                  `/smart-report?bookingId=${bookingId}&customerId=${selectedMember}&parent_id=${selectedMember}&abnormal=0&parameter=all`
                )
              : null
          }
          href={
            noDataAvailable
              ? `/smart-report?bookingId=${bookingId}&customerId=${selectedMember}&parent_id=${selectedMember}&abnormal=0&parameter=all`
              : `bookings/view?bookingId=${bookingId}&type=0`
          }
        >
          {" "}
          <span> {noDataAvailable ? "View" : "Track"}&raquo;</span>{" "}
        </a>
      </div>
    </div>
  );
};

export default PlaceHolder;
