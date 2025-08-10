import React, { useEffect, useState } from "react";
import * as styles from "./Myorder.module.css";
import { FaRegTimesCircle } from "react-icons/fa";
import { HiDownload } from "react-icons/hi";
import { Paper, Modal } from "@mui/material";
import Slot from "./Slot";
import useRazorpay from "react-razorpay";
import Snackbar from "@mui/material/Snackbar";
import { paymentUpdate } from "../../src/slice/LoginPageSlice";
import MuiAlert from "@mui/material/Alert";
import { unwrapResult } from "@reduxjs/toolkit";
import Link from "next/link";
import { updateBooking, getReportDownload } from "../../src/slice/BookingSlice";
import moment from "moment";
import { useSelector, useDispatch } from "react-redux";
import Axios from "axios";
import { PrefixApi, razorKeyNumber } from "../../src/slice/PrefixApi";
import { getCity } from "../../src/slice/citySlice";
import LoaderIcon from "../../assets/svg/rolling-1s-25px.svg";
import { useRouter } from "next/router";
import { flattenItems } from "../../shared/utils/moenage";
import Image from 'next/legacy/image';
import { ripple } from "../../shared/utils";

function ViewDetails({
  close,
  currentDiv,
  customerDetails,
  setUpcomingData,
  getData,
}) {
  const router = useRouter();
  const dispatch = useDispatch();
  const updateBookingStatus = useSelector((state) => state?.BookingSlice?.updateBookingStatus);

  const citySelected = useSelector(getCity);
  const [showInput, setShowInput] = useState(false);
  const [open, setOpen] = useState(false);
  const [openCancel, setOpenCancel] = useState(false);
  const [CancelBoookingopen, setOpenBooking] = useState(false);
  const Razorpay = useRazorpay();
  const [razorPayLoading, setRazorpayLoading] = useState(false);
  const [paylaterLoading, setPaylaterLoading] = useState(false);
  const [OpenSnackBar, setOpenSnackBar] = useState(false);
  const [userDetails, setUserDetails] = useState();
  const [remarksValue, setRemarksValue] = useState("");
  const [cancelId, setCancelId] = useState("");
  const [action, setAction] = useState("");
  const [isLoading, setIsLoading] = useState("");
  const [successModalMessage, setSuccessModalMessage] = useState("");

  const handleOpen = (data) => {
    setUserDetails(data);
    setOpen(true);
  };

  useEffect(() => {
    if (
      updateBookingStatus && 
      updateBookingStatus?.success == true &&
      action !== ""
    ) {
      setOpenBooking(true);
      setSuccessModalMessage(action === "cancelled" ? "Your booking has been cancelled" : "Your booking has been resheduled")
    }
  }, [updateBookingStatus]);

  const showInputFun = () => {
    setShowInput(!showInput);
  };
  const handleClose = () => setOpen(false);
  const ClosecancelBooking = () => {
    setOpenBooking(false);
    setSuccessModalMessage("");
    setAction("");
  };
  const closeCancel = () => setOpenCancel(false);

  const handleRazorPayClick = (booking) => {
    if (booking?.orderid) {
      setRazorpayLoading(true);
      var options = {
        // key: razorKey,
        key: razorKeyNumber,
        order_id: booking.orderid,
        image:
          "https://staticcdn.redcliffelabs.com/media/gallary-file/None/965cb1f6-bbce-435f-bd1f-b665e0116e91.webp",
        currency: "INR",
        amount: booking.amount.receivable_amount * 100,
        currency: "INR",
        name: "Redcliffe Labs",
        description: `Credit Towards ${booking?.customer_name}`,
        prefill: {
          name: booking?.customer_name,
          email: booking?.customer_email,
          contact: booking?.customer_phonenumber,
        },
        notes: {
          bookingid: booking?.pk,
          link_type: "web",
        },
        theme: {
          color: "#0a406b",
        },
        handler: function (res) {
          const userDetails = JSON.parse(localStorage.getItem("user"));
          const token = userDetails && userDetails?.token;
          const data = {
            token: token,
            body: {
              paymentid: res?.razorpay_payment_id,
              bookingid: booking?.pk,
            },
          };
          dispatch(paymentUpdate(data));
          setRazorpayLoading(false);
          setUpcomingData(undefined);
        },
        modal: {
          ondismiss: function () {
            setRazorpayLoading(false);
          },
        },
      };

      var rzp1 = new Razorpay(options);
      rzp1.open();
    }
  };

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

  const [cancelBookingDetails, setCancelBookingDetails] = useState({});
  const handleCancelBooking = (pk, customerDetails) => {
    setCancelId(pk);
    setCancelBookingDetails(customerDetails);
    setOpenCancel(true);
  };
  const handelChangeSelect = (e) => {
    setRemarksValue(e.target.value);
  };
  const handleSubmitDisp = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    const data = {
      body: {
        booking_status: "cancelled",
        verification_remark: remarksValue,
        all: true,
      },
      token: user?.token,
      id: cancelId,
    };
    if (remarksValue === "") {
      alert("Please Select Remarks");
    } else {
      gtag("event", "cancel_test_confirmation", {});

      let res = await dispatch(updateBooking(data));
      let result = unwrapResult(res);
      if (result?.success) {
        getData("completed");
        getData("cancelled");
        handleClose();
        closeCancel();
      }
      //-------- ga4 ecommerce ---------
      let cartItems = [];
      if (cancelBookingDetails) {
        cancelBookingDetails?.packages?.forEach((item, i) => {
          cartItems.push({
            item_id: item.id,
            item_name: item.name,
            affiliation: "Redcliffe labs",
            index: i,
            item_brand: "Redcliffe labs",
            currency: "INR",
            price: item?.offer_price,
            item_category: item?.package_or_test,
          });
        });
      }

      gtag("event", "refund", {
        currency: "INR",
        transaction_id: cancelId,
        value: customerDetails?.amount?.total_paid_amount,
        affiliation: "Redcliffe labs",
        items: cartItems,
      });
      if (window.Moengage) {
        Moengage.track_event("refund", {
          currency: "INR",
          transaction_id: cancelId,
          value: customerDetails?.amount?.total_paid_amount,
          affiliation: "Redcliffe labs",
          items: flattenItems(cartItems),
        });
      }
      //-------- end ga4 ecommerce ---------
    }
  };

  const handleDownloadButton = async (data, id) => {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    const newdata = {
      ...data,
      token,
    };
    setIsLoading(id);

    const ReportData = await dispatch(getReportDownload(newdata));
    const Report = unwrapResult(ReportData);
    if (
      Report?.allReportDetails ||
      Report?.allReportDetails?.reportDetails ||
      Report?.allReportDetails?.reportUrl
    ) {
      // var b64 = Report?.allReportDetails?.reportDetails;
      // var link = document.createElement("a");
      // link.download = `${
      //   Report?.allReportDetails?.Patient_Name
      // },${new Date().toDateString()}.pdf`;
      // link.href = "data:application/octet-stream;base64," + b64;
      // link.click();
      // setIsLoading("");
      if (iOS()) {
        window.location.assign(Report.allReportDetails?.reportUrl);
      } else {
        window.open(Report.allReportDetails?.reportUrl, "_blank");
      }
    } else {
      setOpenSnackBar(true);
      setIsLoading("");
    }
    setIsLoading("");
  };

  const downInvoicePromise = (bokId) => {
    Axios.get(`${PrefixApi}booking/invoice_for_web/${bokId}/`)
      .then((response) => {
        if (response?.data.data) {
          let byteCharacters = window.atob(response?.data.data);
          let byteNumbers = new Array(byteCharacters.length);
          for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
          }
          let byteArray = new Uint8Array(byteNumbers);
          let file = new Blob([byteArray], {
            type: "application/pdf;base64",
          });
          let fileURL = URL.createObjectURL(file);
          if (iOS()) {
            window.location.assign(fileURL);
          } else {
            window.open(fileURL);
          }
        }
      })
      .catch((error) => { });
  };

  const closeAllmodel = () => {
    ClosecancelBooking();
    closeCancel();
    close();
  };

  const handleCloseSnack = () => {
    setOpenSnackBar(false);
  };

  const Alert = React.forwardRef(function Alert(props, ref) {
    return (
      <MuiAlert
        sx={{ width: "100%", fontSize: "14px", justifyContent: "center" }}
        elevation={6}
        ref={ref}
        variant="filled"
        {...props}
      />
    );
  });

  return (
    <div className={styles.viewDetails}

    >
      <Paper

        onClose={() => {
          setOpenBooking(false);
        }}

      >
        <div className="details_top px-2 py-1 border_botom">
          <div className="   d_flex d_JSB d_AIC font_bold colorBlue font_2ren">
            <p>Booking ID: {customerDetails?.pk}</p>
            <FaRegTimesCircle onClick={() => close()} />
          </div>

          {/* {currentDiv == "upcoming" || currentDiv == "cancelled" ? null : (
            <span
              className="d_flex d_AIC normal_text text_secondary"
              onClick={() => {
                downInvoicePromise(customerDetails?.pk);
              }}
              style={{ cursor: "pointer" }}
            >
              Download Invoice <HiDownload className="mx-1" />
            </span>
          )} */}
        </div>
        <div className="d_flex py-2 px-2  normal_text flex_colmn border_botom">
          {/* <p className="py-1">
            Transaction ID:{" "}
            <span className="font_bold">
              {customerDetails?.payment_source
                ? customerDetails?.payment_source
                : "N/A"}
            </span>
          </p> */}

          <p className="py-1">
            Patient Name:{" "}
            <span className="font_bold"> {customerDetails?.customer_name}</span>
          </p>
          <p className="py-1">
            {customerDetails?.org_type === "imaging"
              ? "Schedule  On:"
              : "Schedule Pickup On:"}
            <span className="font_bold">
              {`${moment(`${customerDetails?.collection_date} 00:00:00`).format(
                "DD MMMM"
              )}`}
              ,{" "}
              {moment(
                `${customerDetails?.collection_date} ${customerDetails?.collection_slot?.slot?.split("-")[0]
                }`
              ).format("hh:mm A")}{" "}
            </span>
          </p>
          {customerDetails?.org_type === "imaging" ? (
            <p className="my-1  ">
              Center Address:{" "}
              <strong className="font_bold">
                {customerDetails?.center_address?.address}
              </strong>
            </p>
          ) : (
            <p className="my-1 ">
              Pickup Address:{" "}
              <strong className="font_bold">
                {`${customerDetails?.customer_address
                  ? customerDetails?.customer_address
                  : ""
                  }${customerDetails?.address_line2
                    ? ", " + customerDetails?.address_line2
                    : ""
                  }${customerDetails?.landmark
                    ? ", " + customerDetails?.landmark
                    : ""
                  }${customerDetails?.city ? ", " + customerDetails?.city : ""}${customerDetails?.customer_pincode
                    ? ", " + customerDetails?.customer_pincode
                    : ""
                  }${customerDetails?.customer_landmark
                    ? ", " + customerDetails?.customer_landmark
                    : ""
                  }`}
              </strong>
            </p>
          )}
        </div>

        <div className="d_flex py-2 px-2  normal_text flex_colmn border_botom">
          <div
            className={`${styles.removeBtBrdr} d_flex py-2 px-2  normal_text flex_colmn border_botom`}
            style={{ padding: "0rem" }}
          >
            <h2 className="border_botom text_blue py-1">Inclusions</h2>
            {(currentDiv == "completed" &&
              customerDetails?.report_status === "consolidate") ||
              customerDetails?.report_status === "partial" ? (
              <div className={`${styles.download_report_text_parentDiv}`}>
                <div
                  className={`${styles.download_report_text} text_blue font_bold`}
                >
                  Hey, {customerDetails?.customer_name} your report is{" "}
                  {customerDetails?.report_status === "consolidate"
                    ? ""
                    : "partially"}{" "}
                  ready now.
                </div>
                <div className="d_flex d_JFE">
                  {isLoading === "main" ? (
                    <div
                      className={`${styles.downloadLoaderWidth} btn text_secondary d_flex d_JFE`}
                    >
                      {/* <div className={`${styles.razorLoader}`}></div> */}
                      <LoaderIcon />
                      <span>Please wait...</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        const data = {
                          pk: customerDetails?.pk,
                          name: customerDetails?.customer_name,
                        };
                        handleDownloadButton(data, "main");
                      }}
                      // className="btn text_secondary"
                      className="download__report__btn"
                    >
                      <p>
                        Download Report
                        <HiDownload />
                      </p>
                    </button>
                  )}
                </div>
              </div>
            ) : customerDetails?.booking_status === "cancelled" ||
              customerDetails?.report_status === "none" ? (
              <p className="text_blue font_bold py-1">
                {customerDetails?.customer_name}
              </p>
            ) : (
              <p className="text_blue font_bold">
                Hey, {customerDetails?.customer_name} your report is in process
              </p>
            )}
            {customerDetails?.packages?.map((pack, index) => {
              return (
                <div className="d_flex d_JSB d_AIC" key={index}>
                  <div className="mobileInclusion">
                    <p className="font_bold">
                      {pack.name?.startsWith("Recommendation Package")
                        ? "Your Special Package"
                        : pack.name}
                      :{" "}
                      <span className="font_bold normal_text">
                        ₹
                        {customerDetails?.org_type === "imaging"
                          ? pack?.package_center_address_prices?.offer_price
                            ? pack?.package_center_address_prices?.offer_price
                            : pack?.offer_price
                          : pack.package_city_prices
                            ? pack.package_city_prices.offer_price
                            : pack.offer_price}
                        /-
                      </span>
                    </p>
                  </div>
                  {(customerDetails?.report_status == "consolidate" ||
                    customerDetails?.report_status == "partial" ||
                    customerDetails?.booking_status === "cancelled") && (
                      <Link
                        passHref
                        href={
                          citySelected
                            ? `/${pack?.slug}-${citySelected.toLowerCase()}`
                            : `/${pack?.slug}`
                        }
                      >
                        <div className="d_flex d_AIC">
                          <button
                            //  className="btn-primary btnOrder text_white  "
                            // className="btn text_secondary"

                            className={`${currentDiv === "completed"
                              ? "btn text_secondary"
                              : "btn-primary btnOrder text_white"
                              }`}
                          >
                            Book Again
                          </button>
                        </div>
                      </Link>
                    )}
                </div>
              );
            })}
            {customerDetails?.additional_members?.map((pack, index) => {
              return (
                <div className="  d_JSB d_AIC" key={"add" + index}>
                  {(currentDiv == "completed" &&
                    pack?.report_status &&
                    pack?.report_status === "consolidate") ||
                    pack?.report_status === "partial" ? (
                    <div className={`${styles.download_report_text_parentDiv}`}>
                      <div
                        className={`${styles.download_report_text} text_blue font_bold`}
                      >
                        Hey, {pack?.customer_name} your report is{" "}
                        {pack?.report_status === "consolidate"
                          ? " "
                          : "partially"}{" "}
                        ready now.
                      </div>
                      <div className="d_flex d_JFE">
                        {isLoading === `add + ${index}` ? (
                          <div
                            className={`${styles.downloadLoaderWidth} btn text_secondary d_flex d_JFE`}
                          >
                            {/* <div className={`${styles.razorLoader}`}></div> */}
                            <LoaderIcon />
                            <span>Please wait...</span>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              const data = {
                                pk: pack?.id,
                                name: pack?.customer_name,
                                additional_members: true,
                              };
                              handleDownloadButton(data, `add + ${index}`);
                            }}
                            className="download__report__btn"
                          >
                            <p>
                              Download Report
                              <HiDownload />
                            </p>
                          </button>
                        )}
                      </div>
                    </div>
                  ) : pack?.booking_status === "cancelled" ||
                    pack?.report_status === "none" ? (
                    <p className="text_blue font_bold py-1">
                      {pack?.customer_name}
                    </p>
                  ) : (
                    <p className="text_blue font_bold">
                      Hey, {pack?.customer_name} your report is in process
                    </p>
                  )}

                  {/* {currentDiv == "completed" &&
                    pack?.report_status &&
                    pack?.report_status === "partial" && (
                      <div
                        className={`${styles.download_report_text_parentDiv}`}
                      >
                        <div className={`${styles.download_report_text}`}>
                          Hey, {pack?.customer_name} your report is partially
                          ready now.
                        </div>
                        <div className="d_flex d_JFE">
                          {isLoading === `add + ${index}` ? (
                            <div
                              className={`${styles.downloadLoaderWidth} btn text_secondary d_flex d_JFE`}
                            >
                              <LoaderIcon />
                              <span>Please wait...</span>
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                const data = {
                                  pk: pack?.id,
                                  name: pack?.customer_name,
                                  additional_members: true,
                                };
                                handleDownloadButton(data, `add + ${index}`);
                              }}
                              className="btn text_secondary"
                            >
                              <p>
                                Download Report
                                <HiDownload className="mx-1" />
                              </p>
                            </button>
                          )}
                        </div>
                      </div>
                    )} */}

                  {pack?.packages?.map((item) => {
                    return (
                      <>
                        <div className="d_flex d_AIC d_JSB">
                          <div className="mobileInclusion">
                            <p className="font_bold">
                              {item.name?.startsWith("Recommendation Package")
                                ? "Your Special Package"
                                : item.name}
                              :{" "}
                              <span className="font_bold normal_text">
                                ₹{" "}
                                {item.package_city_prices
                                  ? item.package_city_prices.offer_price
                                  : item.offer_price}
                                /-
                              </span>
                            </p>
                            {/* <p className="normal_text">{pack?.customer_name}</p> */}
                          </div>
                          {(customerDetails?.report_status == "consolidate" ||
                            customerDetails?.report_status == "partial" ||
                            customerDetails?.booking_status ===
                            "cancelled") && (
                              <Link
                                passHref
                                href={
                                  citySelected
                                    ? `/${item?.slug
                                    }-${citySelected.toLowerCase()}`
                                    : `/${item?.slug}`
                                }
                              >
                                <div className="d_flex d_AIC">
                                  <button
                                    className={`${currentDiv === "completed"
                                      ? "btn text_secondary"
                                      : "btn-primary btnOrder text_white"
                                      }`}
                                  >
                                    Book Again
                                  </button>
                                </div>
                              </Link>
                            )}
                        </div>
                      </>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

        {currentDiv !== "cancelled" && (
          <div className="d_flex py-2 px-2  normal_text flex_colmn  ">
            <h2 className="border_botom text_blue py-1">Payment</h2>
            <div className="py-1">
              <p className=" d_flex d_JSB d_AIC">
                Item Total{" "}
                <span className="font_bold">
                  ₹
                  {customerDetails?.report_status === "partial" ||
                    customerDetails?.report_status === "consolidate" ? (
                    <>{customerDetails?.amount?.total_amount}</>
                  ) : (
                    <>{customerDetails?.amount?.total_amount}</>
                  )}{" "}
                  /-
                </span>
              </p>

              <p className="  d_flex d_JSB d_AIC">
                Sample collection charges
                <span className="font_bold">
                  {customerDetails?.amount?.phlebo_cost === 0 ? (
                    <span>FREE</span>
                  ) : (
                    <span>₹{customerDetails?.amount?.phlebo_cost} /-</span>
                  )}
                </span>
              </p>

              {(customerDetails?.amount?.subscription_amount ?? 0) > 0 ? (
                <p className="  d_flex d_JSB d_AIC">
                  VIP Membership
                  <span className="font_bold">
                    ₹{customerDetails?.amount?.subscription_amount}/-
                  </span>
                </p>
              ) : null}

              {(customerDetails?.amount?.subscription_discount_amount ?? 0) >
                0 ? (
                <p className="  d_flex d_JSB d_AIC">
                  VIP Discount
                  <span className="font_bold">
                    ₹-{customerDetails?.amount?.subscription_discount_amount}/-
                  </span>
                </p>
              ) : null}

              {customerDetails?.amount?.coupon_discount > 0 ? (
                <p className="  d_flex d_JSB d_AIC">
                  Coupon Applied
                  <span className="font_bold">
                    ₹-{customerDetails?.amount?.coupon_discount}/-
                  </span>
                </p>
              ) : null}

              {customerDetails?.amount?.redcash > 0 ? (
                <p className="  d_flex d_JSB d_AIC">
                  Red Cash Applied
                  <span className="font_bold">
                    ₹-{customerDetails?.amount?.redcash}/-
                  </span>
                </p>
              ) : null}
              {customerDetails?.amount?.referral > 0 ? (
                <p className="  d_flex d_JSB d_AIC">
                  Referral Points Applied
                  <span className="font_bold">
                    ₹-{customerDetails?.amount?.referral}/-
                  </span>
                </p>
              ) : null}

              {customerDetails?.amount?.giftcard > 0 ? (
                <p className="  d_flex d_JSB d_AIC">
                  Gift Card Applied
                  <span className="font_bold">
                    ₹-{customerDetails?.amount?.giftcard}/-
                  </span>
                </p>
              ) : null}
            </div>

            <div className="border_botom" />

            <div className="py-1 d_flex text_blue font_bold d_JSB d_AIC">
              {/* {customerDetails?.booking_status === "cancelled" ||
              customerDetails?.pickup_status == "cancelled" ? (
                <h5> Amount </h5>
              ) : customerDetails?.amount?.receivable_amount === 0 ? (
                <h5> Total Amount </h5>
              ) : (
                <h5> Payable Amount </h5>
              )} */}

              {customerDetails?.amount?.receivable_amount > 0 ? (
                <h5>Payable Amount</h5>
              ) : (
                <h5>Total Amount</h5>
              )}

              <h5>
                ₹
                {/* {customerDetails?.booking_status === "cancelled" ||
                customerDetails?.pickup_status == "cancelled"
                  ? customerDetails?.amount?.total_paid_amount
                  : customerDetails?.amount?.receivable_amount} */}
                {customerDetails?.amount?.receivable_amount > 0
                  ? customerDetails?.amount?.receivable_amount
                  : customerDetails?.amount?.total_paid_amount}
                /-
              </h5>
            </div>

            {customerDetails?.report_status === "consolidate" && (
              <span
                className="d_flex d_AIC normal_text text_secondary"
                onClick={() => {
                  downInvoicePromise(customerDetails?.pk);
                }}
                style={{ cursor: "pointer" }}
              > 
                Download Invoice <HiDownload className="mx-1" />
              </span>
            )}

            {currentDiv === "completed" &&
              (customerDetails?.org_type === "imaging" ? null : (
                <div className="d_flex d_JSB d_AIC py-2 cancelBookingMobile">
                  {customerDetails?.phlebo?.name &&
                    customerDetails?.phlebo?.name.length > 0 ? null : (
                    <div className="viewDetailsMobile">
                      <button
                        onClick={() => {
                          handleCancelBooking(
                            customerDetails?.pk,
                            customerDetails
                          ),
                            setAction("cancelled");
                        }}
                        className="btn text_pink mx-1"
                      >
                        Cancel Booking
                      </button>{" "}
                      <div className="desktopView"> |</div>
                      <span
                        className="text_underline my-1 mx-1"
                        onClick={() => {
                          handleOpen(customerDetails), setAction("rescheduled");
                        }}
                      >
                        {" "}
                        Reschedule booking
                      </span>
                    </div>
                  )}

                  {parseInt(customerDetails?.amount?.receivable_amount) !== 0 &&
                    customerDetails?.orderid ? (
                    <button
                      className="btn btn-primary text_white"
                      onClick={() => handleRazorPayClick(customerDetails)}
                      disabled={razorPayLoading}
                    >
                      {razorPayLoading ? <LoaderIcon /> : "Pay Now"}
                    </button>
                  ) : null}
                </div>
              ))}
          </div>
        )}
      </Paper>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={handleClose}
        closeAfterTransition
      >
        {/* <Fade in={open}> */}

        <Slot
          getData={getData}
          closeBoth={close}
          setOpen={setOpen}
          userDetails={userDetails}
        />

        {/* </Fade> */}
      </Modal>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={openCancel}
        onClose={
          closeCancel
        }
        closeAfterTransition
        getData={getData}
      >

        <Paper className="w_50">
          <div className={`${styles.cancelDiv} normal_text`}>
            <span className={styles.parent__headingForCancel}>Cancel this booking ?</span>
            <span className={styles.parentSub__headingForCancel}>
              Help us know why you cancelled your <br></br>booking so we can serve you better next time.
            </span>

            <select onChange={handelChangeSelect} className={styles.input}>
              <option disabled selected>
                {" "}
                Select
              </option>
              <option value="Incorrect Test Booked" className={styles.option}>
                {" "}
                Incorrect Test Booked
              </option>
              <option value="Found better price elsewhere" className={styles.option}>
                {" "}
                Found better price elsewhere
              </option>
              <option value="Address related" className={styles.option}> Address related</option>
              <option value="Not happy with report delivery time" className={styles.option}>
                Not happy with report delivery time
              </option>
              <option value="Incorrect person selected" className={styles.option}>
                {" "}
                Incorrect person selected{" "}
              </option>
              <option value="Duplicate Booking" className={styles.option}>Duplicate Booking</option>
              <option value="Payment Issue" className={styles.option}>Payment Issue</option>
              <option value="Test not needed" className={styles.option}>Test not needed</option>
              <option value="Booked by mistake" className={styles.option}>Booked by mistake</option>
              <option value="Need to add/remove tests" className={styles.option}>
                Need to add/remove tests
              </option>

            </select>
            {showInput ? (
              <textarea
                className={`${styles.input} my-1`}
                placeholder="Enter Reason Here"
                onChange={(e) => setRemarksValue(e.target.value)}
              />
            ) : null}

            <div className={styles.btnDiv}>
              <button
                className={styles.stayWithBookingBtn}
                onClick={() => setOpenCancel(false)}
              >
                Stay with Booking
              </button>

              <button
                onClick={handleSubmitDisp}
                className={styles.confirmOrderBtn}
              >
                Confirm
              </button>

            </div>
          </div>
        </Paper>
      </Modal>

      {/* <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={CancelBoookingopen}
        onClose={ClosecancelBooking}
        closeAfterTransition
      >
        <div className="cancelSucess">
          <Paper className="w_30_model d_flex flex_colmn d_JCC mx_5">
            <div className="font_2ren">
              <div
                className="d_flex d_JFE my-1 mx-2 cur_pointer"
                onClick={closeAllmodel}
              >
                <FaRegTimesCircle />
              </div>
              <h3 className="mx-2">Notice </h3>
              <p className="my-2 d_flex d_JCC">
                Your booking has been {action}{" "}
              </p>
            </div>
          </Paper>
        </div>
      </Modal> */}

      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={CancelBoookingopen}
        onClose={() => {
          ClosecancelBooking();
          close();
        }}
        closeAfterTransition
        style={{ width: "auto" }}
      >
        <>
          <Paper className={styles.cancelBooking_Parent}>
            <div className={styles.cancelBooking__ParentHeading}>
              <div className={styles.cancelBooking__Icon} >
                <Image
                  src="https://staticredcliffelabs.s3.amazonaws.com/media/gallary-file/None/1ef52d14-5090-4d03-8aea-3b4cd14ccc01.svg"
                  width={48}
                  height={48}
                  alt="banner"
                  onClick={() => {
                    ClosecancelBooking()
                    close();
                  }}
                />
              </div>
              <div className={styles.cancelHeading}>
                <span >{successModalMessage}</span>
                <div className={styles.cancelBooking_SubHeading}>
                  <Link href="/search">
                    <a>
                      <span
                        onClick={() => {
                          (e) => ripple(e, 250)

                        }}
                      >
                        Explore more packages
                      </span>
                    </a>
                  </Link>
                </div>

              </div>
            </div>


          </Paper>

        </>
        {/* </div> */}
      </Modal>


      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        open={OpenSnackBar}
        onClose={handleCloseSnack}
        autoHideDuration={1700}
        key={"top" + "center"}
      >
        <Alert severity="error">Your report not ready yet</Alert>
      </Snackbar>
    </div>
  );
}

export default ViewDetails;
// export default React.forwardRef(function CustomComponent(props, ref) {
//     return (
//         <div ref={ref}>
//             <ViewDetails />
//         </div>
//     )
// });
