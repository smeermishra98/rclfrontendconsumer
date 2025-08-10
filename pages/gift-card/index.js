import Axios from "axios";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import useRazorpay from "react-razorpay";
import { useDispatch, useSelector } from "react-redux";
import Header from "../../components/Header";
import MobileTitleBar from "../../components/mobileTitleBar/mobileTitleBar";
import GiftCard from "../../components/GiftCard";
import * as styles from "../../pages/gift-card/giftcard.module.css";
import { useVerifyUserMutation } from "../../src/services/verifyUserApi";
import { PrefixApi, razorKeyNumber } from "../../src/slice/PrefixApi";

const Giftcard = (props) => {
  const dispatch = useDispatch();
  const [giftAmount, setGiftAmount] = useState("");
  const [amountError, setAmoutnError] = useState("");
  const Razorpay = useRazorpay();
  const [name, setuserName] = useState("");
  const [nameError, setNameEror] = useState("");
  const [disable, setDisable] = useState(true);
  const [phone, setphone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [successMsg, setSuccss] = useState("");
  const [email, setEmail] = useState("");
  const [emailError, seEmailError] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const setGiftPrice = (price) => {
    setGiftAmount(price);
  };
  const userDetails = useSelector((state) => state.loginPageSlice);

  useEffect(() => {
    if (userDetails?.useProfile?.profile?.fullname) {
      setuserName(userDetails?.useProfile?.profile?.fullname);
      setphone(userDetails?.useProfile?.profile?.phonenumber);
      setEmail(userDetails?.useProfile?.profile?.email);
    } else {
      setuserName("");
      setphone("");
      setEmail("");
    }
  }, [userDetails]);

  const validateEmail = (val) => {
    const regex = /^(?=[A-Z0-9@.%+-]{6,254}$)[A-Z0-9.%+-]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,8}[A-Z]{2,63}$/i;
    if (val == "") {
      seEmailError("");
    } else if (!regex.test(val)) {
      seEmailError("Enter a Valid Email");
    } else {
      seEmailError("");
    }
  };

  const [verifyUser] = useVerifyUserMutation();

  ////////NAME
  const handelUsername = (e) => {
    setuserName(e.target.value);

    const characterRegex = /^([A-Za-z]+[ ]?)+$/;
    setNameEror("");
    if (!e.target.value.match(characterRegex)) {
      setNameEror("Invalid username");
    }
    if (e.target.value == "") {
      setNameEror("");
    }
  };

  //phone
  const handelPhone = (e) => {
    setphone(e.target.value);
    setPhoneError("");
  };

  ////EMAIL
  const handelemail = (e) => {
    setEmail(e.target.value);
    validateEmail(e.target.value);
  };

  const validatePhoneNumber = () => {
    let phoneno = /^\d{10}$/;
    if (!phone.match(phoneno) || parseInt(phone[0]) < 6 || phone.length < 10) {
      setPhoneError("Enter a valid number");

    } else {
      setPhoneError("");

    }
  };

  //handel promise
  const VerfiyUserPromise = () => {
    const body = {
      phonenumber: phone,
      email: email,
      fullname: name,
    };

    return new Promise((resolve, reject) => {
      Axios.post(`${PrefixApi}panel/user-from-phone-email/`, body)
        .then((response) => {
          resolve(response.data);
        })
        .catch((error) => {
          alert(JSON.stringify(error.response));
          // window.alert("A booking is already done with this number for same collection date.")
        });
    });
  };
  //
  const paymentSuccess = (str) => {
    setSuccss(str);
    setTimeout(() => {
      setSuccss("");
    }, 2000);
  };
  //handel click
  const handlePayment = async (params) => {
    // const order = await createOrder(params); //  Create order on your backend
    VerfiyUserPromise()
      .then((res) => {
        const options = {
          // key: "rzp_live_sDovuuBgCu9dw3", // Enter the Key ID generated from the Dashboard
          key: razorKeyNumber,
          amount: giftAmount * 100, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
          currency: "INR",
          name: "Redcliffe Labs",
          description: "Gift card transaction",
          // image:
          //   "https://staticcdn.redcliffelabs.com/media/gallary-file/None/a0f82e2b-5cee-4694-a972-2514e9bd3694.svg",
          //This is a sample Order ID. Pass the `id` obtained in the response of createOrder().
          handler: function(response) {

            const body = {
              paymentid: response?.razorpay_payment_id,

              gift_card: true,
              uuid: res?.user_id,
            };
            // dispatch(VerfiyUser(body));
            verifyUser(body);
            paymentSuccess("Payment Successful !");
          },
          prefill: {
            name,
            email,
            contact: phone, 
          },
          notes: {
            gift_card: true,
            uuid: res?.user_id,
          },
          theme: {
            color: "#0a406b",
          },
          // callback_url : `${Prefix.api}/payment/order_payment_link_status/`,
        };

        const rzp1 = new Razorpay(options);

        rzp1.on("payment.failed", function(response) {
          // alert(response.error.code);
          // alert(response.error.description);
          // alert(response.error.source);
          // alert(response.error.step);
          alert(response.error.reason);
          // alert(response.error.metadata.order_id);
          // alert(response.error.metadata.payment_id);
        });

        rzp1.open();
      })
      .catch((error) => {
        rzp1.open();

      });
  };

  ///handel amount

  const handelVerfiyUser = (e) => {
    e.preventDefault();

    setEmail("");
    setuserName("");
    setphone("");
    setGiftAmount("");
    handlePayment();
  };

  const handelAmount = (e) => {
    setGiftAmount(e.target.value);
    if (e.target.value == "") {
      setAmoutnError("Please enter amount");
    } else if (e.target.value < 500) {
      setAmoutnError("Minimum amount is  ₹500");
    } else {
      setAmoutnError("");
    }
  };

  ///
  useEffect(() => {
    if (
      name == "" ||
      email == "" ||
      phone == "" ||
      phone?.length !== 10 ||
      amountError != "" ||
      giftAmount == "" ||
      phoneError != "" ||
      emailError != ""
    ) {
      setDisable(true);

    } else {
      setDisable(false);

    }
  }, [name, phone, email, amountError, giftAmount, phoneError, emailError]);

  useEffect(() => {
    if(window.screen.width < 768) {
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }
  }, [])

  const router = useRouter();

  return (
    <section className={styles.giftCard}>
      {!isMobile && <Header />}
      <div className={styles.giftCard__container}>
        <MobileTitleBar onBack={() => router.back()} title="My Gift Cards" style={{ marginBottom: '0' }} />
        <GiftCard />
      </div>
    </section>
  )


  // return (
  //   <div className={styles.giftcard}>
  //     <Head>
  //       <title>
  //         Gift Cards: Get Gift Cards & Coupons with Special Discounted Price -
  //         Redcliffe labs
  //       </title>
  //       <meta
  //         name="description"
  //         content="While getting your major health checkups with Redcliffe Labs, avail major gift cards & coupons with special discounted price."
  //       />
  //     </Head>

  //     <Header />

  //     <div className={styles.giftCard_content}>
  //       {/* <Navigation /> */}
  //       <div className={styles.giftbackground}>
  //         <img
  //           src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/72c77576-0fdd-4eca-9689-187c03554e66.png"
  //           alt="gift"
  //           className={styles.giftCard_content}
  //         />
  //       </div>
  //       <div className={styles.newGiftDiv}>
  //         <div className={styles.giftInfo}>
  //           <div className={styles.gift_top}>
  //             <h3>ENTER DETAILS </h3>
  //             {/* <h5>
  //             Gift Card Balance: <span style={{ color: "#31CCB0" }}>₹0.00</span>
  //           </h5> */}
  //           </div>
  //           <div className={styles.horLine} />
  //           <div>
  //             <div className={styles.choose1}>Choose An Amount*</div>
  //             <div className={styles.Giftcard2priceBox}>
  //               {/* <span> ₹1000</span>
  //               <span> ₹1000</span>
  //               <span> ₹1000</span>
  //               <span> ₹1000</span>
  //               <span> Other</span> */}

  //               <span
  //                 className={giftAmount == 500 ? styles.activeLink : ""}
  //                 onClick={() => {
  //                   setGiftPrice(500), setAmoutnError("");
  //                 }}
  //               >
  //                 {" "}
  //                 ₹500
  //               </span>
  //               <span
  //                 className={giftAmount == 1000 ? styles.activeLink : ""}
  //                 onClick={() => {
  //                   setGiftPrice(1000), setAmoutnError("");
  //                 }}
  //               >
  //                 {" "}
  //                 ₹1000{" "}
  //               </span>
  //               <span
  //                 className={giftAmount == 2000 ? styles.activeLink : ""}
  //                 onClick={() => {
  //                   setGiftPrice(2000), setAmoutnError("");
  //                 }}
  //               >
  //                 {" "}
  //                 ₹2000
  //               </span>
  //               <span
  //                 className={giftAmount == 5000 ? styles.activeLink : ""}
  //                 onClick={() => {
  //                   setGiftPrice(5000), setAmoutnError("");
  //                 }}
  //               >
  //                 ₹5000{" "}
  //               </span>
  //               <span
  //                 className={giftAmount == 10000 ? styles.activeLink : ""}
  //                 onClick={() => {
  //                   setGiftPrice(10000), setAmoutnError("");
  //                 }}
  //               >
  //                 {" "}
  //                 ₹10000{" "}
  //               </span>
  //               <div className={styles.inputPrice4}>
  //                 <div
  //                   className={styles.inputPrice}
  //                   style={{ color: "#000", fontWeight: "700" }}
  //                 >
  //                   {" "}
  //                   ₹
  //                   <input
  //                     className={styles.giftInput}
  //                     placeholder="Other"
  //                     type="number"
  //                     value={giftAmount}
  //                     onChange={handelAmount}
  //                     style={{ fontWeight: "700", color: "black" }}
  //                   />
  //                 </div>

  //                 <small style={{ color: "red", fontSize: "12px" }}>
  //                   {amountError}
  //                 </small>
  //               </div>
  //             </div>
  //             <div className={styles.horLine1} />
  //             <div className={styles.chooseRecipientDetais}>
  //               Recipient Details*
  //             </div>
  //             <div className={styles.gift_bottom}>
  //               <div className={styles.priceDistribution}>
  //                 <div className={styles.priceFomr}>
  //                   <div className={styles.priceBox}>
  //                     <form
  //                       className={styles.giftCardForm}
  //                       onSubmit={handelVerfiyUser}
  //                     >
  //                       <div className={styles.Gridcard2Inputbox}>
  //                         <input
  //                           type="text"
  //                           placeholder="Name"
  //                           onChange={handelUsername}
  //                           value={name}
  //                           required
  //                           className={styles.mobileInput}
  //                         />
  //                         <p
  //                           style={{
  //                             color: "red",
  //                             fontSize: "12px",
  //                             marginLeft: "2px",
  //                           }}
  //                         >
  //                           {nameError}
  //                         </p>
  //                       </div>

  //                       <div className={styles.Gridcard2Inputbox1}>
  //                         <input
  //                           type="text"
  //                           placeholder="Phone Number"
  //                           required
  //                           value={phone}
  //                           onChange={handelPhone}
  //                           onBlur={validatePhoneNumber}
  //                           className={styles.mobileInput}
  //                         />
  //                         <p
  //                           style={{
  //                             color: "red",
  //                             fontSize: "12px",
  //                             marginLeft: "2px",
  //                           }}
  //                         >
  //                           {phoneError}
  //                         </p>
  //                       </div>
  //                       <div className={styles.Gridcard2Inputbox2}>
  //                         <input
  //                           type="email"
  //                           placeholder="Enter Email ID"
  //                           required
  //                           className={styles.mobileInput}
  //                           value={email}
  //                           onChange={handelemail}
  //                         />
  //                         <p style={{ color: "red", fontSize: "12px" }}>
  //                           {emailError}
  //                         </p>
  //                       </div>
  //                       <button
  //                         disabled={disable ? "disabled" : ""}
  //                         className={disable ? "disabled" : ""}
  //                         type="submit"
  //                       >
  //                         {" "}
  //                         BUY GIFT CARD{" "}
  //                       </button>
  //                     </form>
  //                     <p className="font_2ren success">{successMsg}</p>
  //                   </div>

  //                   <div className={styles.verLine} />

  //                   <div className={styles.rightFomr1}>
  //                     <div className={styles.rightForm2}>
  //                       <span>Get Exciting Cashback Offers</span>
  //                     </div>

  //                     <div className={styles.rightForm_388}>
  //                       <p>
  //                         ₹500 - ₹1999 - <span>10% Cashback</span>
  //                       </p>
  //                     </div>
  //                     <div className={styles.rightForm_388}>
  //                       <p>
  //                         ₹2000 - ₹4999 - <span>20% Cashback</span>
  //                       </p>
  //                     </div>
  //                     <div className={styles.rightForm_388}>
  //                       <p>
  //                         ₹5000 & Above - <span>25% Cashback</span>
  //                       </p>
  //                     </div>
  //                     <div></div>

  //                     <div className={styles.rightForm344}>
  //                       <p>
  //                         Valid till 6 months of purchase date
  //                         <span> </span>
  //                       </p>
  //                     </div>
  //                   </div>
  //                 </div>
  //               </div>
  //             </div>
  //           </div>
  //         </div>
  //         {/* <div className="text_content priceDetailsDiv">
  //           <p style={{ fontWeight: "500" }}>
  //             All Gift Cards Qualify For A Cashback Of 10% To 25%
  //           </p>
  //           <p>Gift card of &#8377;500 - &#8377;1999 : 10% Cashback </p>
  //           <p>Gift card of &#8377;2000 - &#8377;4999 : 20% Cashback</p>
  //           <p> Gift card of &#8377;5000 & Above : 25% Cashback </p>

  //           <p>
  //             Expires on: 6 months from the date of purchase if not used with in
  //             6 months.
  //           </p>
  //         </div> */}
  //       </div>

  //       <div className={styles.rightFomr1Mobile}>
  //         <div className={styles.rightForm2Mobile}>
  //           <span>Get Exciting Cashback Offers</span>
  //         </div>

  //         <div className={styles.rightForm3Mobile}>
  //           <p>
  //             ₹500 - ₹1999 - <span>10% Cashback</span>
  //           </p>
  //         </div>
  //         <div className={styles.rightForm3Mobile}>
  //           <p>
  //             ₹2000 - ₹4999 - <span>20% Cashback</span>
  //           </p>
  //         </div>
  //         <div className={styles.rightForm3Mobile}>
  //           <p>
  //             ₹5000 & Above - <span>25% Cashback</span>
  //           </p>
  //         </div>

  //         <div className={styles.rightForm3Mobile44}>
  //           <p>
  //             Valid till 6 months of purchase date
  //             <span> </span>
  //           </p>
  //         </div>
  //       </div>

  //       {/* <div className="text_content deskNoMobYO ">
  //         <p style={{ fontWeight: "500" }}>
  //           All Gift Cards Qualify For A Cashback Of 10% To 25%
  //         </p>
  //         <p>Gift card of &#8377;500 - &#8377;1999 : 10% Cashback </p>
  //         <p>Gift card of &#8377;2000 - &#8377;4999 : 20% Cashback</p>
  //         <p> Gift card of &#8377;5000 & Above : 25% Cashback </p>

  //         <p>
  //           Expires on: 6 months from the date of purchase if not used with in 6
  //           months.
  //         </p>
  //       </div> */}

  //       <div className={styles.text_content}>
  //         <h4 style={{ margin: "1rem 0" }}>How To Redeem This Gift Card</h4>
  //         <p>
  //           <span> ✓ </span>Visit www.redcliffelabs.com or App
  //         </p>
  //         <p>
  //           {" "}
  //           <span> ✓ </span> Add the individual test/package in your cart{" "}
  //         </p>
  //         <p>
  //           <span> ✓ </span> Click on &lsquo;Add payment method&lsquo;, select
  //           Gift Card and enter your unique Gift Card Code
  //         </p>
  //         <p>
  //           {" "}
  //           <span> ✓ </span>The Gift Card amount will get deducted from the
  //           final price
  //         </p>
  //       </div>

  //       <div className={`${styles.text_content} ${styles.TandC}`}>
  //         <h4 style={{ margin: "1rem 0" }}>Terms And Conditions</h4>
  //         <p>
  //           - This Gift Card is valid only for booking individual test/package
  //           on www.redcliffelabs.com or App
  //         </p>
  //         {/* <p>- Valid only on total cart worth ₹500 or more.</p> */}
  //         <p>
  //           {" "}
  //           - A user will receive this Digital Gift Card on the given email
  //           address.{" "}
  //         </p>
  //         <p>
  //           - This Gift Card can be used as payment for any services listed on
  //           www.redcliffelabs.com or App. Balance is shown and is available for
  //           future payments
  //         </p>
  //         <p>
  //           - This Gift Card cannot be clubbed with any other ongoing
  //           discount/cashback/promotion
  //         </p>
  //         <p>
  //           {" "}
  //           - Two or more Gift Cards cannot be clubbed together to make a
  //           transaction.{" "}
  //         </p>

  //         <p>- This Gift Card cannot be exchanged for Cash or Cheque.</p>
  //         <p> - This Gift Card cannot be cancelled, refunded or returned. </p>
  //         <p> - This Gift Card in non-refundable.</p>
  //         <p>
  //           - In addition to the above, this Gift Card is also subject to the
  //           Terms of Use sent to the user through email
  //         </p>
  //       </div>
  //     </div>
  //     <Footer />
  //   </div>
  // );
};

export default Giftcard;
