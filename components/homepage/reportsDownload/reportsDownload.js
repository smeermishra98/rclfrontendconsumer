import { CircularProgress } from "@mui/material";
import { unwrapResult } from "@reduxjs/toolkit";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { BiChevronRight } from "react-icons/bi";
import { useDispatch } from "react-redux";
import { getFormattedDate } from "../../../shared/utils";
import { getReportDownload } from "../../../src/slice/BookingSlice";
import * as styles from "./reportsDownload.module.css";
// import AlertModal from "../../alertModal/alertModal";

const ReportCard = ({ booking, setAlertMessage, bookingId }) => {
  const [showBePatient, setShowBePatient] = useState(true);
  const [reportStatus, setReportStatus] = useState("");
  const [bgColor, setBgColor] = useState("#FFF7E9");
  const [disableBtn, setDisableBtn] = useState(false);
  const [isReportDownloading, setIsReportDownloading] = useState(false);

  const dispatch = useDispatch();

  const getBookingStatus = () => {
    if (booking?.reportStatus == "partial") {
      setReportStatus("partially");
      setBgColor("#FFF7E9");
    } else if (booking?.reportStatus == "consolidate") {
      setShowBePatient(false);
      setReportStatus("");
      setBgColor("#E9FFEC");
    } else {
      setBgColor("#FFEFE9");
      setDisableBtn(true);
      setReportStatus("not");
    }
  };

  // const iOS = () => {
  //   return [
  //     "iPad Simulator",
  //     "iPhone Simulator",
  //     "iPod Simulator",
  //     "iPad",
  //     "iPhone",
  //     "iPod",
  //     "MacIntel",
  //   ].includes(navigator.platform);
  //   // iPad on iOS 13 detection
  //   // (navigator.userAgent.includes("Mac") && "ontouchend" in document)
  // };

  const handleShowReport = async () => {
    setIsReportDownloading(true);
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    const isAdditional = booking?.isAdditional;
    const id = booking?.id;
    const data = { isAdditional, pk: id, token: token };
    const getReport = await dispatch(getReportDownload(data));
    const Report = unwrapResult(getReport);
    if (
      Report?.allReportDetails ||
      Report?.allReportDetails?.reportDetails ||
      Report?.allReportDetails?.reportUrl
    ) {
      let fileURL = Report?.allReportDetails?.reportUrl;
      fetch(fileURL, {
        mode: "cors",
        method: "GET",
      })
        .then((resp) => {
          return resp.blob();
        })
        .then((blob) => {
          const fileURLObj = window.URL.createObjectURL(blob);
          let downloadAnchor = document.getElementById(
            `report-download-${booking?.id}`
          );
          downloadAnchor.href = fileURLObj;
          // the filename you want
          // a.download = 'report';
          // document.body.appendChild(a);
          downloadAnchor.click();
          // window.URL.revokeObjectURL(url);
          // alert('your file has downloaded!'); // or you know, something with better UX...
          setIsReportDownloading(false);
          window.URL.revokeObjectURL(fileURLObj);
        })
        .catch((err) => {
          setIsReportDownloading(false);
          // setAlertMessage("Sorry. Report download error.")
        });
      // let downloadAnchor = document.getElementById(`report-download-${booking?.id}`);
      // if (downloadAnchor) {
      //   downloadAnchor.setAttribute('href', Report.allReportDetails?.reportUrl)
      //   downloadAnchor.click()
      // }
      // if (iOS()) {
      //   window.location.assign(Report.allReportDetails?.reportUrl);
      // } else {
      //   window.open(Report.allReportDetails?.reportUrl, "_blank");
      // }
    } else {
      setIsReportDownloading(false);
      // setAlertMessage("Sorry. Report download error.")
    }
  };

  const handleShare = async () => {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    const isAdditional = booking?.isAdditional;
    const id = booking?.id;
    const data = { isAdditional, id, token: token };
    const getReport = await dispatch(getReportDownload(data));
    const Report = unwrapResult(getReport);
    if (
      Report?.allReportDetails ||
      Report?.allReportDetails?.reportDetails ||
      Report?.allReportDetails?.reportUrl
    ) {
      const link = Report.allReportDetails?.reportUrl;
      const downlaodLink = document.createElement("a");
      downlaodLink.href = `whatsapp://send/?text=${link}`;
      downlaodLink.click();

      if (navigator.share) {
        navigator.share({
          url: link,
        });
      }
    }
  };

  useEffect(() => {
    getBookingStatus();
  }, [booking]);

  return (
    <>
      <div className={styles.reportBox}>
        <div className={styles.nameAndId}>
          <div className={styles.reportName}>{booking?.name}</div>
          <div className={styles.reportId}>ID:{bookingId}</div>
        </div>
        <div className={styles.packageNameAndDate}>
          {booking?.packages?.length && (
            <span
              className={styles.packageName}
              style={{
                maxWidth:
                  booking?.packages?.length > 1 ? "calc(100% - 25ch)" : "",
              }}
            >
              {booking?.packages[0].packageName?.startsWith(
                "Recommendation Package"
              )
                ? "Your Special Package"
                : booking?.packages[0].packageName}
            </span>
          )}
          {booking?.packages?.length > 1 ? (
            <span className={styles.memCount}>
              &nbsp;+{booking?.packages?.length - 1}&nbsp;More
            </span>
          ) : (
            ""
          )}
          <span className={styles.packageDate}>
            | Booked On&nbsp;{getFormattedDate(new Date(booking?.bookingDate))}
          </span>
        </div>
        <div
          style={{ backgroundColor: bgColor }}
          className={styles.reportStatus}
        >
          {showBePatient ? "Be patient, y" : "Y"}our report is{" "}
          <span style={{ fontWeight: "500" }}>{reportStatus} ready!</span>
        </div>
        <div className={styles.downloadReportSec}>
          <button
            onClick={handleShowReport}
            style={disableBtn ? { background: "#7B7B7B" } : null}
            className={styles.btnDownloadBtn}
            disabled={isReportDownloading || disableBtn}
          >
            {isReportDownloading ? (
              <CircularProgress
                size="15px"
                thickness={6}
                style={{ color: "white" }}
              />
            ) : (
              "Download Report"
            )}
          </button>
          <a
            download={booking?.name + "-" + bookingId + ".pdf"}
            id={`report-download-${booking?.id}`}
            href=""
            style={{ opacity: "0" }}
            aria-label={`${booking?.id}.pdf`}
          />
        </div>
        <div className={styles.reportIcons}>
          {/* <div onClick={handleShowReport} className={styles.reportIcon}>
              <IoIosEye size={20} />
            </div> */}
          {/* <div onClick={handleShare} className={styles.reportIcon}>
              <IoIosShareAlt size={20} />
            </div> */}
        </div>
      </div>
    </>
  );
};

const ReportsDownload = ({ lastBookingData }) => {
  const router = useRouter();

  const [alertMessage, setAlertMessage] = useState("");

  return (
    <>
      <div className={styles.container}>
        <div className={styles.container1}>
          <div className={styles.headDiv}>
            <div className={styles.heading}>Check Out Your Reports!</div>
            <div
              onClick={() => {
                router.push({
                  pathname: "/my-reports",
                  query: {
                    from: "homePage",
                  },
                });
              }}
              className={styles.seeAll}
            >
              <div className={styles.seeAllTxt}>See All</div>
              <div className={styles.seeAllBtn}>
                <BiChevronRight size={25} />
              </div>
            </div>
          </div>
          <div className={styles.reportCards}>
            {lastBookingData &&
              lastBookingData.map((booking, i) => {
                return (
                  <div key={i}>
                    <ReportCard
                      booking={{ ...booking }}
                      setAlertMessage={setAlertMessage}
                      bookingId={lastBookingData[0]?.id}
                    />
                  </div>
                );
              })}
          </div>
        </div>
      </div>
      {/* <AlertModal alertMessage={alertMessage} setAlertMessage={setAlertMessage} /> */}
    </>
  );
};

ReportsDownload.defaultProps = {
  lastBookingData: [
    {
      name: "Ankur",
      packages: [
        {
          packageId: "",
          packageName: "Covid RT PCR Test",
          packageSlug: "",
        },
        {
          packageId: "",
          packageName: "Covid RT PCR Test",
          packageSlug: "",
        },
      ],
      reportStatus: "consolidate",
      isAdditional: false,
      bookingDate: "2022-11-01",
      id: 1348842,
    },
    {
      name: "Lokesh",
      packages: [
        {
          packageId: "",
          packageName: "Covid RT PCR Test",
          packageSlug: "",
        },
      ],
      reportStatus: "none",
      isAdditional: true,
      bookingDate: "2022-11-01",
      id: 189812,
    },
  ],
};

export default ReportsDownload;
