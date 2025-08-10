import React, { useState, useEffect } from "react";
import * as styles from "./Timeline.module.css";
import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import Image from "next/legacy/image";
import TimelineOppositeContent from "@mui/lab/TimelineOppositeContent";
import moment from "moment";
import { AiOutlineCloseCircle } from "react-icons/ai";
import { Modal } from "react-responsive-modal";
import TrackPhlebo from "./TrackPhlebo";
import { getStepRemark } from "../../src/slice/BookingSlice";
import { useSelector, useDispatch } from "react-redux";


const MyTimeline = ({ timelineData, closeTrack }) => {

  const dispatch = useDispatch()
  const [open, setOpen] = useState(false);
  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);

  const [msgData, setMsgData] = useState("");

  const stepRemark = useSelector((state) => state.BookingSlice.setpRemark)

  useEffect(() => {
    // const msgUpdate = () => {
    if (timelineData?.created_at !== null) {
      setMsgData(stepRemark?.booking_created)

    }
    if (timelineData?.verification_time !== "" && timelineData?.verification_time !== null) {
      setMsgData(stepRemark?.booking_verified)
    }
    if (timelineData?.phlebo_assign_time !== null) {
      setMsgData(stepRemark?.phlebo_assigned)
    }
    if (timelineData?.phlebo_start_time !== null) {
      setMsgData(stepRemark?.phlebo_left_for_location)
    }
    // if(timelineData?.verification_status !== null && timelineData.verification_status == "confirmed") {
    //   setMsgData(`${stepRemark?.booking_verified}`)
    // } 
    if (timelineData?.phlebo_end_time !== null) {
      setMsgData(stepRemark?.phlebo_reached_your_location)
    }
    if (timelineData?.pickup_time !== null) {
      setMsgData(stepRemark?.sample_collected)
    }
    if (timelineData?.sample_reached_time !== null) {
      setMsgData(stepRemark?.sample_received_at_lab)
    }
    if (timelineData?.report_status !== "none" && timelineData?.report_status !== "pending" && timelineData?.report_status !== null && timelineData?.report_status !== "dismissed") {
      setMsgData(stepRemark?.report_generated)
    }

  }, [stepRemark])

  useEffect(() => {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    const data = {
      token: token,
      id: timelineData?.pk,
    }
    dispatch(getStepRemark(data))

  }, []);

  const sampleReachedTime = Date.parse(timelineData?.sample_reached_time);
  const sampleReachedTimeSec = (sampleReachedTime / 1000);
  const pickupTimeCon = `${timelineData?.pickup_date} ${timelineData?.pickup_time}`;
  const pickupTime = Date.parse(pickupTimeCon);
  const pickupTimeSec = (pickupTime / 1000);
  const timeDiffInSec = (sampleReachedTimeSec - pickupTimeSec);

  return (
    <>
      <div className={styles.container}>
        <div className={styles.crossBtn}>
          {" "}
          <AiOutlineCloseCircle onClick={closeTrack} />{" "}
        </div>
        <div className={styles.head}>
          <h1>Order Number {timelineData ? timelineData.pk : "none"}</h1>
          <p>  {msgData}</p>
        </div>
        <div className={styles.timelineCont}>
          <Timeline position="left">
            <TimelineItem>
              <TimelineOppositeContent>
                <div className={styles.timelineTitleActive}>
                  Booking Created
                </div>
              </TimelineOppositeContent>
              <TimelineSeparator>
                <div className={styles.timelineImg}>
                  <Image
                    src={
                      "https://redcliffelabsbackenddev.s3.amazonaws.com/media/gallary-file/None/ceefa343-49a5-4300-9aa8-707aa371cb83.svg"
                    }
                    alt=""
                    width={50}
                    height={50}
                  ></Image>
                </div>
                <TimelineConnector />
              </TimelineSeparator>

              <TimelineContent>
                <div className={styles.timelineTime}>
                  {timelineData
                    ? moment(timelineData.created_at).format("LT")
                    : null}
                </div>
                <div className={styles.timelineDate}>
                  {timelineData
                    ? moment(timelineData.created_at).format("MMMM Do YYYY")
                    : null}
                  {/* May 24, 2022 */}
                </div>
              </TimelineContent>
            </TimelineItem>

            {/* <TimelineItem>
              <TimelineOppositeContent>
                <div
                  className={
                    timelineData &&
                    timelineData.verification_time === null &&
                    timelineData &&
                    timelineData.phlebo_assign_time === null
                      ? `${styles.timelineTitleNotActive}`
                      : `${styles.timelineTitleActive}`
                  }
                >
                  Booking Verified
                </div>
              </TimelineOppositeContent>
              <TimelineSeparator>
                <div
                  className={
                    timelineData &&
                    timelineData?.verification_time === null &&
                    timelineData &&
                    timelineData.phlebo_assign_time === null
                      ? `${styles.timelineImgGray}`
                      : `${styles.timelineImg}`
                  }
                >
                  <Image
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/63942c4d-cfc7-43a6-8df4-140628b04026.svg"
                    }
                    alt=""
                    width={50}
                    height={50}
                  ></Image>
                </div>
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent>
                {timelineData &&
                timelineData?.verification_time === null &&
                timelineData.phlebo_assign_time === null ? null : (
                  <>
                    <div className={styles.timelineTime}>
                      {timelineData && timelineData?.verification_time
                        ? moment(timelineData?.verification_time).format("LT")
                        : moment(timelineData?.phlebo_assign_time).format("LT")}
                    </div>
                    <div className={styles.timelineDate}>
                      {timelineData && timelineData.verification_time
                        ? moment(timelineData?.verification_time).format(
                            "MMMM Do YYYY"
                          )
                        : moment(timelineData?.phlebo_assign_time).format(
                            "MMMM Do YYYY"
                          )}
                    </div>
                  </>
                )}
              </TimelineContent>
            </TimelineItem> */}

            <TimelineItem>
              <TimelineOppositeContent>
                <div
                  className={
                    timelineData && timelineData.phlebo_assign_time === null
                      ? `${styles.timelineTitleNotActive}`
                      : `${styles.timelineTitleActive}`
                  }
                >
                  Phlebo Assigned

                  {
                    timelineData && timelineData.phlebo_assign_time === null
                      ? null
                      : <>
                        <p className={`${styles.phleboName} ${styles.phleboNameDot}`}>
                          {timelineData && timelineData.phlebo
                            ? (timelineData?.phlebo.fullname) ?? (timelineData?.phlebo.name)
                            : null}
                        </p>
                        <p className={styles.phleboName}> +91 89889 80606 </p>
                      </>
                  }

                </div>
              </TimelineOppositeContent>
              <TimelineSeparator>
                <div
                  className={
                    timelineData && timelineData?.phlebo_assign_time === null
                      ? `${styles.timelineImgGray}`
                      : `${styles.timelineImg}`
                  }
                >
                  <Image
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/f0bea160-a413-4a9e-9b7e-1637e723ef9f.svg"
                    }
                    alt=""
                    width={50}
                    height={50}
                  ></Image>
                </div>
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent>
                {timelineData &&
                  timelineData?.phlebo_assign_time === null ? null : (
                  <>
                    <div className={styles.timelineTime}>
                      {timelineData
                        ? moment(timelineData?.phlebo_assign_time).format("LT")
                        : null}{" "}
                    </div>
                    <div className={styles.timelineDate}>
                      {timelineData
                        ? moment(timelineData?.phlebo_assign_time).format(
                          "MMMM Do YYYY"
                        )
                        : null}
                    </div>
                  </>
                )}
              </TimelineContent>
            </TimelineItem>

            <TimelineItem>
              <TimelineOppositeContent>
                <div
                  className={
                    timelineData && timelineData.phlebo_start_time === null
                      ? `${styles.timelineTitleNotActive}`
                      : `${styles.timelineTitleActive}`
                  }
                >
                  Phlebo Left For Location
                  <p
                    className={styles.phleboName}
                    style={{ textDecoration: "underline", cursor: "pointer" }}
                    onClick={onOpenModal}
                  >
                    {/* Track Phlebo */}
                  </p>
                </div>
                <Modal
                  open={open}
                  onClose={onCloseModal}
                  center
                  classNames={{
                    modal: "mapModal",
                  }}
                >
                  <TrackPhlebo />
                </Modal>
              </TimelineOppositeContent>
              <TimelineSeparator>
                <div
                  className={
                    timelineData && timelineData.phlebo_start_time === null
                      ? `${styles.timelineImgGray}`
                      : `${styles.timelineImg}`
                  }
                >
                  <Image
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/f0bea160-a413-4a9e-9b7e-1637e723ef9f.svg"
                    }
                    alt=""
                    width={50}
                    height={50}
                  ></Image>
                </div>
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent>
                {timelineData &&
                  timelineData?.phlebo_start_time === null ? null : (
                  <>
                    <div className={styles.timelineTime}>
                      {" "}
                      {moment(timelineData?.phlebo_start_time).format(
                        "LT"
                      )}{" "}
                    </div>
                    <div className={styles.timelineDate}>
                      {" "}
                      {moment(timelineData?.phlebo_assign_time).format(
                        "MMMM Do YYYY"
                      )}{" "}
                    </div>
                  </>
                )}
              </TimelineContent>
            </TimelineItem>

            <TimelineItem>
              <TimelineOppositeContent>
                <div
                  className={
                    timelineData && timelineData.phlebo_end_time === null
                      ? `${styles.timelineTitleNotActive}`
                      : `${styles.timelineTitleActive}`
                  }
                >
                  Phlebo Reached Your Location
                </div>
              </TimelineOppositeContent>
              <TimelineSeparator>
                <div
                  className={
                    timelineData && timelineData.phlebo_end_time === null
                      ? `${styles.timelineImgGray}`
                      : `${styles.timelineImg}`
                  }
                >
                  <Image
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/f0bea160-a413-4a9e-9b7e-1637e723ef9f.svg"
                    }
                    alt=""
                    width={50}
                    height={50}
                  ></Image>
                </div>
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent>
                {timelineData &&
                  timelineData?.phlebo_end_time === null ? null : (
                  <>
                    <div className={styles.timelineTime}>
                      {" "}
                      {moment(timelineData?.phlebo_end_time).format("LT")}{" "}
                    </div>
                    <div className={styles.timelineDate}>
                      {" "}
                      {moment(timelineData?.phlebo_end_time).format(
                        "MMMM Do YYYY"
                      )}{" "}
                    </div>
                  </>
                )}
              </TimelineContent>
            </TimelineItem>

            <TimelineItem>
              <TimelineOppositeContent>
                <div
                  className={
                    timelineData && timelineData.pickup_time === null
                      ? `${styles.timelineTitleNotActive}`
                      : `${styles.timelineTitleActive}`
                  }
                >
                  Sample Collected
                </div>
              </TimelineOppositeContent>
              <TimelineSeparator>
                <div
                  className={
                    timelineData && timelineData.pickup_time === null
                      ? `${styles.timelineImgGray}`
                      : `${styles.timelineImg}`
                  }
                >
                  <Image
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/c9163331-441a-4602-83f6-bb9c1532926b.svg"
                    }
                    alt=""
                    width={50}
                    height={50}
                  ></Image>
                </div>
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent>
                {timelineData && timelineData?.pickup_time === null ? null : (
                  <>
                    <div className={styles.timelineTime}>
                      {" "}
                      {timelineData?.pickup_time
                        ? moment(timelineData?.pickup_time, "HH:mm:ss").format(
                          "hh:mm A"
                        )
                        : null}
                    </div>
                    <div className={styles.timelineDate}>
                      {" "}
                      {timelineData?.pickup_date
                        ? moment(timelineData?.pickup_date).format(
                          "MMMM Do YYYY"
                        )
                        : null}
                    </div>
                  </>
                )}
              </TimelineContent>
            </TimelineItem>

            {timeDiffInSec <= 21600 ?
              <TimelineItem>
                <TimelineOppositeContent>
                  <div
                    className={
                      timelineData && timelineData.sample_reached_time === null
                        ? `${styles.timelineTitleNotActive}`
                        : `${styles.timelineTitleActive}`
                    }
                  >
                    Sample Received At Lab
                  </div>
                </TimelineOppositeContent>
                <TimelineSeparator>
                  <div
                    className={
                      timelineData && timelineData.sample_reached_time === null
                        ? `${styles.timelineImgGray}`
                        : `${styles.timelineImg}`
                    }
                  >
                    <Image
                      src={
                        "https://staticcdn.redcliffelabs.com/media/gallary-file/None/c9163331-441a-4602-83f6-bb9c1532926b.svg"
                      }
                      alt=""
                      width={50}
                      height={50}
                    ></Image>
                  </div>
                  <TimelineConnector />
                </TimelineSeparator>

                <TimelineContent>
                  {timelineData &&
                    timelineData?.sample_reached_time === null ? null : (
                    <>
                      <div className={styles.timelineTime}>
                        {" "}
                        {moment(timelineData?.sample_reached_time).format(
                          "LT"
                        )}{" "}
                      </div>
                      <div className={styles.timelineDate}>
                        {" "}
                        {moment(timelineData?.sample_reached_time).format(
                          "MMMM Do YYYY"
                        )}{" "}
                      </div>
                    </>
                  )}
                </TimelineContent>
              </TimelineItem> : null
            }

            <TimelineItem>
              <TimelineOppositeContent>
                <div
                  className={
                    (timelineData && timelineData?.report_status === "none") ||
                      timelineData?.report_status === null ||
                      timelineData?.report_status === "pending" || 
                      timelineData?.report_status === "dismissed"
                      ? `${styles.timelineTitleNotActive}`
                      : `${styles.timelineTitleActive}`
                  }
                >
                  Report Generated
                </div>
              </TimelineOppositeContent>
              <TimelineSeparator>
                <div
                  className={
                    (timelineData && timelineData?.report_status === "none") ||
                      timelineData?.report_status === null ||
                      timelineData?.report_status === "pending" || 
                      timelineData?.report_status === "dismissed"
                      ? `${styles.timelineImgGray}`
                      : `${styles.timelineImg}`
                  }
                >
                  <Image
                    src={
                      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/a0b76a50-064c-4ec3-8d8b-568e5834a48b.svg"
                    }
                    alt=""
                    width={50}
                    height={50}
                  ></Image>
                </div>
              </TimelineSeparator>

              <TimelineContent>
                {(timelineData && timelineData?.report_status === "none") ||
                  timelineData?.report_status === null ||
                  timelineData?.report_status === "pending" || 
                  timelineData?.report_status === "dismissed"  ? null : (
                  <>
                    <div className={styles.timelineTime}>
                      {" "}
                      {moment(timelineData?.report_time).format("LT")}{" "}
                    </div>
                    <div className={styles.timelineDate}>
                      {" "}
                      {moment(timelineData?.report_time).format(
                        "MMMM Do YYYY"
                      )}{" "}
                    </div>
                  </>
                )}
              </TimelineContent>
            </TimelineItem>
          </Timeline>
        </div>
      </div>
    </>
  );
};
export default MyTimeline;