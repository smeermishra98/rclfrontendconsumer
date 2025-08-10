import React, { useEffect, useState } from "react";

// assets
import DownloadIcon from "../../../assets/svg/downloadIcon.svg";
import ShareIcon from "../../../assets/svg/shareIcon.svg";
import CopyIcon from "../../../assets/svg/copyIcon.svg";

// Styles
import styles from "./reportCard.module.css";

// helper functions
import { getFormattedDate } from "../../../shared/utils";

// components
import AlertSnackbar from "../../CartV2/AlertSnackbar/AlertSnackbar";

const ReportCard = ({ reports, activeMemberId }) => {
  const [isReportDownloading, setIsReportDownloading] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState("");
  const [windowWidth, setWindowWidth] = useState();
  useEffect(() => {
    if (window.screen) {
      setWindowWidth(window.screen.width);
    }
  }, []);

  const getReportStatus = (data) => {
    if (data?.report_status == "partial") {
      return "partially";
    } else if (data?.report_status == "consolidate") {
      return "ready";
    } else {
      return "not";
    }
  };

  async function downloadHandler(imageSrc) {
    const image = await fetch(imageSrc);
    const imageBlog = await image.blob();
    const imageURL = URL.createObjectURL(imageBlog);

    const link = document.createElement("a");
    link.href = imageURL;
    link.download = "Report";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setIsReportDownloading(false);
  }

  const handleReportDownload = async (data) => {
    setIsReportDownloading(true);
    const reportLink =
      data?.length > 0 && data[0]?.report_url
        ? data[0]?.report_url
        : data[0]?.report;
    reportLink && downloadHandler(reportLink);
  };

  const reportURLCopy = (item) => {
    const reportLink =
      item?.length > 0
        ? item[0]?.report_url
          ? item[0]?.report_url
          : item[0]?.report
        : "";
    if (windowWidth > 480 && reportLink) {
      navigator.clipboard.writeText(reportLink).then(
        () => {
          setCopiedMsg("Report link copied!");
        },
        () => {
          setCopiedMsg("Error, report link not copied!");
        }
      );
    }
    return reportLink;
  };

  const reportURL = (item) => {
    const reportLink =
      item?.length > 0
        ? item[0]?.report_url
          ? item[0]?.report_url
          : item[0]?.report
        : "";
    return reportLink;
  };

  return (
    <>
      {reports?.results?.length > 0 &&
        reports?.results?.map((data, index) => {
          const memberDetails =
            activeMemberId === data?.customerid
              ? data
              : data?.additional_members[0];
          // console.log(memberDetails, "memberDetails");
          return (
            <div
              className={styles.reportCard}
              key={index}
              id={`report${index}`}
            >
              <div className={styles.reportCard__userDetails}>
                <span className={styles.reportCard__userName}>
                  {memberDetails?.customer_name
                    ? memberDetails?.customer_name
                    : "Guest"}
                </span>
                <span className={styles.reportCard__userId}>
                  ID: {data?.pk}
                </span>
              </div>
              <div className={styles.reportCard__bookedTests}>
                {memberDetails?.packages?.length && (
                  <span className={styles.reportCard__bookedTestName}>
                    {memberDetails?.packages[0]?.name.startsWith(
                      "Recommendation Package"
                    )
                      ? "Your Special Package"
                      : memberDetails?.packages[0]?.name.length > 30
                      ? memberDetails?.packages[0]?.name.substring(0, 30) +
                        "..."
                      : memberDetails?.packages[0]?.name}{" "}
                    {memberDetails?.packages?.length > 1
                      ? "+" + (memberDetails?.packages?.length - 1)
                      : ""}{" "}
                    |
                  </span>
                )}{" "}
                <span className={styles.reportCard__bookedOn}>
                  Booked On {getFormattedDate(new Date(data?.booking_date))}
                </span>
              </div>
              <div
                className={styles.reportCard__status}
                style={
                  getReportStatus(memberDetails) === "partially"
                    ? { background: "#FFF7E9" }
                    : getReportStatus(memberDetails) === "ready"
                    ? { background: "#E8FFFB" }
                    : { background: "#FFF0E8" }
                }
              >
                {getReportStatus(memberDetails) === "partially"
                  ? "Be patient, your report is partially ready!"
                  : getReportStatus(memberDetails) === "ready"
                  ? "Your report is ready!"
                  : "Be patient, your report is not ready!"}
              </div>
              <div className={styles.reportCard__actions}>
                <div className={styles.reportCard__actionsIcons}>
                  {/* {isReportDownloading ? (
                    <div className={styles.reportCard__loader}>
                      <CircularProgress
                        size="15px"
                        thickness={6}
                        style={{ color: "white" }}
                      />
                    </div>
                  ) : ( */}
                  <DownloadIcon
                    className={styles.reportCard__actions__downloadIcon}
                    onClick={() => {
                      handleReportDownload(memberDetails?.booking_report);
                    }}
                    style={
                      getReportStatus(memberDetails) === "not"
                        ? { opacity: "0.5", cursor: "not-allowed" }
                        : {}
                    }
                  />
                  {/* )} */}
                  {windowWidth < 480 ? (
                    <a
                      href={
                        !(getReportStatus(memberDetails) === "not") &&
                        `whatsapp://send?text=${reportURL(
                          memberDetails?.booking_report
                        )}`
                      }
                      data-action="share/whatsapp/share"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ShareIcon
                        className={styles.reportCard__actions__shareIcon}
                        // onClick={() => {
                        //   !(getReportStatus(memberDetails) === "not") &&
                        //     reportURL(memberDetails?.booking_report);
                        // }}
                        style={
                          getReportStatus(memberDetails) === "not"
                            ? { opacity: "0.5", cursor: "not-allowed" }
                            : {}
                        }
                      />
                    </a>
                  ) : getReportStatus(memberDetails) === "partially" ||
                    getReportStatus(memberDetails) === "ready" ? (
                    <CopyIcon
                      className={styles.reportCard__actions__shareIcon}
                      onClick={() => {
                        reportURLCopy(memberDetails?.booking_report);
                      }}
                      style={
                        getReportStatus(memberDetails) === "not"
                          ? { opacity: "0.5", cursor: "not-allowed" }
                          : {}
                      }
                    />
                  ) : (
                    <CopyIcon
                      className={styles.reportCard__actions__shareIcon}
                      style={
                        getReportStatus(memberDetails) === "not"
                          ? { opacity: "0.5", cursor: "not-allowed" }
                          : {}
                      }
                    />
                  )}
                </div>
                {getReportStatus(memberDetails) === "not" ? (
                  <div
                    className={`${styles.reportCard__actions__view} ${styles.reportCard__actions__viewDisabled}`}
                  >
                    View Report
                  </div>
                ) : (
                  <a
                    href={`${reportURL(memberDetails?.booking_report)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <div className={styles.reportCard__actions__view}>
                      View Report
                    </div>
                  </a>
                )}
              </div>
            </div>
          );
        })}
      <AlertSnackbar
        message={copiedMsg}
        setMessage={setCopiedMsg}
        id={"reportCopied"}
        autoHideTime={3000}
      />
    </>
  );
};

export default ReportCard;
