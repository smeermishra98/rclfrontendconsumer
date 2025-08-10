import { useCart } from "../../../../src/providers/cart";
import Image from "next/image";
import { Radio } from "@mui/material";
import { ripple } from "../../../../shared/utils";
import styles from "./PaymentOptions.module.css";

const PaymentOptionsAndConfirm = ({ paymentMode, setPaymentMode }) => {

  const { cartInfo, editBookingData } = useCart()

  const paymentLabelClickHandler = (e) => {
    ripple(e, 400, 'rgb(255, 255, 255, 0.5)')
    setPaymentMode(e.target.value)
  }

  const payableAmount = (cartInfo.discountedPrice + cartInfo.subscriptionAmount) - (editBookingData?.amountPaid-(editBookingData?.amount?.redcash ? editBookingData?.amount?.redcash : 0));

  //----------------Event---------------
  const offlinePaymentEvent = () => {
    window?.gtag("event", "rcl_pay_offline_click", {
      page_title: "Payment"
    });

    window?.Moengage?.track_event("rcl_pay_offline_click", {
      page_title: "Payment"
    });
  }

  const onlinePaymentEvent = () => {
    window?.gtag("event", "rcl_pay_online_click", {
      page_title: "Payment"
    });

    window?.Moengage?.track_event("rcl_pay_online_click", {
      page_title: "Payment"
    });
  }
  //----------------End Event---------------

  return payableAmount<=0 ? null : (
    <>
        <div>
          <h6 className={styles.head}>Select Payment Option</h6>

          <label
            className={styles.paymentLabel}
            style={{
              backgroundColor: paymentMode === "online" ? "#F5F5F5" : "#fff",
              border: paymentMode === "online" ? "1px solid #0E3F6C" : "1px solid #9D9FA1",
              marginTop: '20px',
            }}
            htmlFor="cart-v5-payment-online"
            onClick={(e)=>{onlinePaymentEvent(),paymentLabelClickHandler(e)}}
          >
            <Radio
              checked={paymentMode === "online"}
              onChange={() => { }}
              value={"online"}
              id="cart-v5-payment-online"
              name="payment-options"
              sx={{
                '& .MuiSvgIcon-root': {
                  fontSize: 20,
                },
                '&.Mui-checked': {
                  color: "#0E3F6C",
                },
                padding: 0,
                color: '#2F3032'
              }}
            />
            <span>Pay Online</span>
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/aaa13845-f589-4af3-a133-843399ce947b.png"
              width={140}
              height={18}
              alt="payment-icons"
            />
          </label>

          <label
            className={styles.paymentLabel}
            style={{
              backgroundColor: paymentMode === "cash" ? "#F5F5F5" : "#fff",
              border: paymentMode === "cash" ? "1px solid #0E3F6C" : "1px solid #9D9FA1",
              marginTop: '10px',
            }}
            id="cart-v5-payment-cash"
            onClick={(e)=>{offlinePaymentEvent(),paymentLabelClickHandler(e)}}
          >
            <Radio
              checked={paymentMode === "cash"}
              onChange={() => { }}
              value={"cash"}
              id="cart-v5-payment-cash"
              name="payment-options"
              sx={{
                '& .MuiSvgIcon-root': {
                  fontSize: 20,
                },
                '&.Mui-checked': {
                  color: "#0E3F6C",
                },
                padding: 0,
                color: '#2F3032'
              }}
            />
            <span>Pay by Cash/Card during sample collection</span>
          </label>
        </div>
    </>
  );
}

export default PaymentOptionsAndConfirm;