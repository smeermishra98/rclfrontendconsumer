import AppLayout from "../../layout/appLayout";
import style from "./index.module.css";
import CancelledOrder from "../../components/bookingVerifyCancelledOrder/cancelledOrder";
import React, { useEffect, useState } from 'react';
import { razorKeyNumber } from '../../src/slice/PrefixApi';
import { PrefixApi } from "../../src/slice/PrefixApi";
import useRazorpay from "react-razorpay";

const Pay = ({ bookingData, id }) => {
  const [razorPayLoading, setRazorpayLoading] = useState(false);
  const Razorpay = useRazorpay();
  const bookingDetails = bookingData;
  const [razorpayResp, setRazorpayResp] = useState(null);

  const getOrderId = async () => {
    if (bookingDetails?.pk && id && !razorpayResp) {
      const razorpayResp = await fetch(`${process.env.API_URL}/api/v1/communication/bookingverification/${id}/pay/`)
      if (razorpayResp.status >= 200 && razorpayResp.status <= 299)
        return razorpayResp.json();
    }
    return null;
  }

  const payViaRazorpay = async () => {
    let orderId;
    if (!razorpayResp) {
      setRazorpayLoading(true);
      const resp = await getOrderId();
      if (resp?.id) {
        orderId = resp.id;
        setRazorpayResp(resp);
      } else {
        alert("Payment initiation failed. Please try again later.");
      }
      setRazorpayLoading(false);
    } else {
      orderId = razorpayResp.id;
    }
    if (orderId) {
      setRazorpayLoading(true);
      var options = {
        // key: razorKey,
        key: razorKeyNumber,
        order_id: orderId,
        image:
          "https://staticcdn.redcliffelabs.com/media/gallary-file/None/965cb1f6-bbce-435f-bd1f-b665e0116e91.webp",
        currency: "INR",
        amount: bookingDetails.amount.receivable_amount * 100,
        currency: "INR",
        name: "Redcliffe Labs",
        description: `Credit Towards ${bookingDetails?.customer_name}`,
        prefill: {
          name: bookingDetails?.customer_name,
          email: bookingDetails?.customer_email,
          contact: bookingDetails?.customer_phonenumber,
        },
        notes: {
          bookingid: bookingDetails?.pk,
          link_type: "web",
        },
        theme: {
          color: "#0a406b",
        },
        handler: async function (res) {
          const response = await fetch(`${PrefixApi}payment/order_payment/`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              paymentid: res?.razorpay_payment_id,
              bookingid: bookingDetails?.pk,
            }),
          });
          setRazorpayLoading(false);
          window.location.reload();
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

  useEffect(() => {
    // If not cancelled, start razorpay payment in 1 second
    if (bookingDetails?.booking_status !== "cancelled" && bookingDetails?.pickup_status !== "cancelled" && bookingData?.amount?.receivable_amount > 0) {
      payViaRazorpay();
    }
  }, []);

  return (
    <AppLayout>
      {bookingData?.booking_status === "cancelled" || bookingData?.pickup_status == "cancelled" ? (
        <CancelledOrder details={bookingData} />
      ) : (
        <div className={style.bookingSummary}>
          <h1>Booking Summary</h1>

          <div className={style.bookingDiv}>
            <div className={style.bookingHeader}>
              <div className={style.bookingText}>
                <span>Booking ID</span>
                <span>{bookingData?.pk}</span>
              </div>
              <div className={style.bookingText}>
                <span>Patient</span>
                <span>{bookingData?.additional_members?.length + 1}</span>
              </div>
              <div className={style.bookingText}>
                <span>Grand Total</span>
                <span>
                  ₹{bookingData?.amount?.total_amount}
                </span>
              </div>
            </div>
            <div className={style.bookingMain}>
              <h2>Patient Information</h2>

              <div className={style.bookingMainChild}>
                <div className={style.userInfoCont}>
                  <div className={style.userName}>
                    {bookingData?.customer_name}{" "}
                    <span>
                      ({bookingData?.customer_gender}/{bookingData?.customer_age}&nbsp;yrs.)
                    </span>
                  </div>
                  <p>report time</p>
                </div>

                <div className={style.patientNameAndTests}>
                  {bookingData?.packages?.map((item, index) => {
                    return (
                      <div key={index} className={style.testCont}>
                        <h4>{item?.name}</h4>
                        <span className={style.colorBlue}>
                          {/* Report Time :{" "} */}
                          {item?.tat_time
                            ? `${item?.tat_time}`
                            : "Not Available"}{" "}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {bookingData?.additional_members
                ? bookingData?.additional_members.map((main, index) => {
                  return (
                    <div key={main?.id} className={style.bookingMainChild}>
                      <div className={style.userInfoCont}>
                        <div className={style.userName}>
                          {main.customer_name}{" "}
                          <span>
                            ({main?.customer_gender}/{main?.customer_age}&nbsp;yrs.)
                          </span>
                        </div>
                        <p>report time</p>
                      </div>
                      <div className={style.patientNameAndTests}>
                        {/* <h4>Tests</h4> */}
                        {main?.packages?.map((item, index) => {
                          return (
                            <div key={index} className={style.testCont}>
                              <h4>{item?.name}</h4>
                              <span className={style.colorBlue}>
                                {/* Report Time :{" "} */}
                                {item?.tat_time
                                  ? `${item?.tat_time}`
                                  : "Not Available"}{" "}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
                : null}

              <div className={style.paymentInfo}>
                <h2>Booking & Payment Information</h2>

                <div className={style.paymentDetails}>
                  <div className={style.paymentTop}>
                    <div className={style.child}>
                      <span>Address</span>
                      <span>{" "}
                        {`${bookingData?.customer_address
                          ? bookingData?.customer_address
                          : ""
                          }${bookingData?.address_line2
                            ? ", " + bookingData?.address_line2
                            : ""
                          }${bookingData?.landmark ? ", " + bookingData?.landmark : ""
                          }${bookingData?.city ? ", " + bookingData?.city : ""}${bookingData?.customer_pincode
                            ? ", " + bookingData?.customer_pincode
                            : ""
                          }`}
                      </span>
                    </div>

                    <div className={style.child}>
                      <span>Sample Collection Date</span>
                      <span>{bookingData?.collection_date}</span>
                    </div>
                    <div className={style.child}>
                      <span>Sample Collection time</span>
                      <span>
                        {bookingData?.collection_slot?.start_time1hr} -{" "}
                        {bookingData?.collection_slot?.end_time1hr}
                      </span>
                    </div>
                  </div>
                  <div className={style.orderDetails}>
                    <h4>Order Details</h4>
                    <div className={style.orderAmount}>
                      <div className={style.child}>
                        <span>Item Total</span>
                        <span>
                          ₹{bookingData?.amount?.total_amount}
                        </span>
                      </div>

                      {bookingData?.amount?.subscription_amount ?
                        <div className={style.child}>
                          <span>VIP Membership</span>
                          <span>
                            ₹{bookingData?.amount?.subscription_amount}
                          </span>
                        </div>
                        : null}

                      <div className={style.child}>
                        <span>Sample Collection Charges</span>
                        <span>
                          {bookingData?.amount?.phlebo_cost ? ("₹" + bookingData?.amount?.phlebo_cost) : "Free"}
                        </span>
                      </div>

                      {bookingData?.amount?.subscription_discount_amount ?
                        <div className={style.child}>
                          <span>VIP Discount</span>
                          <span>
                            --₹{bookingData?.amount?.subscription_discount_amount}
                          </span>
                        </div>
                        : null}

                      {bookingData?.amount?.coupon_discount ?
                        <div className={style.child}>
                          <span>Coupon Applied</span>
                          <span>
                            --&nbsp;₹{bookingData?.amount?.coupon_discount}
                          </span>
                        </div>
                        : null}

                      {bookingData?.amount?.giftcard ?
                        <div className={style.child}>
                          <span>Giftcard Applied</span>
                          <span>
                            --₹{bookingData?.amount?.giftcard}
                          </span>
                        </div>
                        : null}

                      {bookingData?.amount?.redcash ?
                        <div className={style.child}>
                          <span>Redcash Applied</span>
                          <span>
                            --₹{bookingData?.amount?.redcash}
                          </span>
                        </div>
                        : null}

                      {bookingData?.amount?.referral ?
                        <div className={style.child}>
                          <span>Referral Applied</span>
                          <span>
                            --₹{bookingData?.amount?.referral}
                          </span>
                        </div>
                        : null}

                    </div>

                    <div className={`${style.totalFinalAmount} ${style.child}`}>
                      <h4>{bookingData?.amount?.receivable_amount !== 0
                        ? "Payable Amount"
                        : " Paid Amount"}</h4>
                      <span>₹{bookingData?.amount?.receivable_amount > 0
                        ? bookingData?.amount?.receivable_amount
                        : bookingData?.amount?.total_paid_amount}</span>
                    </div>
                    {bookingData?.amount?.receivable_amount !== 0 &&
                      <div style={{maxWidth: '180px', margin: '10px auto', height: '40px'}}>
                          <button className={style.payButton__buy} type="button" onClick={payViaRazorpay}>
                            Pay Now
                          </button>
                      </div>
                    }
                  </div>
                </div>
              </div>
            </div>

            {(bookingData?.phlebo?.fullname || bookingData?.phlebo?.name) &&
              <div>
                <h2>Sample Collector Information</h2>
                <div className={style.sampleCollect}>
                  <div className={style.child}>
                    {" "}
                    <span>Sample Collector Name</span>
                    {bookingData?.phlebo?.fullname ?? bookingData?.phlebo?.name}
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      )}
    </AppLayout>
  );
}

export async function getServerSideProps(context) {
  let id = context.query.idSlug;
  let bookingData = {};

  const bookingDataRes = await fetch(`${process.env.API_URL}/api/v1/communication/bookingverification/${id}/view`)
  if (bookingDataRes.status >= 200 && bookingDataRes.status <= 299)
    bookingData = await bookingDataRes.json();

  return {
    props: {
      bookingData,
      id
    },
  }
}

export default Pay;