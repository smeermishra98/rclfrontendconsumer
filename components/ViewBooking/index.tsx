import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import moment from "moment";
import Link from "next/link";
import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineDot from "@mui/lab/TimelineDot";
import TimelineOppositeContent from "@mui/lab/TimelineOppositeContent";
import PackageDetailsDrawer from "../packageDetailsDrawer/packageDetailsDrawer";
import { Booking } from "../../src/providers/types";
import getBookingStatus from "../../shared/utils/getBookingStatus";
import { getReportStatus } from "../../shared/utils/getReportStatus";
import styles from "./view.module.scss";
import GrayBorderBox from "../GrayBorderBox";
import TestPackage from "../EditBooking/TestPackage";
import MemberName from "../EditBooking/MemberName";
import GreenVerified from "../GreenVerified";
import Modal from "../Modal/Modal";
import { PrefixApi } from "../../src/slice/PrefixApi";
import RedCrossIcon from "../../assets/svg/RedCross.svg";
import BillIcon from "/assets/svg/bill.svg";
import DownloadReport from "../BookingsAndReports/DownloadReport";
import { useDeviceType } from "../../customHooks";
import CircularProgress from "@mui/material/CircularProgress";
import CallIcon from "@mui/icons-material/Call";
import { SwipeableDrawer } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { setSelectedAddress, getVIP_Status } from "../../src/slice/userSlice";
import EditIcon from "/assets/svg/edit_square.svg";
import {
  capitalizeString,
  getBookingItems,
  getDrawerAnchor,
  getDrawerBorderRadius,
  getDrawerHeight,
  getDrawerWidth,
} from "../../shared/utils";
import CancelBooking from "../EditBooking/CancelBooking";
import Slot from "../CartV5/AddressAndSlot/Slot";
import { useCart } from "../../src/providers/cart";
import { EXPRESS_SLOT } from "../../shared/variables";
import { flattenItems } from "../../helperFunctions/moenage";
import ViewEditBooking from "../ViewBooking/vieweditbooking";

let slotChangeModalToShow: number | undefined = undefined;
import PriceDetails from "./PriceDetails";

type Props = {
  bookingDetails: Booking;
  type?: string;
};

type BookingTitleProps = {
  title: string;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
  setModalMsg?: React.Dispatch<React.SetStateAction<string>>;
  setModalBtnTxt?: React.Dispatch<React.SetStateAction<string>>;
  setCollectionDate?: React.Dispatch<React.SetStateAction<string>>;
  setCollectionSlot?: React.Dispatch<React.SetStateAction<any>>;
  bookingDetails?: Booking;
  showCancelBookingEntry?: React.Dispatch<React.SetStateAction<boolean>>;
};

const EditBookingTitle = ({
  title,
  setOpenModal,
  // setModalMsg,
  // setModalBtnTxt,
  setCollectionDate,
  setCollectionSlot,
  showCancelBookingEntry,
  bookingDetails,
}: BookingTitleProps) => {

  // const router = useRouter();

  const btnOnClickHandler = () => {
    if (title === "time") {
      setCollectionDate(bookingDetails?.collection_date);
      setOpenModal(true);
      setCollectionSlot(bookingDetails?.collection_slot);
    }
    // else if (title === "address") {
    // setModalMsg("Contact our support team to get help on this matter.")
    // setModalBtnTxt("8988980606");
    // sessionStorage.setItem('booking-edit', JSON.stringify({ bookingId: bookingDetails?.pk, expiryTime: 108000 }));
    // if (setOpenModal) {
    //   setOpenModal(true);
    //   setModalMsg("Looks like you already have item(s) in your cart. Editing this booking will lead to loss of items from the cart.")
    // } else {
    //   router.push('/checkout?edit=' + bookingDetails?.pk);
    // }
    // }
    // @ts-ignore
    window.gtag("event", `edit_booking_${title}`, {
      page_title: "Edit Booking",
    });
  };

  return (
    <div className={styles.edit__title}>
      <h2>Sample Collection {capitalizeString(title)}</h2>
      {/* {(bookingDetails?.phlebo_assign_time === null && title === "time") ||title === "address" ? ( */}
      {(showCancelBookingEntry && bookingDetails?.booking_status !== "cancelled" && bookingDetails?.pickup_status !== "cancelled" && !bookingDetails?.phlebo_end_time && title === "time") ? (
        <div className={styles.edit__title__icon} onClick={btnOnClickHandler}>
          <EditIcon style={{ width: "100%", height: "100%" }} />
        </div>
      ) : null}
    </div>
  );
};

type ReportConsultationResponses =
  | "INVALID_BOOKING_ID"
  | "INVALID_BOOKING"
  | "NOT_ALLOWED"
  | "REPORT_NOT_CONSOLIDATED"
  | "NO_CONSULTATION"
  | "CLOSED"
  | "ATTEMPTED"
  | "WAITING";

interface DownloadInvoiceProps {
  onClick: () => void;
  downloadLoading: boolean;
}

export const DownloadInvoice: React.FC<DownloadInvoiceProps> = ({
  onClick,
  downloadLoading,
}) => {
  return (
    <div
      className={styles.booking__priceDetails__header__top}
      onClick={onClick}
    >
      {downloadLoading ? (
        <CircularProgress size="16px" />
      ) : (
        <div className={styles.booking__priceDetails__downloadInvoice}>
          <p>Download Invoice</p>
          <div className={styles.booking__priceDetails__downloadInvoice__icon}>
            <BillIcon style={{ width: "100%", height: "100%" }} />
          </div>
        </div>
      )}
    </div>
  );
};

const ViewBooking = ({ bookingDetails }: Props) => {
  const router = useRouter();
  const [showPDP, setShowPDP] = useState(false);
  const [pdpInfo, setPdpInfo] = useState({});
  const dispatch = useDispatch();
  const {
    setCollectionDate,
    setCollectionSlot,
    collectionDate,
    collectionSlot,
    isExpressSlot,
  } = useCart();
  

  const { updateBookingStatus } = useSelector((state: any) => state.BookingSlice);
  const VIP_Status = useSelector(getVIP_Status);
  const { userDetails } = useSelector((state: any) => state.loginPageSlice);
  const [modalMsg, setModalMsg] = useState<string>("");
  const [modalBtnTxt, setModalBtnTxt] = useState<string>("");
  const [openCallModal, setOpenCallModal] = useState<boolean>(false);
  const [openInfoModal, setOpenInfoModal] = useState<boolean>(false);
  const [openRescheduleDrawer, setOpenRescheduleDrawer] = useState<boolean>(false);
  const [loader, setLoader] = useState<boolean>(false);
  const [bookingUpdatedSuccessfully, setBookingUpdatedSuccessfully] = useState<boolean>(false);
  const [count,setCount] = useState(1)
  const [showCancelBooking, setShowCancelBooking] = useState<any>(false);
  const [showCancelBookingEntry, setShowCancelBookingEntry] = useState<any>(false);
  const sampleCollectionAddress = `${bookingDetails?.customer_address}, ${bookingDetails?.address_line2}, ${bookingDetails?.landmark}, ${bookingDetails?.customer_landmark}`;

  const sampleCollectionDate = moment(bookingDetails?.collection_date).format(
    "Do MMM yyyy"
  );
  const sampleCollectionTime = `${bookingDetails.collection_slot?.start_time1hr} - ${bookingDetails.collection_slot?.end_time1hr}`;

  const possibleWrongMethods = [
    null,
    "none",
    "pending",
    "dismissed",
    "sample not received",
  ];
  const bookingStatusCancelled = bookingDetails?.booking_status === "cancelled";
  const pickupStatusCancelled = bookingDetails?.pickup_status === "cancelled";

  // Report Consultation
  const [showDoctorConsultation, setShowDoctorConsultation] =
    useState<boolean>(false);
  const [docConsLoading, setDocConsLoading] = useState<boolean>(false);
  const [docConsRes, setDocConsRes] = useState<{ type: string; msg: string }>({
    type: "",
    msg: "",
  });
  const [reportConsultationStatus, setReportConsultationStatus] = useState<{
    status: ReportConsultationResponses;
    message: string;
  }>({
    status: "" as ReportConsultationResponses,
    message: "",
  });
  const [downloadLoading, setDownloadLoading] = useState<boolean>(false);

  const { bookingCompleted } = getBookingStatus(bookingDetails);

  useEffect(()=>{
    if( bookingDetails?.phlebo_assign_time !== null){
      setCount(2)
    }
    if(bookingDetails?.pickup_time !== null)
    {
      setCount(3)
    }
    if(!possibleWrongMethods.includes(
      bookingDetails?.report_status  
    ) || bookingDetails?.report_status === "partial"){
      setCount(4)
    }
    if(bookingDetails?.report_status === "consolidate")
    {
      setCount(5)
    }
  },[])

  // setting the customer zone and booking city id in redux
  useEffect(() => {
    dispatch(
      setSelectedAddress({
        city: {
          id: bookingDetails?.cityid,
          customer_zone: bookingDetails?.customer_zone,
        },
      })
    );
    // collectionDate && setCollectionDate(bookingDetails?.collection_date);
  }, [bookingDetails?.customer_zone]);

  useEffect(() => {
    if (updateBookingStatus?.success) {
      if (slotChangeModalToShow === 1) {
        setOpenInfoModal(true);
      } else if (slotChangeModalToShow === -1) {
        setOpenCallModal(true)
      } else if (slotChangeModalToShow === 0) {
        setOpenInfoModal(true)
      }
    }
  }, [updateBookingStatus]);

  // Handle Cancel booking on the basis of slot time
  useEffect(() => {
    if(bookingDetails){
      slotTimeCurrentTimeDifference(bookingDetails) ? setShowCancelBookingEntry(true) : setShowCancelBookingEntry(false);
    }
  }, [bookingDetails]);

  const slotTimeCurrentTimeDifference = (bookingDetails: Booking) => {
    let dateNow = new Date();
    let dateThen = new Date(bookingDetails?.collection_date+" "+bookingDetails?.collection_slot?.start_time12hr);
    let timeDifferenceInMins = (dateThen.getTime() - dateNow.getTime()) / (1000 * 60);
    if(timeDifferenceInMins>30){
      return true;
    }else{
      return false;
    }
  };

  const fetchBooking = async (bookingId: number, token: string) => {
    try {
      const { data } = await axios.get(
        `${PrefixApi}booking/customer_booking/?booking_id=${bookingId}`,
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );

      setLoader(false);

      const bookingDetails: Booking = data?.results[0];

      if (bookingDetails?.amount?.receivable_amount < 0) {
        setOpenCallModal(true);
        slotChangeModalToShow = -1;
        setModalMsg("Contact our support team regarding refund")
        setModalBtnTxt("8988980606");
      } else {
        setOpenInfoModal(true);
        slotChangeModalToShow = 1;
        setModalMsg('Booking updated successfully.');
        setModalBtnTxt('Ok, Got it!')
      }
      setBookingUpdatedSuccessfully(true);
    } catch (err: any) {
      throw Error(err);
    }
  };

  const updateBookingHandler = async (booking: { id: number, token: string, body: { collection_date: string, collection_slot: number } }) => {
    try {
      setLoader(true);
      const { data } = await axios.put(`${PrefixApi}booking/customer_booking/${booking.id}/?_v=2`, booking.body, {
        headers: {
          Authorization: `Token ${booking.token}`
        }
      });
      if (data?.success === true) {
        setTimeout(() => {
          fetchBooking(booking.id, booking.token);
        }, 1000)
      }
      console.log("data", data);
    } catch (err: any) {
      console.log(err);
    }
  }


  const rescheduleBookingHandler = (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.preventDefault();
    let bookingCollectionCharges: number = bookingDetails?.amount?.phlebo_cost ?? 0;
    let bookingPrice: number = bookingDetails?.amount?.total_amount;
    let rescheduleCollectionCharges: number = 0
    if (isExpressSlot(collectionSlot)) {
      rescheduleCollectionCharges = EXPRESS_SLOT.charges;
    } else if (VIP_Status || bookingDetails?.amount?.subscription_amount) {
      rescheduleCollectionCharges = 0
    } else if (bookingPrice < collectionSlot?.minimum_amount_phlebo_cost) {
      rescheduleCollectionCharges = collectionSlot?.phlebo_cost
    }

    if (rescheduleCollectionCharges > bookingCollectionCharges) {
      // setOpenInfoModal(true);
      slotChangeModalToShow = 1;
      setModalMsg("You can pay the additional amount on sample collection or via sms")
      setModalBtnTxt("Ok, Got it!");
    } else if (rescheduleCollectionCharges < bookingCollectionCharges) {
      // setOpenCallModal(true);
      if (bookingDetails?.amount?.receivable_amount < 0) {
        slotChangeModalToShow = -1;
        setModalMsg("Contact our support team regarding refund")
        setModalBtnTxt("8988980606");
      } else {
        slotChangeModalToShow = 1;
        setModalMsg('Booking updated successfully.');
        setModalBtnTxt('Ok, Got it!')
      }
    } else {
      slotChangeModalToShow = 0;
      setModalMsg("Slot is Resheduled")
      setModalBtnTxt("Ok");
    }

    updateBookingHandler({
      id: bookingDetails?.pk,
      token: userDetails?.user?.token,
      body: {
        collection_date: collectionDate,
        collection_slot: collectionSlot?.id,
      }
    })

    // @ts-ignore
    window.gtag("event", "edit_booking_time_popup", {
      page_title: "Edit Booking",
    });
  };

  const cancelBookingHandler = (bookingDetails: Booking) => {
    setShowCancelBooking(true);
    // @ts-ignore
    window.gtag("event", "cancel_booking", {
      page_title: "Edit Booking",
    });

    // @ts-ignore
    // window.gtag("event", "refund", {
    //   currency: "USD",
    //   transaction_id: bookingDetails?.pk + "",
    //   value: bookingDetails?.amount?.paid_amount,
    //   items: getBookingItems(bookingDetails)
    // });

    // @ts-ignore
    if (window.Moengage) {
      // @ts-ignore
      Moengage.track_event("refund", {
        currency: "INR",
        transaction_id: bookingDetails?.pk,
        value: bookingDetails?.amount?.paid_amount,
        affiliation: "Redcliffe labs",
        items: flattenItems(getBookingItems(bookingDetails)),
      });
    }
  }

  const onCloseModal = () => {
    setOpenInfoModal(false);
    setOpenCallModal(false);
    setTimeout(() => {
      setModalMsg("");
      setModalBtnTxt("");
    }, 500)
    if (bookingUpdatedSuccessfully) {
      window.location.reload();
    }
  }

  // get report consultation status for a booking
  const getReportConsultationStatus = async () => {
    try {
      const { data } = await axios.get(
        `${PrefixApi}booking/doctor-cunsultation-status/${bookingDetails?.pk}/`,
        {
          headers: {
            Authorization: `Token ${userDetails?.user?.token}`,
          },
        }
      );

      setReportConsultationStatus({
        status: data?.status as ReportConsultationResponses,
        message: data?.message,
      });
    } catch (err: any) {
      console.error(err);
    }
  };

  // shceduling report/doctor consultation
  const scheduleDoctorConsultation = async () => {
    try {
      setDocConsLoading(true);

      // @ts-ignore
      window.gtag("event", "schedule_call", {
        page_title: "Bookings and Reports",
      });

      const { data } = await axios.get(
        `${PrefixApi}booking/open-doctor_cunsultation/${bookingDetails?.pk}/`,
        {
          headers: {
            Authorization: `Token ${userDetails?.user?.token}`,
          },
        }
      );

      setDocConsLoading(false);

      if (data?.status === false) {
        setDocConsRes({
          type: "error",
          msg: data?.errors,
        });
        setShowDoctorConsultation(true);
      } else if (data?.status === true) {
        setDocConsRes({
          type: "success",
          msg: "",
        });
        setShowDoctorConsultation(true);
        getReportConsultationStatus();
      }
    } catch (err) {
      setDocConsLoading(false);
      const { response } = err;

      if (response?.data?.status === false) {
        setDocConsRes({
          type: "error",
          msg: response?.data?.errors,
        });
        setShowDoctorConsultation(true);
      }
    } finally {
      setDocConsLoading(false);
    }
  };

  useEffect(() => {
    // fetching report consultation for the current booking
    getReportConsultationStatus();
  }, []);

  const iOS = () => {
    return [
      "iPad Simulator",
      "iPhone Simulator",
      "iPod Simulator",
      "iPad",
      "iPhone",
      "iPod",
      "MacIntel",
    ].includes(navigator.platform);
    // iPad on iOS 13 detection
    // (navigator.userAgent.includes("Mac") && "ontouchend" in document)
  };

  const downInvoicePromise = async (bokId: any) => {
    try {
      setDownloadLoading(true);

      const { data } = await axios.get(
        `${PrefixApi}booking/invoice_for_web/${bokId}/`
      );

      setDownloadLoading(false);

      // @ts-ignore
      window.gtag("event", "booking_download_invoice", {
        page_title: "Booking & Reports",
      });

      if (data?.file_url) {
        if (iOS()) {
          window.location.assign(data?.file_url);
        } else {
          window.open(data.file_url, "_blank");
        }
      }
    } catch (err: any) {
      setDownloadLoading(false);
      console.error(err);
    } finally {
      setDownloadLoading(false);
    }
  };

  //Additional Member Sorting
  const additionalMembers = bookingDetails?.booking_status !== "cancelled" || bookingDetails?.pickup_status !== "cancelled" ?
    bookingDetails?.additional_members?.filter(
      (member: any) => { return member?.booking_status !== "cancelled" || member?.pickup_status !== "cancelled"; })
    : bookingDetails?.additional_members;
  const sortedBookingIds = additionalMembers?.map((member) => member?.id)?.sort((a: number, b: number) => a - b);
  const additionalMemberSorting = (members, sortedBookingIds) => {
    let finalMembers = [];
    sortedBookingIds?.map((bookingid) => {
      let tempMember = members?.find((member) => { return member?.id === bookingid });
      tempMember && finalMembers.push(tempMember);
    });

    return finalMembers;
  };
  const sortedAdditionalMembers = additionalMemberSorting(additionalMembers, sortedBookingIds);


  return (
    <>
      <div>
        <div className={styles.booking__timeline}>
          <div className={styles["booking__timeline--head"]}>
            <h3>
              {moment(bookingDetails?.collection_date)
                .format("dddd")
                .slice(0, 3)}
              , {sampleCollectionDate}
            </h3>
            <p>Booking ID: {bookingDetails?.pk}</p>
          </div>

          <div className={styles["booking__timeline--container"]}>
            <Timeline
              position="left"
              style={{
                width: "100%",
                padding: "0px",
              }}
            >
              <TimelineItem className={styles["booking__timeline--item"]}>
                <TimelineOppositeContent
                  classes={{ root: styles.booking__timeline__head }}
                >
                  <div className={styles["booking__timeline--title"]}>
                    <p>
                      {bookingStatusCancelled &&
                      bookingDetails?.phlebo_assign_time === null &&
                      bookingDetails?.pickup_time === null
                        ? `Booking Created \n (Cancelled)`
                        : "Booking Created"}
                    </p>
                  </div>
                </TimelineOppositeContent>
                <TimelineSeparator>
                  <TimelineConnector style={{ opacity: "0" }} />
                  <TimelineDot
                  className= {count === 1 && (!pickupStatusCancelled || !bookingStatusCancelled) ? styles["booking__timeline--blink"] : ""}
                    style={{
                      backgroundColor:
                        bookingStatusCancelled &&
                        bookingDetails?.phlebo_assign_time === null &&
                        bookingDetails?.pickup_time === null
                          ? "#E00646"
                          : "#31CCB0",
                    }}
                  />
                
                  <TimelineConnector />
                </TimelineSeparator>

                <TimelineContent
                  classes={{ root: styles.booking__timeline__content }}
                >
                  <div className={styles["booking__timeline--dateTime"]}>
                    <p>
                      {bookingDetails
                        ? moment(bookingDetails.created_at).format(
                            "MMMM Do YYYY"
                          )
                        : null}
                    </p>
                    {/* May 24, 2022 */}
                    <p>
                      {bookingDetails
                        ? moment(bookingDetails.created_at).format("LT")
                        : null}
                    </p>
                  </div>
                </TimelineContent>
              </TimelineItem>

              {/* Phlebo Assigned */}
              <TimelineItem className={styles["booking__timeline--item"]}>
                <TimelineOppositeContent
                  classes={{ root: styles.booking__timeline__head }}
                >
                  <div className={styles["booking__timeline--title"]}>
                    <p>
                      {bookingDetails?.phlebo_assign_time === null ? (
                        "Phlebotomist Assigned"
                      ) : !pickupStatusCancelled && !bookingStatusCancelled ? (
                        <>
                          Phlebotomist Assigned
                          {bookingDetails?.phlebo_assign_time !== null &&
                            bookingDetails?.phlebo &&
                            bookingDetails?.pickup_time === null && (
                              <>
                                <span
                                  className={
                                    styles["booking__timeline--title--phlebo"]
                                  }
                                >
                                  {bookingDetails?.phlebo?.fullname ??
                                    bookingDetails?.phlebo?.name}
                                </span>
                                <Link href={`tel:+9189889 80606`}>
                                  +91 89889 80606
                                </Link>
                              </>
                            )}
                        </>
                      ) : (
                        `Phlebotomist Assigned \n (Cancelled)`
                      )}
                    </p>
                  </div>
                </TimelineOppositeContent>
                <TimelineSeparator>
                  <TimelineConnector />
                  <TimelineDot
                  className= {count === 2  && (!pickupStatusCancelled || !bookingStatusCancelled) ? styles["booking__timeline--blink"] : ""}
                    style={{
                      backgroundColor:
                        bookingDetails?.phlebo_assign_time === null
                          ? ""
                          : pickupStatusCancelled || bookingStatusCancelled
                          ? "#E00646"
                          : "#31CCB0",
                    }}
                  />
                  <TimelineConnector />
                </TimelineSeparator>

                <TimelineContent
                  classes={{ root: styles.booking__timeline__content }}
                >
                  <div>
                    {bookingDetails &&
                    bookingDetails?.phlebo_assign_time === null ? null : (
                      <>
                        <div className={styles["booking__timeline--dateTime"]}>
                          <p>
                            {bookingDetails
                              ? moment(
                                  bookingDetails?.phlebo_assign_time
                                ).format("MMMM Do YYYY")
                              : null}
                          </p>
                          <p>
                            {bookingDetails
                              ? moment(
                                  bookingDetails?.phlebo_assign_time
                                ).format("hh:mm A")
                              : null}{" "}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </TimelineContent>
              </TimelineItem>

              {/* Sample Reached lab */}
              <TimelineItem className={styles["booking__timeline--item"]}>
                <TimelineOppositeContent
                  classes={{ root: styles.booking__timeline__head }}
                >
                  <div className={styles["booking__timeline--title"]}>
                    <p>
                      {bookingDetails?.pickup_time !== null &&
                      (bookingStatusCancelled || pickupStatusCancelled)
                        ? `Sample Collected \n (Cancelled)`
                        : "Sample Collected"}
                    </p>
                  </div>
                </TimelineOppositeContent>
                <TimelineSeparator>
                  <TimelineConnector />
                  <TimelineDot
                  className= {count === 3  && (!pickupStatusCancelled || !bookingStatusCancelled) ? styles["booking__timeline--blink"] : ""}
                    style={{
                      backgroundColor:
                        bookingDetails?.pickup_time === null
                          ? ""
                          : bookingStatusCancelled || pickupStatusCancelled
                          ? "#E00646"
                          : "#31CCB0",
                    }}
                  />
                  <TimelineConnector />
                </TimelineSeparator>

                <TimelineContent
                  classes={{ root: styles.booking__timeline__content }}
                >
                  <div>
                    {bookingDetails &&
                    bookingDetails?.pickup_time === null ? null : (
                      <>
                        <div className={styles["booking__timeline--dateTime"]}>
                          <p>
                            {bookingDetails?.pickup_date
                              ? moment(bookingDetails?.pickup_date).format(
                                  "MMMM Do YYYY"
                                )
                              : null}
                          </p>
                          <p>
                            {bookingDetails?.pickup_time
                              ? moment(
                                  bookingDetails?.pickup_time,
                                  "HH:mm:ss"
                                ).format("hh:mm A")
                              : null}{" "}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </TimelineContent>
              </TimelineItem>

              {/* Reports are ready */}
              <TimelineItem className={styles["booking__timeline--item"]}>
                <TimelineOppositeContent
                  classes={{ root: styles.booking__timeline__head }}
                >
                  <div className={styles["booking__timeline--title"]}>
                    <p>
                      {possibleWrongMethods.includes(
                        bookingDetails?.report_status
                      )
                        ? "Reports are ready"
                        : bookingStatusCancelled || pickupStatusCancelled
                        ? `Reports are ready \n (Cancelled)`
                        : "Reports are ready"}
                      <span
                        className={styles["booking__timeline--title--docCons"]}
                        onClick={() =>
                          router.push("/dashboard/orders?tab=reports")
                        }
                      >
                        {bookingDetails?.report_status === "partial" ||
                        bookingDetails?.report_status === "ready" ||
                        bookingDetails?.report_status === "consolidate"
                          ? "Download Reports"
                          : ""}
                      </span>
                    </p>
                  </div>
                </TimelineOppositeContent>
                <TimelineSeparator>
                  <TimelineConnector />
                  <TimelineDot
                  className= {count === 4  && (!pickupStatusCancelled || !bookingStatusCancelled) ? styles["booking__timeline--blink"] : ""}
                    style={{
                      backgroundColor: possibleWrongMethods.includes(
                        bookingDetails?.report_status
                      )
                        ? ""
                        : bookingStatusCancelled || pickupStatusCancelled
                        ? "#E00646"
                        : "#31CCB0",
                    }}
                  />
                  <TimelineConnector />
                </TimelineSeparator>

                <TimelineContent
                  classes={{ root: styles.booking__timeline__content }}
                >
                  <div>
                    {bookingDetails &&
                    possibleWrongMethods.includes(
                      bookingDetails?.report_status
                    ) ? null : (
                      <>
                        <div className={styles["booking__timeline--dateTime"]}>
                          <p>
                            {moment(bookingDetails?.report_time).format(
                              "MMMM Do YYYY"
                            )}
                          </p>
                          <p>
                            {moment(bookingDetails?.report_time).format("LT")}{" "}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </TimelineContent>
              </TimelineItem>

              {/* Report Consultation */}
              <TimelineItem className={styles["booking__timeline--item"]}>
                <TimelineOppositeContent
                  classes={{ root: styles.booking__timeline__head }}
                >
                  <div className={styles["booking__timeline--title"]}>
                    <p>
                      Report consultation{" "}
                      {!possibleWrongMethods.includes(
                        bookingDetails?.report_status
                      ) &&
                        bookingDetails?.report_status === "consolidate" && (
                          <>
                            {!docConsLoading ? (
                              <>
                                {reportConsultationStatus?.status ===
                                "NO_CONSULTATION" ? (
                                  <span
                                    className={
                                      styles[
                                        "booking__timeline--title--docCons"
                                      ]
                                    }
                                    onClick={scheduleDoctorConsultation}
                                  >
                                    Schedule a call
                                  </span>
                                ) : (
                                  <span
                                    style={{
                                      textDecoration: "none",
                                      cursor: "auto",
                                    }}
                                    className={
                                      styles[
                                        "booking__timeline--title--docCons"
                                      ]
                                    }
                                  >
                                    {reportConsultationStatus?.status ===
                                      "ATTEMPTED" ||
                                    reportConsultationStatus?.status ===
                                      "WAITING"
                                      ? "Call Scheduled"
                                      : reportConsultationStatus?.status ===
                                        "CLOSED"
                                      ? "Completed"
                                      : reportConsultationStatus?.message}
                                  </span>
                                )}
                              </>
                            ) : (
                              <div style={{ marginTop: "8px" }}>
                                <CircularProgress size={"20px"} />
                              </div>
                            )}
                          </>
                        )}
                    </p>
                  </div>
                </TimelineOppositeContent>
                <TimelineSeparator>
                  <TimelineConnector />
                  <TimelineDot
                  className= {count === 5 && !["ATTEMPTED","CLOSED","WAITING"].includes(reportConsultationStatus?.status) ? styles["booking__timeline--blink"] : ""}
                    style={{
                      backgroundColor:
                        possibleWrongMethods.includes(
                          bookingDetails?.report_status
                        ) || bookingDetails?.report_status !== "consolidate"
                          ? ""
                          : "#31CCB0",
                    }}
                  />
                  <TimelineConnector style={{ opacity: "0" }} />
                </TimelineSeparator>

                <TimelineContent
                  classes={{ root: styles.booking__timeline__content }}
                >
                  <div>
                    {(bookingDetails &&
                      possibleWrongMethods.includes(
                        bookingDetails?.report_status
                      )) ||
                    bookingDetails?.report_status !== "consolidate" ? null : (
                      <>
                        <div className={styles["booking__timeline--dateTime"]}>
                          <p>
                            {moment(bookingDetails?.report_time).format(
                              "MMMM Do YYYY"
                            )}
                          </p>
                          <p>
                            {moment(bookingDetails?.report_time).format("LT")}{" "}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </TimelineContent>
              </TimelineItem>
            </Timeline>
          </div>
        </div>
        <div className={styles.booking__summary}>
          <div className={styles.editbooking}>
          <h2>Booking Summary</h2>
          {bookingDetails?.booking_type!=="b2b" && !bookingDetails?.center && !bookingDetails?.phlebo_start_time && showCancelBookingEntry && bookingDetails?.booking_status !== "cancelled" && bookingDetails?.pickup_status !== "cancelled" && !bookingDetails?.phlebo_end_time && <ViewEditBooking bookingDetails={bookingDetails} />}
          </div>
          <GrayBorderBox className={styles.booking__summaryBox}>
            {/* main member */}
            <div className={styles["booking__summaryBox--member"]}>
              <MemberName
                bookingDetails={bookingDetails}
                showEditIcon={false}
                className={styles["booking__summaryBox--member--name"]}
              />
              <div className={styles["booking__summaryBox--packages"]}>
                {bookingDetails?.packages.map((packageItem, index) => {
                  return (
                    <TestPackage
                      className={styles["booking__summaryBox--package"]}
                      packageItem={packageItem}
                      key={index}
                      onClick={() => {
                        setShowPDP(true);
                        setPdpInfo(packageItem);
                      }}
                    />
                  );
                })}
              </div>
              {/* showing download report, if the reports are partially ready or ready */}
              <DownloadReport
                reportStatus={getReportStatus(bookingDetails)}
                data={bookingDetails}
                style={{
                  marginTop: useDeviceType() === "desktop" ? "20px" : "10px",
                }}
              />
            </div>

            {/* additional members  */}
            {sortedAdditionalMembers?.length > 0 &&
              sortedAdditionalMembers?.map(
                (member: any, index: number) => {
                  return (
                    <>
                      {(member?.booking_status !== "cancelled" &&
                        member?.pickup_status !== "cancelled") ||
                      bookingDetails?.booking_status === "cancelled" ||
                      bookingDetails?.pickup_status === "cancelled" ? (
                        <div
                          className={styles["booking__summaryBox--member"]}
                          key={index}
                        >
                          <MemberName
                            bookingDetails={member}
                            showEditIcon={false}
                            className={
                              styles["booking__summaryBox--member--name"]
                            }
                          />
                          <div
                            className={styles["booking__summaryBox--packages"]}
                          >
                            {member?.packages.map(
                              (packageItem: any, index: number) => {
                                return (
                                  <TestPackage
                                    className={
                                      styles["booking__summaryBox--package"]
                                    }
                                    packageItem={packageItem}
                                    key={index}
                                    onClick={() => {
                                      setShowPDP(true);
                                      setPdpInfo(packageItem);
                                    }}
                                  />
                                );
                              }
                            )}
                            <DownloadReport
                              reportStatus={getReportStatus(member)}
                              data={member}
                              style={{ marginTop: "0" }}
                            />
                          </div>
                        </div>
                      ) : null}
                    </>
                  );
                }
              )}

            {/* Sample collection address */}
            <div className={styles["booking__summaryBox--address"]}>
              <h3>Sample Collection Address</h3>
              <p>{sampleCollectionAddress}</p>
            </div>

            {/* sample collection time
            <div className={styles["booking__summaryBox--time"]}>
              <h3>Sample Collection Time</h3>
              <p>
                {sampleCollectionDate} | {sampleCollectionTime}
              </p>
            </div> */}
            <div className={styles.edit__container}>
              <EditBookingTitle
                title="time"
                setOpenModal={setOpenRescheduleDrawer}
                setCollectionDate={setCollectionDate}
                setCollectionSlot={setCollectionSlot}
                bookingDetails={bookingDetails}
                showCancelBookingEntry={showCancelBookingEntry}
              />
              <p>
                {sampleCollectionDate} | {sampleCollectionTime}
              </p>
            </div>
          </GrayBorderBox>
        </div>
        {!bookingStatusCancelled && !pickupStatusCancelled && (
          <PriceDetails bookingDetails={bookingDetails} bookingCompleted={bookingCompleted} downloadLoading={downloadLoading} downInvoicePromise = {downInvoicePromise} showDownloadInvoiceBtn = {true} />
        )}
      </div>
       {/* cancel booking */}
       {showCancelBookingEntry && bookingDetails?.booking_status !== "cancelled" && bookingDetails?.pickup_status !== "cancelled" && !bookingDetails?.phlebo_end_time && (
          <div className={styles.edit__cancelBooking}>
            <button
              type="button"
              onClick={() => cancelBookingHandler(bookingDetails)}
            >
              Cancel Booking
            </button>
          </div>
        )}

              {/* Info Modal */}
      <Modal
        open={openInfoModal}
        setOpen={setOpenInfoModal}
        onClose={onCloseModal}
      >
        <div
          className={styles.edit__booking__close}
          onClick={() => onCloseModal()}
        >
          <CloseIcon style={{ fill: "#fff" }} />
        </div>
        <div className={styles.edit__booking}>
          <p>{modalMsg}</p>
          <button
            type="button"
            onClick={() => onCloseModal()}
          >
            {modalBtnTxt}
          </button>
        </div>
      </Modal>

      {/* Call modal */}
      <Modal
        open={openCallModal}
        setOpen={setOpenCallModal}
        onClose={onCloseModal}
      >
        <div className={styles.edit__booking}>
          <div
            className={styles.edit__booking__close}
            onClick={() => {
              onCloseModal();
              // @ts-ignore
              window.gtag("event", "edit_booking_address_popup", {
                page_title: "Edit Booking",
              });
            }}
          >
            <CloseIcon style={{ fill: "#fff" }} />
          </div>
          <p>{modalMsg}</p>
          <button
            type="button"
            onClick={() => {
              // onCloseModal();
              // @ts-ignore
              window.gtag("event", "edit_booking_address_popup", {
                page_title: "Edit Booking",
              });
            }}
          >
            <a href={"tel:" + modalBtnTxt}>
              {/* @ts-ignore */}
              <CallIcon fontSize={"19"} />
              <span>Call {modalBtnTxt}</span>
            </a>
          </button>
        </div>
      </Modal>

      {/* booking reschedule drawer */}
      <SwipeableDrawer
        anchor={getDrawerAnchor()}
        onClose={() => setOpenRescheduleDrawer(false)}
        onOpen={() => setOpenRescheduleDrawer(true)}
        open={openRescheduleDrawer}
        sx={{
          "& .MuiDrawer-paper": {
            minWidth: getDrawerWidth(),
            borderRadius: getDrawerBorderRadius('15px 15px 0 0', '0'),
            height: getDrawerHeight('80vh', '100vh'),
            overflow: 'hidden',
          },
        }}
        ModalProps={{ keepMounted: false, disablePortal: false }}
      >
        <div className={styles.edit__reschedule}>
          <div className={styles.edit__reschedule__top}>
            <h2>Reschedule Booking</h2>
            <CloseIcon
              className={styles.edit__reschedule__close}
              onClick={() => setOpenRescheduleDrawer(false)}
            />
          </div>

          {/* same component as cart, yet to be added */}

          <Slot
            bookingData={{
              collectionDate: bookingDetails?.collection_date,
              collectionSlot: bookingDetails?.collection_slot,
              editAsVIP: (VIP_Status || bookingDetails?.amount?.subscription_amount)
            }}
            message={null}
          />
          <div className={styles.edit__reschedule__btn}>
            <button
              style={
                collectionSlot === null
                  ? { cursor: "not-allowed", background: "#b7b6b6" }
                  : {}
              }
              type="submit"
              onClick={rescheduleBookingHandler}
              disabled={!collectionSlot}
            >
              {loader ? (
                <CircularProgress size={"15px"} thickness={6} style={{ color: 'white' }} />
              ) : (
                "Confirm"
              )}
            </button>
          </div>
        </div>
      </SwipeableDrawer>

      {/* Cancel Booking Drawer */}
      {showCancelBooking &&
        <CancelBooking
          showCancelBooking={showCancelBooking}
          setShowCancelBooking={setShowCancelBooking}
          bookingDetails={bookingDetails}
          setOpenRescheduleDrawer={setOpenRescheduleDrawer}
          setCollectionDate={setCollectionDate}
          setCollectionSlot={setCollectionSlot}
        />
      }

      {/* @ts-ignore */}
      <PackageDetailsDrawer
        setShowPackageDetailsDrawer={setShowPDP}
        packageDetails={pdpInfo}
        showPackageDetailsDrawer={showPDP}
      />

     
      {/* Doctor consultation */}
      <Modal
        open={showDoctorConsultation}
        setOpen={setShowDoctorConsultation}
        onClose={() => {
          if (docConsRes?.type !== "error") {
            // @ts-ignore
            window.gtag("event", "schedule_call_success", {
              page_title: "Bookings and Reports",
            });
          } else {
            // @ts-ignore
            window.gtag("event", "schedule_call_failed", {
              page_title: "Bookings and Reports",
            });
          }

          setShowDoctorConsultation(false);
        }}
      >
        {docConsRes?.type !== "error" ? (
          <GreenVerified
            title="Consultation Scheduled"
            subText="We are pleased to confirm your
report consultation"
            css={{ padding: "20px" }}
          />
        ) : (
          <div className={styles.docCons__error}>
            <div
              className={styles.docCons__icon}
              onClick={() => setShowDoctorConsultation(false)}
            >
              <RedCrossIcon style={{ height: "100%", width: "100%" }} />
            </div>
            <div className={styles.docCons__msg}>
              <h3>There was an issue</h3>
              <p>{docConsRes?.msg}</p>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
};

export default ViewBooking;
