import React, { useEffect, useState, useRef } from "react";
// import Axios from "axios";
import Dialog from "@mui/material/Dialog";
import Slide from "@mui/material/Slide";
import { makeStyles } from '@mui/styles';
import { TransitionProps } from "@mui/material/transitions";
// @ts-ignore
import GiftSvg from "../../assets/svg/gift.svg";
// @ts-ignore
import GiftReceiverSvg from "../../assets/svg/gift_receiver.svg";
// @ts-ignore
import DiscountSvg from "../../assets/svg/discount.svg";
// @ts-ignore
import SuccessSvg from "../../assets/svg/success.svg";

import styles from "./giftcard.module.css";
import GiftCardTitle from "./GiftCardTitle";
import GiftInput from "./GiftInput";
// import { PrefixApi, razorKeyNumber } from "../../src/slice/PrefixApi";
// import { useVerifyUserMutation } from "../../src/services/verifyUserApi";
// @ts-ignore
import useRazorpay from "react-razorpay";
// import { useSelector } from "react-redux";

interface IProps {
  cost: string;
  clickedAmount: boolean;
  selectedAmount: string;
  setAmount: React.Dispatch<React.SetStateAction<string>>;
  setClickedAmount: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedAmount: React.Dispatch<React.SetStateAction<string>>;
}

interface DetailsProps {
  range: string;
  benefit: string;
}

interface ListProps {
  title: string;
  listItems: string[];
}

type Receipient = {
  name: string;
  phone: string;
  email: string;
};

const GiftAmountOption: React.FC<IProps> = ({
  cost,
  clickedAmount,
  setAmount,
  setClickedAmount,
  setSelectedAmount,
  selectedAmount,
}) => {
  return (
    <div
      className={styles["giftCard__amount--option"]}
      style={{
        background:
          cost === selectedAmount && clickedAmount
            ? "linear-gradient(252.87deg, #FFFFFF -25.21%, #DBF5F9 100%)"
            : "",
        border:
          cost === selectedAmount && clickedAmount ? "1px solid #659AC9" : "",
      }}
      onClick={() => {
        setAmount((previousAmount) => {
          const total = +previousAmount + +cost;
          // max limit for gift card = 10,000
          if (total > 10000) {
            return "10000";
          }
          return (+previousAmount + +cost).toString();
        });
        setClickedAmount(true);
        setSelectedAmount(cost);
      }}
    >
      <p
        style={{
          fontWeight: cost === selectedAmount && clickedAmount ? "600" : "",
        }}
      >
        + ₹{cost}
      </p>
    </div>
  );
};

const GiftDetailOption: React.FC<DetailsProps> = ({ range, benefit }) => {
  return (
    <div className={styles["giftCard__details--option"]}>
      <div className={styles["giftCard__details--img"]}>
        <DiscountSvg style={{ width: "100%", height: "50%", color: '#130F26' }} />
      </div>
      <p className={styles["giftCard__details--range"]}>{range}</p>
      <p className={styles["giftCard__details--benefit"]}>{benefit}</p>
    </div>
  );
};

const GiftListAndItems: React.FC<ListProps> = ({ title, listItems }) => {
  return (
    <div className={styles.giftCard__list}>
      <p>{title}</p>
      <div className={styles["giftCard__list--container"]}>
        <ul>
          {listItems.map((text, index) => (
            <li key={index}>{text}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<any, any>;
  },
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const useStyles = makeStyles(() => ({
  dialogPaper: {
    overflowY: "visible",
    // [theme.breakpoints.up("md")]: {
    //   marginLeft: "14px",
    // },
  },
}));

const GiftCard: React.FC = () => {
  // @ts-ignore
  const classes = useStyles();

  const divRef = useRef<HTMLDivElement>(null);

  const [amount, setAmount] = useState<string>(""); // holding the total gift card value
  const [selectedAmount, setSelectedAmount] = useState<string>(""); // holding the value of the current option that user selected from "Choose from"
  const [clickedAmount, setClickedAmount] = useState<boolean>(false); // checking if the user event clicked on the "Choose from" options
  const [receipient, setReceipient] = useState<Receipient>({
    // storing the receipient details
    name: "",
    phone: "",
    email: "",
  });
  const [errors, setErrors] = useState({
    amount: "",
    name: "",
    phone: "",
    email: "",
  });
  const [successModal, setSuccessModal] = useState<boolean>(false);
  // const { useProfile } = useSelector((state: any) => state.loginPageSlice);

  // const [verifyUser] = useVerifyUserMutation();

  const howToUse = [
    "Visit www.redcliffelabs.com or App",
    "Add the individual test/package in your cart",
    "Click on 'Add payment method', select Gift Card and enter your unique Gift Card Code",
    "The Gift Card amount will get deducted from the final price",
  ];

  const termsAndConditions = [
    "This Gift Card is valid only for booking individual test/package on www.redcliffelabs.com or App",
    "A user will receive this Digital Gift Card on the given email address",
    "This Gift Card can be used as payment for any services listed on www.redcliffelabs.com or App. Balance is shown and is available for future payments",
    "This Gift Card cannot be clubbed with any other ongoing discount/cashback/promotion",
    "Two or more Gift Cards cannot be clubbed together to make a transaction",
    "This Gift Card cannot be exchanged for Cash or Cheque",
    "This Gift Card cannot be cancelled, refunded or returned",
    "This Gift Card in non-refundable",
    "In addition to the above, this Gift Card is also subject to the Terms of Use sent to the user through email",
  ];


  //handel click
  // const handlePayment = async (params: any) => {
  //   let error = false;

  //   if (+amount < 500) {
  //     error = true;
  //     setErrors((prev) => {
  //       return { ...prev, amount: "Please enter a minimum value of 500" };
  //     });
  //   } else {
  //     setErrors((prev) => {
  //       return { ...prev, amount: "" };
  //     });
  //   }

  //   if (!receipient.name) {
  //     error = true;
  //     setErrors((prev) => {
  //       return { ...prev, name: "Please enter the name of the receipient" };
  //     });
  //   } else {
  //     setErrors((prev) => {
  //       return { ...prev, name: "" };
  //     });
  //   }

  //   const phoneRegex = /^[6-9]\d{9}$/;

  //   if (!phoneRegex.test(receipient.phone.trim())) {
  //     error = true;
  //     setErrors((prev) => {
  //       return {
  //         ...prev,
  //         phone: "Please enter a valid phone number",
  //       };
  //     });
  //   } else {
  //     setErrors((prev) => {
  //       return { ...prev, phone: "" };
  //     });
  //   }

  //   const regex =
  //     /^(?=[A-Z0-9@.%+-]{6,254}$)[A-Z0-9.%+-]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,8}[A-Z]{2,63}$/i;

  //   if (!regex.test(receipient.email)) {
  //     error = true;
  //     setErrors((prev) => {
  //       return { ...prev, email: "Please enter a valid email address" };
  //     });
  //   } else {
  //     setErrors((prev) => {
  //       return { ...prev, email: "" };
  //     });
  //   }

  //   if (!error) {
  //     VerfiyUserPromise()
  //       .then((res: any) => {
  //         const options = {
  //           key: razorKeyNumber,
  //           amount: +amount * 100,
  //           currency: "INR",
  //           name: "Redcliffe Labs",
  //           description: "Gift card transaction",
  //           handler: function (response: any) {
  //             const body = {
  //               paymentid: response?.razorpay_payment_id,

  //               gift_card: true,
  //               uuid: res?.user_id,
  //             };
  //             // dispatch(VerfiyUser(body));
  //             verifyUser(body);
  //             paymentSuccess("Payment Successful !");
  //           },
  //           prefill: {
  //             name: receipient.name,
  //             email: receipient.email,
  //             contact: receipient.phone,
  //           },
  //           notes: {
  //             gift_card: true,
  //             uuid: res?.user_id,
  //             from_uuid: useProfile?.profile?.user_uuid,
  //           },
  //           theme: {
  //             color: "#0a406b",
  //           },
  //         };

  //         // @ts-ignore
  //         const rzp1 = new Razorpay(options);

  //         rzp1.on("payment.failed", function (response: any) {
  //           alert(response.error.reason);
  //         });

  //         rzp1.open();
  //       })
  //       .catch((error) => {
  //         // @ts-ignore
  //         rzp1.open();
  //       });
  //   } else {
  //     if (!amount) {
  //       window.scrollTo({ top: 0, behavior: 'smooth' })
  //     } else {
  //       divRef.current?.scrollIntoView({ behavior: "smooth" });
  //     }
  //   }
  // };

  useEffect(() => {
    if (+selectedAmount >= 500) {
      setErrors((prev: any) => {
        return { ...prev, amount: "" };
      });
    }
  }, [selectedAmount]);

  return (
    <div className={styles.giftCard} ref={divRef}>
      {/* GIFT CARD AMOUNT */}
      <div
        className={styles.giftCard__container}
        style={{ paddingTop: "24px" }}
      >
        <div className={styles.giftCard__amount}>
          <GiftCardTitle
            icon={<GiftSvg style={{ width: "100%", height: "50%" }} />}
            text={"Redcliffe Gift Card"}
          />
          <GiftInput
            id="amount"
            placeholder="Enter Amount"
            required
            showRupee={true}
            type="text"
            style={{ paddingLeft: "35px" }}
            value={amount}
            setValue={setAmount}
            setClickedAmount={setClickedAmount}
            error={errors.amount}
            setErrors={setErrors}
          />
          {/* {errors.amount && <p className={styles.giftCard__error}>{errors.amount}</p>} */}
          <p className={styles.gift__choose}>Add amount</p>
          <div className={styles["giftCard__amount--options"]}>
            <GiftAmountOption
              cost={"500"}
              setAmount={setAmount}
              setClickedAmount={setClickedAmount}
              clickedAmount={clickedAmount}
              setSelectedAmount={setSelectedAmount}
              selectedAmount={selectedAmount}
            />
            <GiftAmountOption
              cost={"1000"}
              setAmount={setAmount}
              setClickedAmount={setClickedAmount}
              clickedAmount={clickedAmount}
              setSelectedAmount={setSelectedAmount}
              selectedAmount={selectedAmount}
            />
            <GiftAmountOption
              cost={"2000"}
              setAmount={setAmount}
              setClickedAmount={setClickedAmount}
              clickedAmount={clickedAmount}
              setSelectedAmount={setSelectedAmount}
              selectedAmount={selectedAmount}
            />
          </div>
        </div>
      </div>
      <div className={styles.giftCard__line} />
      {/* GIFT CARD RECEIPIENT */}
      <div className={styles.giftCard__container}>
        <div className={styles.giftCard__recipient}>
          <GiftCardTitle
            icon={<GiftReceiverSvg style={{ width: "100%", height: "60%" }} />}
            text={"Recipient Details"}
          />
          <div className={styles["giftCard__recipient--details"]}>
            <GiftInput
              id="name"
              placeholder="Name"
              type="text"
              required
              showRupee={false}
              value={receipient.name}
              setValue={setReceipient}
              error={errors.name}
              setErrors={setErrors}
            />
            <GiftInput
              id="phone"
              placeholder="Phone number"
              type="text"
              required
              showRupee={false}
              value={receipient.phone}
              setValue={setReceipient}
              error={errors.phone}
              setErrors={setErrors}
            />
            <GiftInput
              id="email"
              placeholder="Email Id"
              type="email"
              required
              showRupee={false}
              value={receipient.email}
              setValue={setReceipient}
              error={errors.email}
              setErrors={setErrors}
            />
          </div>
        </div>
      </div>
      <div className={styles.giftCard__line} />
      {/* GIFT  CARD DETAILS */}
      <div className={styles.giftCard__container}>
        <div className={styles.giftCard__details}>
          <p>Pay Less, Get More Value </p>
          <div className={styles["giftCard__details--options"]}>
            <GiftDetailOption range="₹500 - ₹1,999" benefit="10% more value" />
            <GiftDetailOption
              range="₹2,000 - ₹4,999"
              benefit="20% more value"
            />
            <GiftDetailOption range="₹5,000 & above" benefit="25% more value" />
          </div>
        </div>
      </div>

      {/* GIFT CARD - HOW TO USE */}
      <div className={styles.giftCard__container}>
        <GiftListAndItems
          title="How To Redeem This Gift Card"
          listItems={howToUse}
        />
      </div>

      <div
        className={styles.giftCard__container}
        style={{ marginBottom: "20px" }}
      >
        <GiftListAndItems
          title="Terms And Conditions"
          listItems={termsAndConditions}
        />
      </div>

      {/* BUY GIFT CARD BUTTON STICKED TO THE BOTTOM */}
      <div className={styles.giftCard__buy}>
        <div
          className={styles.giftCard__container}
          style={{ height: "100%", paddingTop: "6px", paddingBottom: "6px", opacity:'0.5', pointerEvents: 'none' }}
        >
          <button type="button">
            Buy Gift Card
          </button>
        </div>
      </div>
      <Dialog
        open={successModal}
        TransitionComponent={Transition}
        keepMounted
        onClose={() => {
          setSuccessModal(false);
          setClickedAmount(false);
          setAmount("");
          setReceipient({
            name: "",
            email: "",
            phone: "",
          });
        }}
        aria-describedby="alert-dialog-slide-description"
        fullWidth
        classes={{ paper: classes.dialogPaper }}
      >
        <div className={styles["payment__success-img"]}>
          <SuccessSvg style={{ width: "100%", height: "100%" }} />
        </div>
        <div className={styles.payment__success}>
          <div className={styles["payment__success--msg"]}>
            <p>Payment Successful</p>
            <p>Details will be sent to the recipient&#39;s WhatsApp</p>
          </div>
          <p className={styles["payment__success--txt"]}>Gift Card Worth</p>
          <p className={styles["payment__success--amount"]}>₹{amount}</p>
          <div className={styles["payment__success--receiver"]}>
            <p>Sent To</p>
            <p>{receipient.name}</p>
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default GiftCard;
