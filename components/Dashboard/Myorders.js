import React, { useState, useEffect } from "react";
import * as styles from "./Myorder.module.css";
import ViewDetails from "./ViewDetails";
import { Modal } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { razorKeyNumber } from "../../src/slice/PrefixApi";


import {
  paymentUpdate,
  selectUserDetails,
  setloginSliderstate,
  setOnCloseEventLoginSlider,
} from "../../src/slice/LoginPageSlice";
import Loader from "../Loader/Loader";
import useRazorpay from "react-razorpay";
import { useRouter } from "next/router";
import MyTimeline from "./MyTimeline";
import LoaderIcon from "../../assets/svg/rolling-1s-25px.svg";
import axios from "axios";
import { PrefixApiBeta } from "../../src/slice/PrefixApi";

function Myorders() {
  const Razorpay = useRazorpay();

  // const { customerBooking, pending, reportDownload } = useSelector(
  //   (state) => state.BookingSlice
  // );

  const [pending, setPending] = useState(true);
  const [currentDiv, setCurrentDiv] = useState("completed");
  const [upcomingData, setUpcomingData] = useState(undefined);
  const [completedData, setCompletedData] = useState(undefined);
  const [cancelledData, setCancelledData] = useState(undefined);
  const [customerDetails, setCustomerDetails] = useState();
  const [razorPayLoading, setRazorpayLoading] = useState(false);
  const [paylaterLoading, setPaylaterLoading] = useState(false);
  const [trackingMember, setTrackingMember] = useState();
  const userDetailState = useSelector(selectUserDetails);
  const router = useRouter();
  const dispatch = useDispatch();
  const [openTrack, setTrack] = useState(false);
  const closeTrack = () => setTrack(false);
  const [timelineData, setTimelineData] = useState();

  const getData = (query) => {
    const userDetails = JSON.parse(localStorage?.getItem("user"));
    const token = userDetails?.token || userDetailState?.user?.token;

    if (query === "completed" || query === "upcoming") {
      Promise.allSettled([
        axios
          .get(`${PrefixApiBeta}core/bookings/customer?status=completed`, {
            headers: {
              Authorization: `Token ${token}`,
            },
          })
          .then((result) => {
            setCompletedData([...result.data.results]);
          }),
        axios
          .get(`${PrefixApiBeta}core/bookings/customer?status=upcoming`, {
            headers: {
              Authorization: `Token ${token}`,
            },
          })
          .then((res) => {
            setUpcomingData([...res.data.results]);
          }),
      ]).then(() => {
        setPending(false);
      });
    } else if (query === "cancelled") {
      axios
        .get(`${PrefixApiBeta}core/bookings/customer?status=cancelled`, {
          headers: {
            Authorization: `Token ${token}`,
          },
        })
        .then((res) => {
          setCancelledData([...res.data.results]);
          setPending(false);
        });
    }
  };

  // useEffect(() => {
  //   setPending(true);
  // }, []);

  useEffect(() => {
    const userDetails = JSON.parse(localStorage?.getItem("user"));
    const token = userDetails?.token || userDetailState?.user?.token;
    if (token) {
      const myOrder_body = {
        token: token,
        body: {
          booking_type: currentDiv,
        },
      };
      if (
        userDetailState.user &&
        ((currentDiv === "upcoming" && !upcomingData) ||
          (currentDiv === "completed" && !completedData) ||
          (currentDiv === "cancelled" && !cancelledData))
      ) {
        // dispatch(getcustomerBooking(myOrder_body));

        getData(currentDiv);
      }
    } else {
      dispatch(setloginSliderstate(true));
      dispatch(setOnCloseEventLoginSlider(true));
    }
  }, [userDetailState, currentDiv]);

  const handleCompletedData = () => {
    setCurrentDiv("completed");
  };

  const handleCancelledData = () => {
    setPending(true);
    setCurrentDiv("cancelled");
    getData("cancelled");
  };

  useEffect(() => {
    if (router.query.status === "completed") {
      setCurrentDiv("completed");
    }
  }, [router]);

  const [open, setOpen] = useState(false);

  const handleOpen = (booking) => {
    setCustomerDetails(booking);
    setOpen(true);
  };
  const handleClose = () => setOpen(false);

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
          setUpcomingData(undefined);
          setRazorpayLoading(false);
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

  const handleViewTrackingDetails = (data) => {
    setTrack(true);
    // router.push('/dashboard/timeline')
    setTrackingMember(data);
    setTimelineData(data);
  };

  const formatDate = (date) => {
    const newDate = new Date(date);
    var hours = newDate.getHours();
    var minutes = newDate.getMinutes();
    var ampm = hours >= 12 ? "pm" : "am";
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    minutes = minutes < 10 ? "0" + minutes : minutes;
    var strTime = hours + ":" + minutes + " " + ampm;
    return (
      newDate.getFullYear() +
      "-" +
      (newDate.getMonth() + 1) +
      "-" +
      newDate.getDate() +
      "  " +
      strTime
    );
  };

  // useEffect(() => {
  //   const handleBack = () => {
  //     router.push("/");
  //   };
  //   window.addEventListener("popstate", handleBack);
  //   return () => window.removeEventListener("popstate", handleBack);
  // }, []);

  return (
    <>
      <a href="tel:+91 8988988787">
        <img
          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/1ed74153-2abf-4b4e-ba20-d27315152241.svg"
          alt="Call US Icon"
          className="pinkFeedbackNew1"
        />
      </a>
      <div className={`${styles.orders}`}>
        <div className={`${styles.order_toggles}`}>
          <ul className="naviagteList d_flex normal_text p-1  ">
            <li
              className={`${
                currentDiv === "completed" ? "active" : null
              } d_flex cur_pointer normal_text p-2 `}
              onClick={handleCompletedData}
            >
              All
            </li>
            <li
              className={`${
                currentDiv === "cancelled" ? "active" : null
              } d_flex  cur_pointer normal_text p-2 mx-1`}
              onClick={handleCancelledData}
            >
              Cancelled
            </li>
          </ul>
        </div>

        {/*ALL (Completed and Upcoming both ) */}
        {currentDiv === "completed" ? (
          pending ? (
            <div>
              <Loader />
            </div>
          ) : (
            <>
              {upcomingData &&
                upcomingData.length > 0 &&
                upcomingData.slice().map((booking, index) => {
                  let count = 0 + booking?.packages?.length;
                  booking?.additional_members?.map((item) => {
                    count = count + item?.packages?.length;
                  });

                  return (
                    <div className="upcoming" key={booking.pk}>
                      <div
                        className={`${styles.order_details}  my-3  normal_text`}
                      >
                        <div
                          className={`${styles.order_details_top}  d_flex d_JSB d_AIC `}
                        >
                          <p className="mx-2 font_bold colorBlue font_2ren">
                            {" "}
                            Booking ID: {booking.pk}
                          </p>
                          <div
                            className={`${styles.order_rightSide} d_flex d_JSB d_AIC`}
                          >
                            <span
                              className="mx-2 btn cur_pointer"
                              onClick={() => handleOpen(booking)}
                              style={{ border: "1px solid #2E2E2E" }}
                            >
                              View Details
                            </span>
                            {parseInt(booking?.amount?.receivable_amount) !==
                              0 && booking?.orderid ? (
                              <p
                                className="mx-2 btn text_white  btn-primary cur_pointer "
                                onClick={() =>
                                  !razorPayLoading &&
                                  handleRazorPayClick(booking)
                                }
                              >
                                {razorPayLoading ? <LoaderIcon /> : "Pay Now"}
                              </p>
                            ) : null}
                          </div>
                        </div>

                        <p className="my-1 mx-2">
                          {booking?.amount?.receivable_amount !== 0
                            ? "Payable Amount : "
                            : " Paid Amount : "}

                          <strong className="font_bold">
                            {/* ₹{booking?.discounted_price?.final_total_price - (booking?.discounted_price?.counpon_discount + booking?.giftcard_discounted_amount+booking?.redcash_discounted_amount) < 0 ? (booking?.amount?.receivable_amount) :  (booking?.discounted_price?.counpon_discount + booking?.giftcard_discounted_amount+booking?.redcash_discounted_amount)  } */}
                            {/* {booking?.discounted_price?.final_total_price - (booking?.discounted_price?.counpon_discount + booking?.giftcard_discounted_amount+booking?.redcash_discounted_amount)} */}
                            {booking?.amount?.receivable_amount > 0
                              ? booking?.amount?.receivable_amount
                              : booking?.amount?.total_paid_amount}
                          </strong>
                        </p>

                        <p className="my-1 mx-2">
                          Quantity:{" "}
                          <strong className="font_bold">{count}</strong>
                        </p>
                        <p className="my-1 mx-2">
                          {booking?.org_type === "imaging"
                            ? "Booking date :"
                            : "  Sample Collection Date :"}
                          <strong className="font_bold">
                            {booking?.org_type === "imaging"
                              ? booking?.booking_date
                              : booking?.collection_date}
                          </strong>
                        </p>

                        {booking?.org_type === "imaging" ? (
                          <p className="my-1 mx-2">
                            Center Address:{" "}
                            <strong className="font_bold">
                              {booking?.center_address?.address}
                            </strong>
                          </p>
                        ) : (
                          <p className="my-1 mx-2">
                            Pickup Address:{" "}
                            <strong className="font_bold">
                              {`${
                                booking?.customer_address
                                  ? booking?.customer_address
                                  : ""
                              }${
                                booking?.address_line2
                                  ? ", " + booking?.address_line2
                                  : ""
                              }${
                                booking?.landmark
                                  ? ", " + booking?.landmark
                                  : ""
                              }${booking?.city ? ", " + booking?.city : ""}${
                                booking?.customer_pincode
                                  ? ", " + booking?.customer_pincode
                                  : ""
                              }`}
                            </strong>
                          </p>
                        )}

                        <p className="my-1 mx-2">
                          Payment :{" "}
                          <strong className="text_secondary font_bold">
                            {booking?.amount?.receivable_amount === 0
                              ? "Done"
                              : "Pending"}
                          </strong>
                        </p>
                        {booking?.org_type === "imaging" ? null : (
                          <p
                            className="my-1 mx-2 text_underline"
                            onClick={() => handleViewTrackingDetails(booking)}
                          >
                            View tracking details
                          </p>
                        )}
                        <div
                          className={`${styles.order_mobile} my-1 d_flex my-2  d_JFE  my-3 d_AIC`}
                        >
                          <span
                            className="mx-2 btn"
                            onClick={() => handleOpen(booking)}
                            style={{ border: "1px solid #2E2E2E" }}
                          >
                            View Details
                          </span>
                          {parseInt(booking?.amount?.receivable_amount) !== 0 &&
                          booking?.orderid ? (
                            <p
                              className="mx-2 btn text_white  btn-primary "
                              onClick={() =>
                                !razorPayLoading && handleRazorPayClick(booking)
                              }
                            >
                              {razorPayLoading ? <LoaderIcon /> : "Pay Now"}
                            </p>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  );
                })}

              {completedData &&
                completedData.length > 0 &&
                completedData.map((booking, index) => {
                  let count = 0 + booking?.packages?.length;
                  booking?.additional_members?.map((item) => {
                    count = count + item?.packages?.length;
                  });

                  return (
                    <div className={`completed ${styles.completedOrder}`} key={booking.pk}>
                      <div
                        className={`${styles.order_details}  my-3 normal_text`}
                      >
                        <div
                          className={`${styles.order_details_top}  d_flex d_JSB d_AIC `}
                        >
                          <p className="mx-2 font_bold colorBlue font_2ren">
                            {" "}
                            Booking ID: {booking.pk}
                          </p>
                          <div
                            className={`${styles.order_rightSide} d_flex d_JSB d_AIC`}
                          >
                            {/* <p
                            className="mx-2 btn text_secondary cur_pointer"
                            onClick={() => {
                              handleDownloadReport(
                                booking?.pk,
                                booking?.collection_date,
                                booking?.additional_members
                              );
                            }
                            }
                          >
                            Download Report
                          </p> */}
                            <span
                              className="mx-2 btn cur_pointer"
                              onClick={() => handleOpen(booking)}
                              style={{ border: "1px solid #2E2E2E" }}
                            >
                              View Report
                            </span>
                          </div>
                        </div>
                        <p className="my-1 mx-2">
                          Total Amount:{" "}
                          <strong className="font_bold">
                            Rs.
                            {/* {booking?.amount?.paid_amount +
                              booking?.amount.receivable_amount -
                              booking?.redcash_discounted_amount -
                              booking?.giftcard_discounted_amount -
                              
                              booking?.discounted_price?.phlebo_cost +
                              booking?.discounted_price?.counpon_discount} */}
                            {booking?.amount?.total_paid_amount}
                          </strong>
                        </p>
                        <p className="my-1 mx-2">
                          Quantity:{" "}
                          <strong className="font_bold">{count}</strong>
                        </p>
                        <p className="my-1 mx-2">
                          Sample Collection Date:
                          <strong className="font_bold">
                            {booking?.collection_date}
                          </strong>
                        </p>

                        <p className="my-1 mx-2">
                          Pickup Address:{" "}
                          <strong className="font_bold">
                            {`${
                              booking?.customer_address
                                ? booking?.customer_address
                                : ""
                            }${
                              booking?.address_line2
                                ? ", " + booking?.address_line2
                                : ""
                            }${
                              booking?.landmark ? ", " + booking?.landmark : ""
                            }${booking?.city ? ", " + booking?.city : ""}${
                              booking?.customer_pincode
                                ? ", " + booking?.customer_pincode
                                : ""
                            }`}
                          </strong>
                        </p>
                        <p className="my-1 mx-2">
                          Payment :{" "}
                          <strong className="text_secondary font_bold">
                            Done
                          </strong>
                        </p>

                        <div
                          className={`${styles.order_mobile} my-1 d_flex my-2  d_JFE  my-3 d_AIC`}
                        >
                          <span
                            className="mx-2 btn"
                            onClick={() => handleOpen(booking)}
                            style={{ border: "1px solid #2E2E2E" }}
                          >
                            View Report
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}

              {completedData?.length === 0 && upcomingData?.length === 0 && (
                <h2
                  style={{
                    textAlign: "center",
                    margin: "20px auto",
                  }}
                >
                  No reports found.
                </h2>
              )}
            </>
          )
        ) : null}

        {/*cancelled*/}
        {currentDiv === "cancelled" ? (
          pending ? (
            <div>
              <Loader />
            </div>
          ) : (
            <>
              {cancelledData &&
                cancelledData.length > 0 &&
                cancelledData.map((booking, index) => {
                  let count = 0 + booking?.packages?.length;
                  booking?.additional_members?.map((item) => {
                    count = count + item?.packages?.length;
                  });

                  return (
                    <div className="cancelled" key={booking.pk}>
                      <div
                        className={`${styles.order_details}  my-3 normal_text`}
                      >
                        <div
                          className={`${styles.order_details_top}  d_flex d_JSB d_AIC `}
                        >
                          <p className="mx-2 font_bold colorBlue font_2ren">
                            {" "}
                            Booking ID: {booking.pk}
                          </p>
                          <div
                            className={`${styles.order_rightSide} d_flex d_JSB d_AIC`}
                          >
                            <span
                              className="mx-2 btn cur_pointer"
                              onClick={() => handleOpen(booking)}
                              style={{ border: "1px solid #2E2E2E" }}
                            >
                              View Details
                            </span>
                          </div>
                        </div>
                        {/* <p className="my-1 mx-2">
                      Amount test:{" "}
                      <strong className="font_bold">
                        ₹{booking?.discounted_price.final_total_price}
                      </strong>
                    </p> */}
                        <p className="my-1 mx-2">
                          Quantity:{" "}
                          <strong className="font_bold">{count}</strong>
                        </p>
                        <p className="my-1 mx-2">
                          Sample Collection Date:
                          <strong className="font_bold">
                            {booking?.collection_date}
                          </strong>
                        </p>

                        <p className="my-1 mx-2">
                          Pickup Address:{" "}
                          <strong className="font_bold">
                            {`${
                              booking?.customer_address
                                ? booking?.customer_address
                                : ""
                            }${
                              booking?.address_line2
                                ? ", " + booking?.address_line2
                                : ""
                            }${
                              booking?.landmark ? ", " + booking?.landmark : ""
                            }${booking?.city ? ", " + booking?.city : ""}${
                              booking?.customer_pincode
                                ? ", " + booking?.customer_pincode
                                : ""
                            }`}
                          </strong>
                        </p>
                        {/* <p className="my-1 mx-2">
                      Payment :{" "}
                      <strong className="text_secondary font_bold">Done</strong>
                    </p> */}
                        <p className="danger my-1 mx-2">
                          Cancelled : {booking?.verification_remark}
                        </p>
                        <div
                          className={`${styles.order_mobile} my-1 d_flex my-2  d_JFE  my-3 d_AIC`}
                        >
                          <span
                            className="mx-2 btn"
                            onClick={() => handleOpen(booking)}
                            style={{ border: "1px solid #2E2E2E" }}
                          >
                            View Details
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              {cancelledData?.length === 0 && (
                <h2
                  style={{
                    textAlign: "center",
                    margin: "20px auto",
                  }}
                >
                  No reports found.
                </h2>
              )}
            </>
          )
        ) : null}

        <Modal
          aria-labelledby="transition-modal-title"
          aria-describedby="transition-modal-description"
          open={open}
          onClose={handleClose}
          closeAfterTransition
        >
          <ViewDetails
            close={handleClose}
            currentDiv={currentDiv}
            customerDetails={customerDetails}
            setUpcomingData={setUpcomingData}
            getData={getData}
          />
        </Modal>
        <Modal
          aria-labelledby="transition-modal-title"
          aria-describedby="transition-modal-description"
          open={openTrack}
          onClose={closeTrack}
          closeAfterTransition
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* <Fade in={open}> */}
          <>
            <MyTimeline timelineData={trackingMember} closeTrack={closeTrack} />
          </>
          {/* </Fade> 
                
                Other (Open text box if other selected) 
              */}
        </Modal>
      </div>
    </>
  );
}

export default Myorders;
