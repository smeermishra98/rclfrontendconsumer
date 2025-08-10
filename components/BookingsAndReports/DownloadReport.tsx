import React, { useState } from "react";

import styles from "./booking.module.scss";
import { CircularProgress } from "@mui/material";
import { PrefixApi } from "../../src/slice/PrefixApi";
import axios from "axios";
import { useSelector } from "react-redux";
import DownloadReportIcon from "/assets/svg/download_blue.svg";
import { useDeviceType } from "../../customHooks";

interface Iprops {
  reportStatus: string;
  data: any;
  style?: React.CSSProperties;
}

const DownloadReport: React.FC<Iprops> = ({ reportStatus, data, style }) => {
  const [downloadReportLoading, setDownloadReportLoading] =
    useState<boolean>(false);

  const { userDetails } = useSelector((state: any) => state.loginPageSlice);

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
    setDownloadReportLoading(false);
  }

  const fetchPartiallyReadyReport = async (bookingId: string | number) => {
    try {
      setDownloadReportLoading(true);

      const { data } = await axios.get(
        `${PrefixApi}booking/report_status/${bookingId}/`,
        {
          headers: {
            Authorization: `Token ${userDetails?.user?.token}`,
          },
        }
      );

      setDownloadReportLoading(false);

      if (data?.allReportDetails?.reportUrl) {
        const { reportUrl } = data?.allReportDetails;

        downloadHandler(reportUrl);
      }
    } catch (err: any) {
      setDownloadReportLoading(false);
      console.error(err);
    } finally {
      setDownloadReportLoading(false);
    }
  };

  const isMobile = useDeviceType() === "mobile";

  return (
    <>
      {reportStatus !== "not" ? (
        <div className={styles.bookingCard__report} style={style}>
          <>
            {downloadReportLoading ? (
              <CircularProgress size={isMobile ? "16px" : "24px"} />
            ) : (
              <div
                onClick={() => fetchPartiallyReadyReport(data?.pk ?? data?.id)}
              >
                <p>
                  {reportStatus === "ready"
                    ? "Report Download"
                    : "Partial Report Download"}
                </p>
                <div className={styles.bookingCard__report__icon}>
                  <DownloadReportIcon
                    style={{ width: "100%", height: "100%" }}
                  />
                </div>
              </div>
            )}
          </>
        </div>
      ) : null}
    </>
  );
};

export default DownloadReport;
