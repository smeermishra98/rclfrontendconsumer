import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import moment from "moment";

import GrayBorderBox from "../GrayBorderBox";
import PackageDetailsDrawer from "../packageDetailsDrawer/packageDetailsDrawer";
import CollectionDetails from "./CollectionDetails";
import { capitalizeString } from "../../shared/utils";

import styles from "./booking.module.scss";
import { useCart } from "../../src/providers/cart";
import getBookingStatus from "../../shared/utils/getBookingStatus";
import DownloadReport from "./DownloadReport";
import { getReportStatus } from "../../shared/utils/getReportStatus";
import { isAdditionalMemberActive } from "../../shared/utils/getBookingStatus";

interface Props {
  bookings: any;
  count: number;
  setNotificationCount: React.Dispatch<
    React.SetStateAction<{ bookings: number; reports: number }>
  >;
  isActiveBooking:any;

}

interface BookingCardProps {
  data: any;
  setShowPDP: React.Dispatch<React.SetStateAction<boolean>>;
  setPdpInfo: React.Dispatch<React.SetStateAction<{}>>;
}

// component to display the booking card and packages related to the user
const BookingCard: React.FC<BookingCardProps> = ({
  data,
  setShowPDP,
  setPdpInfo,
}) => {
  return (
    <div className={styles.bookingCard__family__member}>
      <div className={styles.bookingCard__family__memberPackages}>
        <h2>
          {data?.customer_name}{" "}
          {data?.customer_age ? `| ${data?.customer_age}` : ""}{" "}
          {data?.customer_gender
            ? `| ${capitalizeString(data?.customer_gender)}`
            : ""}
        </h2>
        <ul>
          {data?.packages?.map((curPackage: any, i: number) => {
            return (
              <li
                onClick={() => {
                  setShowPDP(true);
                  setPdpInfo(curPackage);
                }}
                key={i}
              >
                {curPackage?.name?.toLowerCase()?.includes("recommendation") ? "Your special Package" : curPackage?.name}
              </li>
            );
          })}
        </ul>
      </div>
      <DownloadReport reportStatus={getReportStatus(data)} data={data} />
    </div>
  );
};

// component for displaying bookings
type BookingsContainerProps = {
  bookingInfo: any;
  title: string;
  setShowPDP: React.Dispatch<React.SetStateAction<boolean>>;
  setPdpInfo: React.Dispatch<React.SetStateAction<{}>>;
  setNotificationCount: React.Dispatch<
    React.SetStateAction<{ bookings: number; reports: number }>
  >;
  showTitle?: boolean;
  secondaryBtnHandler: (a: any, b: any, c: string) => void;
  viewBookingHandler: (a: any, b: any, c: any) => void;
  type: "active" | "past" | "cancelled";
  showRefundDrawer: boolean;
  count: number;
};

const BookingsContainer = ({
  bookingInfo,
  title,
  showTitle,
  setShowPDP,
  setPdpInfo,
  secondaryBtnHandler,
  setNotificationCount,
  type,
  showRefundDrawer,
  viewBookingHandler,
  count,
}: BookingsContainerProps) => {
  const router = useRouter();

  const getReportStatus = (data: any) => {
    if (data?.report_status == "partial") {
      return "partially";
    } else if (data?.report_status == "consolidate") {
      return "ready";
    } else {
      return "not";
    }
  };

  const { razorpayPayment } = useCart();

  const handlePaymentForBooking = async (
    bookingDetails: any,
    setLoading: React.Dispatch<React.SetStateAction<boolean>>
  ) => {
    try {
      const paymentRes = await razorpayPayment(bookingDetails, "");
      if (paymentRes?.status === true) {
        setLoading(true);
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      }
    } catch (err: any) {
      console.error(err);
    }
  };

  const [pageInitalized, setPageInitalized] = useState<boolean>(false);

  useEffect(() => {
    const lastSeenBooking = JSON.parse(localStorage.getItem("activeBooking"));

    // only running for active booking if there is any active booking present and only when the page has been initalized
    if (!pageInitalized && bookingInfo?.length > 0 && title === "Active") {
      setPageInitalized(true);
      if (!lastSeenBooking) {
        const lastViewedBooking = {
          booking_id: bookingInfo[0]?.pk,
          seen_on: new Date(),
        };

        setNotificationCount((prev) => ({
          ...prev,
          bookings: prev.bookings + 1,
        }));

        localStorage.setItem(
          "activeBooking",
          JSON.stringify(lastViewedBooking)
        );
      } else {
        const timeDiff =
          new Date().getTime() - new Date(lastSeenBooking.seen_on).getTime();

        if (timeDiff > 0) {
          for (let i = 0; i < bookingInfo?.length; i++) {
            const currentBooking = bookingInfo[i];

            if (currentBooking?.pk > lastSeenBooking?.booking_id) {
              setNotificationCount((prev) => ({
                ...prev,
                bookings: prev.bookings + 1,
              }));
              localStorage.setItem(
                "activeBooking",
                JSON.stringify({
                  booking_id: currentBooking?.pk,
                  seen_on: new Date(),
                })
              );
            } else if (currentBooking?.pk <= lastSeenBooking?.booking_id) {
              const lastViewedBooking = {
                booking_id: bookingInfo[0]?.pk,
                seen_on: new Date(),
              };

              localStorage.setItem(
                "activeBooking",
                JSON.stringify(lastViewedBooking)
              );

              break;
            }
          }
        }
      }

      return;
    }
  }, [bookingInfo]);

  useEffect(() => {
    // @ts-ignore
    if (typeof window.Razorpay === "undefined") {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);
  

  return (
    <>
      <div className={styles.bookings}>
        {showTitle && (
          <h2>
            {title} {bookingInfo?.length === 1 ? "Booking" : "Bookings"}({count}
            )
          </h2>
        )}
        <div className={styles.bookings__container}>
          {bookingInfo.map((cur: any, index: number) => {
            const previousBooking = bookingInfo[index - 1];
            const bookingDate = moment(cur?.created_at).format("Do MMM YYYY");

            const reportStatus = getReportStatus(cur);

            const bookingStatus = cur?.booking_status;

            const isReceivableAmountPresent =
              cur?.amount?.receivable_amount > 0 && type === "active";

            // if main member report is ready and the additional members who are not cancelled and their reports are ready too.
            const { bookingCompleted, reportPartiallyGenerated } =
              getBookingStatus(cur);

            //Additional Member Sorting
            const additionalMembers = cur?.booking_status !== "cancelled" || cur?.pickup_status !== "cancelled" ?
              cur?.additional_members?.filter(
                (member) => { return member?.booking_status !== "cancelled" || member?.pickup_status !== "cancelled"; })
              : cur?.additional_members;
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
                {index === 0 ||
                moment(cur?.created_at).format("Do MMM YYYY") !== moment(previousBooking?.created_at).format("Do MMM YYYY") ? (
                  <p className={styles.bookings__date}>{bookingDate}</p>
                ) : null}
                <GrayBorderBox key={index} className={styles.bookingCard}>
                  <div className={styles.bookingCard__top}>
                    <h3>
                      Booking ID: <span>{cur?.pk}</span>
                    </h3>
                    <div
                      className={styles.bookingCard__top__status}
                      onClick={() =>
                        router.push(
                          `/bookings/view?bookingId=${cur?.pk}&type=${
                            type === "active" ? 0 : 1
                          }`
                        )
                      }
                    >
                      <span
                        className={styles.bookingCard__top__status__dot}
                        style={{
                          background:
                            cur?.booking_status === "cancelled" ||
                            cur?.pickup_status === "cancelled"
                              ? "#E00646"
                              : reportPartiallyGenerated
                              ? "#FFB75E"
                              : "",
                        }}
                      />

                      {cur?.booking_status === "cancelled" ||
                      cur?.pickup_status === "cancelled" ? (
                        <p>Booking Cancelled</p>
                      ) : bookingCompleted ? (
                        <>
                          <p>Booking Completed</p>
                        </>
                      ) : (
                        <p>
                          {capitalizeString(
                            bookingStatus === "order booked"
                              ? "Booking Created"
                              : bookingStatus === "resampling"
                              ? "Booking Resampling"
                              : bookingStatus === "phlebo assigned" ||
                                bookingStatus === "phlebo reached" ||
                                bookingStatus === "phlebo started"
                              ? "Phlebotomist Assigned"
                              : bookingStatus === "sample received" &&
                                reportStatus === "not"
                              ? "Sample Received"
                              : bookingStatus === "rescheduled" &&
                                reportStatus === "not"
                              ? "Booking rescheduled"
                              : bookingStatus === "sample collected" &&
                                reportStatus === "not"
                              ? "Sample Collected"
                              : reportPartiallyGenerated
                              ? "Reports Partially Ready"
                              : bookingStatus
                          )}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* component to dispalay collection details */}
                  <CollectionDetails
                    cur={cur}
                    isReceivableAmountPresent={isReceivableAmountPresent}
                    onClick={(
                      setLoading: React.Dispatch<React.SetStateAction<boolean>>
                    ) => handlePaymentForBooking(cur, setLoading)}
                  />

                  {/* display the booking card for family members for packages */}
                  <div className={styles.bookingCard__family}>
                    {/* main member */}
                    <BookingCard
                      setPdpInfo={setPdpInfo}
                      setShowPDP={setShowPDP}
                      data={cur}
                    />

                    {/* additional member */}
                    {sortedAdditionalMembers?.length > 0
                      ? sortedAdditionalMembers?.map(
                          (curMember: any, i: number) => {
                            return (
                              <>
                                {((type === "active" &&
                                  curMember?.booking_status !== "cancelled" &&
                                  curMember?.pickup_status !== "cancelled") ||
                                  type === "past" ||
                                  (bookingCompleted &&
                                    curMember?.booking_status !== "cancelled" &&
                                    curMember?.pickup_status !==
                                      "cancelled")) && (
                                  <>
                                    <BookingCard
                                      setPdpInfo={setPdpInfo}
                                      setShowPDP={setShowPDP}
                                      key={i}
                                      data={curMember}
                                    />
                                  </>
                                )}
                              </>
                            );
                          }
                        )
                      : ""}
                  </div>

                  {/* {isReceivableAmountPresent && (
                    <div className={styles.bookingCard__pay}>
                      <PayForBooking
                        receivableAmount={cur?.amount?.receivable_amount}
                        onClick={(
                          setLoading: React.Dispatch<
                            React.SetStateAction<boolean>
                          >
                        ) => {
                          handlePaymentForBooking(cur, setLoading);
                        }}
                      />
                    </div>
                  )} */}

                  <div className={styles.bookingCard__buttons}>
                    {type !== "active" ? (<button
                      type="button"
                      onClick={(e) => {
                        secondaryBtnHandler(e, cur, type);
                      }}
                    >
                      {/* {type === "active" && "Edit Booking"} */}
                      {type === "past" && "Book Again"}
                      {type === "cancelled"
                        ? showRefundDrawer
                          ? "Refund Status"
                          : "Book Again"
                        : ""}
                    </button>) : (null)}
                    {type === "active" ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          // Track Moengage event
                          // @ts-ignore`
                          window.Moengage?.track_event("rcl_view_booking_click", {
                            version: "v5",
                          });
                          viewBookingHandler(e, cur?.pk, 0);
                        }}
                      >
                        {!cur?.phlebo_start_time &&  !cur?.phlebo_reached ? "Edit/View Booking" : "View Booking"}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          // Track Moengage event
                          // @ts-ignore`
                          window.Moengage?.track_event("rcl_view_booking_click", {
                            version: "v5",
                          });
                          viewBookingHandler(e,cur?.pk, 1);
                        }}
                      >
                        View Booking
                      </button>
                    )}

                  </div>
                </GrayBorderBox>
              </>
            );
          })}
        </div>
      </div>
    </>
  );
};

const DisplayBookings: React.FC<Props> = ({
  bookings,
  count,
  setNotificationCount,isActiveBooking
}) => {
  // @ts-ignore
  const [showRefundDrawer, setShowRefundDrawer] = useState<boolean>(false);
  const [showPDP, setShowPDP] = useState(false);
  const [pdpInfo, setPdpInfo] = useState({});

  const router = useRouter();

  const { addPackagesToCart } = useCart();

  const secondaryBtnHandler = async (_: any, curBooking: any, type: string) => {
    // if the booking is active then taking the user to the edit booking page
    if (type === "active") {
      // @ts-ignore
      window.Moengage?.track_event("rcl_edit_booking_click", { version: "v5" });
      router.push(`/bookings/edit?bookingId=${curBooking?.pk}`);
    }

    // if the booking is past then adding the packages to the cart
    else if (type === "past" || type === "cancelled") {
      const packagesIds: {} = {};
      const memberPackages = {};

      for (let i = 0; i < curBooking?.packages?.length; i++) {
        const packageItem = curBooking?.packages[i];
        const packageId = packageItem?.id;
        packagesIds[packageId] = "";
        memberPackages[packageId] = [curBooking?.customerid];
      }

      for (let i = 0; i < curBooking?.additional_members?.length; i++) {
        const memberItem = curBooking?.additional_members[i];

        for (let j = 0; j < memberItem?.packages?.length; j++) {
          const packageItem = memberItem?.packages[j];
          const packageId = packageItem?.id;
          packagesIds[packageId] = "";
        }
      }

      //@ts-ignore
      await addPackagesToCart(Object.keys(packagesIds));

      // @ts-ignore
      window.gtag("event", "reorder_btn_click", {
        page_title: "cart",
      });

      router.push("/checkout");
    }
  };

  const viewBookingHandler = (
    e: React.MouseEvent<HTMLButtonElement>,
    bookingId: string,
    type: string | number
  ) => {
    router.push(`/bookings/view?bookingId=${bookingId}&type=${type}`);
  };

  const [upcomingData, setUpcomingData] = useState([]);
  const [remainingData, setRemainingData] = useState([]);

  useEffect(() => {
    const upcomingBookings = [];
    const remainingBookings = [];

    const today = moment(new Date());

    for (let i = 0; i < bookings?.length; i++) {
      const currentBooking = bookings[i];
      const reportStatus = currentBooking?.report_status;
      const pickupStatus = currentBooking?.pickup_status;
      const bookingDate = moment(currentBooking?.created_at);
      const daysDiff = today.diff(bookingDate, "days");

      if (
        (pickupStatus === "hold" ||
          pickupStatus === "pending" ||
          pickupStatus === "confirmed") &&
        (reportStatus !== "consolidate" ||
          isAdditionalMemberActive(currentBooking)) &&
        daysDiff <= 15
      ) {
        upcomingBookings.push(currentBooking);
      } else {
        remainingBookings.push(currentBooking);
      }
    }

    setUpcomingData(upcomingBookings);
    if(upcomingBookings?.length>0){
      isActiveBooking(true)
    }else{
      isActiveBooking(false)
    }
    setRemainingData(remainingBookings);
  }, [bookings]);

  return (
    <>
      {upcomingData?.length > 0 && (
        <BookingsContainer
          bookingInfo={upcomingData}
          secondaryBtnHandler={secondaryBtnHandler}
          setPdpInfo={setPdpInfo}
          setShowPDP={setShowPDP}
          showRefundDrawer={showRefundDrawer}
          title="Active"
          viewBookingHandler={viewBookingHandler}
          type="active"
          showTitle={true}
          count={upcomingData?.length}
          setNotificationCount={setNotificationCount}
        />
      )}
      {remainingData?.length > 0 && (
        <BookingsContainer
          bookingInfo={remainingData}
          secondaryBtnHandler={secondaryBtnHandler}
          setPdpInfo={setPdpInfo}
          setShowPDP={setShowPDP}
          showRefundDrawer={showRefundDrawer}
          title="Past"
          viewBookingHandler={viewBookingHandler}
          type="past"
          showTitle={upcomingData?.length > 0}
          count={count - upcomingData?.length}
          setNotificationCount={setNotificationCount}
        />
      )}

      {/* @ts-ignore */}
      <PackageDetailsDrawer
        setShowPackageDetailsDrawer={setShowPDP}
        packageDetails={pdpInfo}
        showPackageDetailsDrawer={showPDP}
      />
    </>
  );
};

export default DisplayBookings;
