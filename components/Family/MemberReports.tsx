import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import moment from "moment";

import styles from "./familyMember.module.css";
import { NoDataAvailable } from "./SelectedMember";
import DownloadIcon from "../../assets/svg/downloadIcon.svg";
// @ts-ignore
import ShareSvg from "../../assets/svg/share.svg";
import CopyIcon from "../../assets/svg/copyIcon.svg";

interface IProps {
  reports: any;
  memberId: string;
  setToast: React.Dispatch<React.SetStateAction<string>>;
}

const MemberReports: React.FC<IProps> = ({ reports, memberId, setToast }) => {
  const router = useRouter();
  
  const [windowWidth, setWindowWidth] = useState<number>();

  useEffect(() => {
    if (window.screen) {
      setWindowWidth(window.screen.width);
    }
  }, []);

  const getReportStatus = (data: any) => {
    if (data?.report_status == "partial") {
      return "partially";
    } else if (data?.report_status == "consolidate") {
      return "ready";
    } else {
      return "not";
    }
  };

  const reportURL = (item: any) => {
    const reportLink =
      item?.length > 0
        ? item[0]?.report_url
          ? item[0]?.report_url
          : item[0]?.report
        : "";
    return reportLink;
  };

  async function downloadHandler(imageSrc: any) {
    const image = await fetch(imageSrc);
    const imageBlog = await image.blob();
    const imageURL = URL.createObjectURL(imageBlog);

    const link = document.createElement("a");
    link.href = imageURL;
    link.download = "Report";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  const handleReportDownload = async (data: any) => {
    const reportLink =
      data?.length > 0 && data[0]?.report_url
        ? data[0]?.report_url
        : data[0]?.report;
    reportLink && downloadHandler(reportLink);
  };

  const reportURLCopy = (item: any) => {
    const reportLink =
      item?.length > 0
        ? item[0]?.report_url
          ? item[0]?.report_url
          : item[0]?.report
        : "";
    if (windowWidth > 480 && reportLink) {
      navigator.clipboard.writeText(reportLink).then(
        () => {
          setToast("Report link copied!");
        },
        () => {
          setToast("Error, report link not copied!");
        }
      );
    }
    return reportLink;
  };

  return (
    <div className={styles["selectedMember__details--test"]}>
      {reports && reports?.results?.length === 0 && (
        <>
          <NoDataAvailable text="You don&#39;t have any Test Reports" />
          <div
            className={styles.fmPrescrition__uploadPresBtn}
            onClick={() => router.push("/search")}
          >
            Book A Test
          </div>
        </>
      )}
      {reports && reports?.results?.length > 0 && (
        <div className={styles["selectedMember__test--container"]}>
          {reports?.results?.map((report: any, index: number) => {
            const memberDetails =
              +memberId === report?.customerid
                ? report
                : report?.additional_members[0];

            return (
              <div className={styles.selectedMember__test} key={index}>
                <div className={styles["selectedMember__test--user"]}>
                  <p>{memberDetails?.customer_name}</p>
                  <p>ID: {memberDetails?.pk}</p>
                </div>
                <div className={styles["selectedMember__test--package"]}>
                  <span>
                    {memberDetails?.packages[0]?.name.startsWith(
                      "Recommendation Package"
                    )
                      ? "Your Special Package"
                      : memberDetails?.packages[0]?.name.length < 30
                      ? memberDetails?.packages[0]?.name
                      : memberDetails?.packages[0]?.name.substring(0, 30) +
                        "..."}
                    {memberDetails?.packages?.length - 1 > 0 &&
                      ` + ${memberDetails?.packages?.length - 1}`}
                  </span>
                  <span className={styles.selectedMember__line} />
                  <span>
                    Booked on{" "}
                    {moment(memberDetails?.booking_date).format("Do MMM YYYY")}
                  </span>
                </div>
                <p
                  className={styles["selectedMember__test--status"]}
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
                </p>
                <div className={styles["selectedMember__test--actions"]}>
                  <div>
                    <div
                      className={styles["selectedMember__test--icon"]}
                      style={{
                        cursor:
                          getReportStatus(memberDetails) === "not"
                            ? "not-allowed"
                            : "",
                        opacity:
                          getReportStatus(memberDetails) === "not" ? "0.5" : "",
                      }}
                    >
                      {getReportStatus(memberDetails) === "partially" ||
                      getReportStatus(memberDetails) === "ready" ? (
                        <DownloadIcon
                          style={{
                            width: "100%",
                            height: "100%",
                          }}
                          onClick={() => {
                            handleReportDownload(memberDetails?.booking_report);
                          }}
                        />
                      ) : (
                        <DownloadIcon
                          style={{
                            width: "100%",
                            height: "100%",
                          }}
                        />
                      )}
                    </div>
                    <div
                      className={styles["selectedMember__test--icon"]}
                      style={{
                        cursor:
                          getReportStatus(memberDetails) === "not"
                            ? "not-allowed"
                            : "",
                        opacity:
                          getReportStatus(memberDetails) === "not" ? "0.5" : "",
                      }}
                    >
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
                          <ShareSvg style={{ width: "100%", height: "100%" }} />
                        </a>
                      ) : (
                        <div className={styles.report__copy}>
                          {getReportStatus(memberDetails) === "partially" ||
                          getReportStatus(memberDetails) === "ready" ? (
                            <CopyIcon
                              className={styles.reportCard__actions__shareIcon}
                              onClick={() => {
                                reportURLCopy(memberDetails?.booking_report);
                              }}
                              style={{
                                height: "100%",
                                width: "100%",
                              }}
                            />
                          ) : (
                            <CopyIcon
                              className={styles.reportCard__actions__shareIcon}
                              style={{
                                height: "100%",
                                width: "100%",
                                opacity:
                                  getReportStatus(memberDetails) === "not"
                                    ? "0.5"
                                    : "",
                                cursor:
                                  getReportStatus(memberDetails) === "not"
                                    ? "not-allowed"
                                    : "",
                              }}
                            />
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  {getReportStatus(memberDetails) === "not" ? (
                    <button
                      type="button"
                      disabled
                      style={{
                        background: "#666",
                        cursor: "not-allowed",
                        opacity: "0.5",
                      }}
                    >
                      View Report
                    </button>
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
        </div>
      )}
    </div>
  );
};

export default MemberReports;
