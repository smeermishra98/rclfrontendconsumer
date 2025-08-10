import React, { useEffect, useState } from "react";
import moment from "moment";
import { useRouter } from "next/router";
import { CircularProgress } from "@mui/material";

import PackageDetailsDrawer from "../packageDetailsDrawer/packageDetailsDrawer";

import ShowReport from "/assets/svg/show.svg";
import DownloadReport from "/assets/svg/download_blue.svg";

import styles from "./member.module.scss";
import { useDeviceType } from "../../customHooks";
import axios from "axios";
import { useSelector } from "react-redux";
import { PrefixApi } from "../../src/slice/PrefixApi";

type Props = {
  report: any;
  selectedMember: string;
};

type MemberInfoProps = {
  title: string;
  info: string;
};

type MemberBtnProps = {
  icon: any;
  text: string;
  disabled: boolean;
  onClick: () => void;
};

const MemberTitleInfo = ({ title, info }: MemberInfoProps) => {
  return (
    <div className={styles.report__header__info}>
      <p>{title}</p>
      <p
        style={{
          color:
            info === "In-Process"
              ? "#0E3F6C"
              : info === "Partially Ready"
              ? "#FFB75E"
              : info === "Ready"
              ? "#31CCB0"
              : "",
        }}
      >
        {info}
      </p>
    </div>
  );
};

const MemberBtn = ({ icon, text, onClick, disabled }: MemberBtnProps) => {
  return (
    <button
      type="button"
      className={`${
        disabled
          ? `${styles.report__btn} ${styles["report__btn--disabled"]}`
          : styles.report__btn
      }`}
      onClick={onClick}
      disabled={disabled}
    >
      <span className={styles.report__btn__icon}>{icon}</span>
      <span className={styles.report__btn__text}>{text}</span>
    </button>
  );
};

const MemberReport = ({ report, selectedMember }: Props) => {
  const router = useRouter();

  const [isReportDownloading, setIsReportDownloading] = useState(false);

  const [showProductPDP, setShowProductPDP] = useState(false);
  const [pdpPackage, setPdpPackage] = useState({});

  const getReportStatus = (data: any) => {
    if (data?.report_status == "partial") {
      return "partially";
    } else if (data?.report_status == "consolidate") {
      return "ready";
    } else {
      return "not";
    }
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
    setIsReportDownloading(false);
  }

  const handleReportDownload = async (data: any) => {
    const reportLink =
      data?.length > 0 && data[0]?.report_url
        ? data[0]?.report_url
        : data[0]?.report;
    reportLink && downloadHandler(reportLink);
  };

  const memberDetails =
    report?.additional_members?.length > 0
      ? report?.additional_members[0]
      : report;

  const reportStatus = getReportStatus(memberDetails);

  let reportStatusText = "";

  if (reportStatus === "not") {
    reportStatusText = "In-Process";
  } else if (reportStatus === "partially") {
    reportStatusText = "Partially Ready";
  } else if (reportStatus === "ready") {
    reportStatusText = "Ready";
  }

  useEffect(() => {
    if (!showProductPDP) {
      setPdpPackage({});
    }
  }, [showProductPDP]);

  const { userDetails } = useSelector((state: any) => state.loginPageSlice);

  const fetchPartiallyReadyReport = async (bookingId: string | number) => {
    setIsReportDownloading(true);

    const { data } = await axios.get(
      `${PrefixApi}booking/report_status/${bookingId}/`,
      {
        headers: {
          Authorization: `Token ${userDetails?.user?.token}`,
        },
      }
    );

    setIsReportDownloading(false);

    if (data?.allReportDetails?.reportUrl) {
      const { reportUrl } = data?.allReportDetails;

      downloadHandler(reportUrl);
    }
  };

  return (
    <>
      <div className={styles.report}>
        <div className={styles.report__header}>
          <MemberTitleInfo
            title="Date"
            info={moment(report?.created_at).format("Do MMM YYYY")}
          />
          <MemberTitleInfo title="Booking ID" info={memberDetails?.pk} />
          <MemberTitleInfo title="Report Status" info={reportStatusText} />
        </div>

        {/* showing packages for the report */}
        <div className={styles.report__packagesContainer}>
          {memberDetails?.packages?.map((curPackage: any, index: number) => {
            return (
              <div key={index} className={styles.report__package}>
                <p
                  onClick={() => {
                    setShowProductPDP(true);
                    setPdpPackage(curPackage);
                  }}
                >
                  {curPackage?.name}
                </p>
              </div>
            );
          })}
        </div>

        {/* displaying view and download report btn */}
        <div className={styles.report__btn__container}>
          <MemberBtn
            icon={<ShowReport style={{ width: "100%", height: "100%" }} />}
            text={useDeviceType() === "mobile" ? "View" : "View Report"}
            onClick={() => {
              // @ts-ignore
              window.gtag("event", "booking_view_report", {
                page_title: "Booking & Reports",
              });
              router.push(
                `/smart-report?bookingId=${memberDetails?.pk}&customerId=${
                  memberDetails?.customerid ??
                  memberDetails?.additional_customerid
                }&parent_id=${selectedMember}&abnormal=0&parameter=all`
              );
            }}
            disabled={getReportStatus(memberDetails) !== "ready"}
          />

          {isReportDownloading ? (
            <div className={styles.report__btn__download}>
              <CircularProgress />
              <p>Download</p>
            </div>
          ) : (
            <MemberBtn
              icon={
                <DownloadReport style={{ width: "100%", height: "100%" }} />
              }
              text="Download"
              onClick={() => {
                // Track Moengage event
                // @ts-ignore
                window.Moengage?.track_event("rcl_report_download_click", {
                  version: "v5",
                });

                if (getReportStatus(memberDetails) === "partially") {
                  fetchPartiallyReadyReport(memberDetails?.pk);
                } else if (getReportStatus(memberDetails) === "ready") {
                  handleReportDownload(memberDetails?.booking_report);
                }
              }}
              disabled={getReportStatus(memberDetails) === "not"}
            />
          )}
        </div>
      </div>
      {/* @ts-ignore */}
      <PackageDetailsDrawer
        setShowPackageDetailsDrawer={setShowProductPDP}
        packageDetails={pdpPackage}
        showPackageDetailsDrawer={showProductPDP}
      />
    </>
  );
};

export default MemberReport;
