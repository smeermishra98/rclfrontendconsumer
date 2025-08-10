import Head from "next/head";
import React from "react";
import { useRouter } from "next/router";
import { useCart } from "../../src/providers/cart";
import { Booking } from "../../src/providers/types";
import RedBackground from "../RedBackground";
import RedButton from "../RedButton";
import CallIcon from "../../assets/svg/call_new.svg";

import styles from "./booking.module.scss";
interface IProps {
  paymentStatus?: string;
  bookingDetails: Booking;
}

interface AmountPaidProps {
  amount: string | number;
}

const AmountPaid: React.FC<AmountPaidProps> = ({ amount }) => {
  return (
    <p>
      Amount paid <span>₹{amount}</span>
    </p>
  );
};

const MakePayment: React.FC<IProps> = ({
  paymentStatus,
  bookingDetails,
}) => {
  const { razorpayPayment } = useCart();

  const router = useRouter();

  const handlePayment = async () => {
    try {
      const paymentRes = await razorpayPayment(bookingDetails, "");
      if (paymentRes?.status === true) {
        router.replace(
          `/confirmed?bookingId=${router?.query?.bookingId}&paymentStatus=success`
        );
      }
      // console.log("paymentRes", paymentRes);
    } catch (err) {
      throw Error(err);
    }
  };
  const paidAmount = bookingDetails?.amount?.paid_amount - bookingDetails?.amount?.redcash
    
  const receivableAmount = bookingDetails?.amount?.receivable_amount;

  //--------------Event-----------------------------
  const makePaymentEvent = () => {
    window?.gtag("event", "rcl_pay_now_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });

    window?.Moengage?.track_event("rcl_pay_now_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });
  }

  return (
    <>
      <Head>
        <script src="https://checkout.razorpay.com/v1/checkout.js" async />
      </Head>
      <RedBackground>
        <div className={styles.payment}>
          <div className={styles.payment__amount}>
            {(paymentStatus === "pending" || paymentStatus === "failed") && (
              <div className={styles["payment__amount--pending"]}>
                <div style={{width:"70%"}}>
                  {paymentStatus === "failed" && <p>Payment Failed</p>}
                  <p>
                  Complete your <span>₹{receivableAmount}</span> payment now.
                  </p>
                  </div>
                  <div style={{width:"40%"}}>
                  <RedButton type="button" onClick={()=>{makePaymentEvent(),handlePayment()}}>
                    Pay Now
                  </RedButton>
                </div>
              </div>
            )}
            {paymentStatus === "success" && (
              (paidAmount !== 0) ? (
                <div className={styles["payment__amount--paid"]}>
                  {/* <AmountPaid amount={paidAmount} /> */}
                  <div>
                    <p>
                      Amount paid <span>₹{paidAmount}</span>
                    </p>
                  </div>
                  <div>
                    <p>Paid online</p>
                  </div>
                </div>
              ) : (
                <div className={styles["payment__amount--paid"]}>
                  <p>
                    Payable Amount <span>₹ 0</span>
                  </p>
                  <p>Payment Complete</p>
                </div>
              )
            )}
            {paymentStatus === "complete" && (
              <div className={styles["payment__amount--completed"]}>
                <div>
                  <p>
                    Earlier Amount <span>₹{paidAmount}</span>
                  </p>
                  <AmountPaid amount={paidAmount} />
                </div>
                <p>Paid online</p>
              </div>
            )}
            {paymentStatus === "partial" && (
              paidAmount===0 ? (
                <div className={styles["payment__amount--pending"]}>
                  <div>
                    <p>
                    Complete your <span>₹{receivableAmount}</span> payment now.
                    </p>
                  </div>
                  <div>
                    <RedButton type="button" onClick={handlePayment}>Pay Now</RedButton>
                  </div>
                </div>
              ) :(
              <div className={styles["payment__amount--partial"]}>        
                <div style={{width:"80%"}}>
                <div>
                    <p>
                     Amount paid <span>₹{paidAmount}</span>
                   </p>
                  {
                    receivableAmount > 0
                      ? <p> Complete your <span>₹{receivableAmount}</span> payment now</p>
                      : <p>Refund Amount <span>₹{Math.abs(receivableAmount)}</span></p>
                  }
                  {receivableAmount > 0
                    ? <p>Price has been updated for additional changes in the booking</p>
                    : <p>Please call our experts to initiate refund process.</p>
                  }
                </div>
                </div>
                <div style={{width:"40%"}}>
                {receivableAmount > 0
                  ? <RedButton type="button" onClick={handlePayment}>Pay Now</RedButton>
                  : <a href="tel:8988980606" className={styles.payment__call}> <CallIcon /> </a>
                }
                </div>
                </div>
            )
          )}
            {paymentStatus === "refund" && (
              <div className={styles["payment__amount--refund"]}>
                <div style={{width:"80%"}}>
                  <p>
                    Amount paid  &nbsp;
                    <span>₹{bookingDetails?.amount?.paid_amount}</span>
                  </p>
                  <p>Refund Amount  &nbsp;
                    <span>₹{Math.abs(receivableAmount)}</span>
                  </p>
                  <p>Please call our experts to initiate refund process.</p>
                </div >
                <div style={{width:"30%"}}>
                <a href="tel:8988980606" className={styles.payment__call}> <CallIcon /> </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </RedBackground>
    </>
  );
};

export default MakePayment;
