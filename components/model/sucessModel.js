import React, { useRef, useState, useEffect } from "react";
import { FaRegTimesCircle } from "react-icons/fa";
import styles from "./success.module.css";
import { selectVerifyDoc } from "../../src/slice/LoginPageSlice";
import { useVerifyUserMutation } from "../../src/services/verifyUserApi";
import { useSelector, useDispatch } from "react-redux";
import Axios from "axios";
import useRazorpay from "react-razorpay";
import {
  verifyUserName,
  verifyUserNumber,
  verifyUserNumberOnBlur,
  verifyUserEmailOnBlur,
  getFormattedNumber,
} from "../../components/formValidateFunctions";
import { PrefixApi, razorKeyNumber } from "../../src/slice/PrefixApi";

export function SucessModel() {
  return (
    <div className="SuccessMsg_upload">
      <p className="font_2ren  font_bold ">
        Hi , we have received your request for test sample collection. We shall
        call you in few minutes to confirm the details. For any queries please
        call us at{" "}
        <a className="text_blue" href="tel:+91898 898 0303">
          898 898 0606
        </a>{" "}
        - Team Redcliffe Labs
      </p>
    </div>
  );
}

export function SucessModelNew() {
  return (
    <div className="SuccessMsg_upload">
      <p className="font_2ren  font_bold ">
        Hi , we have received your request for test sample collection. We shall
        call you in few minutes to confirm the details. For any queries please
        call us at{" "}
        <a className="text_blue" href="tel:+91 898 898 8787">
          {" "}
          898 898 8787
        </a>{" "}
        - Team Redcliffe Labs
      </p>
    </div>
  );
}

export const DoctorInfoModal = ({
  setOpenInfoModal,
  setModalInfo,
  modalInfo,
}) => {
  const getRedirectURL = () => {
    if (typeof window !== "undefined") {
      return document?.getElementById("redirect")?.href ?? "#";
    }
    return "#";
  };

  return (
    <div className={`${styles.newSucess} ${styles.sucess_modal}`}>
      {/**upper box */}
      <div className={`${styles.blueBg} ${styles.success_svg_width}`}>
        <div className={styles.success_svg}>
          <FaRegTimesCircle
            onClick={() => {
              setModalInfo(null);
              setOpenInfoModal(false);
            }}
            className={styles.cur_pointer}
          />
        </div>
      </div>

      {/**icon box */}

      <div className={styles.thankyou}>
        <img
          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/cb05131c-3157-4962-9b6f-c00dd4ccf75b.png"
          width="100px"
          height="80px"
        />
      </div>
      {/**Lower box */}
      <div className={`${styles.bglight} ${styles.normal_text}`}>
        <p>{modalInfo?.para1}</p>
        <p>{modalInfo?.para2}</p>
        {modalInfo?.actionTxt && (
          <a className={styles.click} href={getRedirectURL()}>
            {modalInfo?.actionTxt}
          </a>
        )}
      </div>
    </div>
  );
};

export const SuccessModel_2 = ({ pack, setSuccess }) => {
  return (
    <div className={`${styles.newSucess} d_flex flex_colmn d_AIC d_JCC  `}>
      {/**upper box */}
      <div className={`${styles.blueBg} w-100`}>
        <div className="d_flex text_white p-1 d_AIC d_JFE font_3ren w-100  ">
          <FaRegTimesCircle
            onClick={() => setSuccess(false)}
            className="cur_pointer"
          />
        </div>
      </div>

      {/**icon box */}

      <div className={styles.thankyou}>
        <img
          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/4fa4880b-5be5-406a-aeeb-8a032905513b.png"
          width="100%"
          height="80px"
        />
      </div>
      {/**Lower box */}
      <div className={`${styles.bglight}  `}>
        <p className="w_90 normal_text" style={{ lineHeight: 1.8 }}>
          Thank you for subscribing to <b>“{pack?.name}”</b>. You will also
          receive a summary of your Membership plan via email. If you have any
          queries about the subscription, please contact us.
        </p>
      </div>
    </div>
  );
};

export const UserForm = ({ pack, success, setPaymodel }) => {
  const dispatch = useDispatch();
  const [verifyUser] = useVerifyUserMutation();
  const Razorpay = useRazorpay();
  const userDetails = useSelector((state) => state.loginPageSlice);

  useEffect(() => {
    if (userDetails?.useProfile?.profile?.fullname) {
      setUserName(userDetails?.useProfile?.profile?.fullname);
      setUserNumber(userDetails?.useProfile?.profile?.phonenumber);
      setUserEmail(userDetails?.useProfile?.profile?.email);
    } else {
      setUserName("");
      setUserNumber("");
      setUserEmail("");
    }
  }, [userDetails]);
  const [userName, setUserName] = useState("");
  const [nameError, setNameError] = useState("");

  const [userNumber, setUserNumber] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const [userEmail, setUserEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const [disable, setDisable] = useState(false);

  const handelUserName = (e) => {
    const newUserName = e.target.value;
    verifyUserName(newUserName, setUserName, setNameError);
  };
  const handelPhoneChange = (e) => {
    const newNumber = e.target.value.replaceAll("-", "");
    if (newNumber.length <= 10) {
      verifyUserNumber(
        newNumber,
        setUserNumber,
        setPhoneError,
        "withoutPrefix"
      );
    } else {
      e.target.value = getFormattedNumber(userNumber);
    }
  };
  const handleEmailValidationOnBlur = (e) => {
    setUserEmail(e.target.value);
    verifyUserEmailOnBlur(userEmail, setEmailError);
  };

  const handlePhoneValidationOnBlur = () => {
    verifyUserNumberOnBlur(userNumber, setPhoneError, "withoutPrefix");
  };

  useEffect(() => {
    if (nameError !== "" || emailError !== "" || phoneError !== "") {
      setDisable(true);
    } else {
      setDisable(false);
    }
  }, [nameError, emailError, phoneError]);

  //handel promise
  const VerfiyUserPromise = () => {
    const body = {
      phonenumber: userNumber,
      email: userEmail,
      fullname: userName,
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
  ////razorPay
  const handlePayment = async (e, params) => {
    e.preventDefault();

    const sub = verifyUserEmailOnBlur(userEmail, setEmailError);
    if (sub === false) {
    } else {
      setPaymodel(false);
      // const order = await createOrder(params); //  Create order on your backend
      VerfiyUserPromise().then((res) => {
        const options = {
          // key: "rzp_live_sDovuuBgCu9dw3", // Enter the Key ID generated from the Dashboard
          key: razorKeyNumber,
          amount: parseInt(pack?.offerprice.replace(",", "")) * 100, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
          currency: "INR",
          name: "Redcliffe Labs",
          description: "Subscription transaction",
          // image:
          //   "https://staticcdn.redcliffelabs.com/media/gallary-file/None/a0f82e2b-5cee-4694-a972-2514e9bd3694.svg",
          //This is a sample Order ID. Pass the `id` obtained in the response of createOrder().
          handler: function (response) {
            const body = {
              paymentid: response?.razorpay_payment_id,
              // subscription:true,
              gift_card: true,
              uuid: res?.user_id,
              name: pack.name,
            };
            // dispatch(VerfiyUser(body));
            verifyUser(body);
            success(true);
          },
          prefill: {
            name: userName,
            email: userEmail,
            contact: userNumber,
            name: pack.name,
          },
          notes: {
            gift_card: true,
            uuid: res?.user_id,
            name: pack.name,
          },
          theme: {
            color: "#0a406b",
          },
          // callback_url : `${Prefix.api}/payment/order_payment_link_status/`,
        };

        const rzp1 = new Razorpay(options);

        rzp1.on("payment.failed", function (response) {
          // alert(response.error.code);
          // alert(response.error.description);
          // alert(response.error.source);
          // alert(response.error.step);
          alert(response.error.reason);
          // alert(response.error.metadata.order_id);
          // alert(response.error.metadata.payment_id);
        });

        rzp1.open();
      });
    }
  };
  ////////////////
  return (
    <div>
      <form onSubmit={handlePayment}>
        <div className="  p-1 mx_auto">
          <h4 className="font_3ren my-2">Buy Plan</h4>

          <div className="formInput">
            <div className={`${styles.inputdiv} normal_text d_flex flex_colmn`}>
              <label htmlFor="name " className="text_dark">
                Name
              </label>
              <input
                className={styles.input}
                placeholder="Enter Name"
                value={userName}
                required
                onChange={handelUserName}
              />
              <small className="error">{nameError}</small>
            </div>
            <div className={`${styles.inputdiv} normal_text d_flex flex_colmn`}>
              <label htmlFor="name " className="text_dark">
                Phone Number
              </label>
              <input
                className={styles.input}
                placeholder="Enter Phone Number"
                value={userNumber}
                onBlur={handlePhoneValidationOnBlur}
                onChange={handelPhoneChange}
                required
              />
              <small className="error">{phoneError}</small>
            </div>
            <div className={`${styles.inputdiv} normal_text d_flex flex_colmn`}>
              <label htmlFor="name " className="text_dark">
                Email
              </label>
              <input
                className={styles.input}
                placeholder="Enter email"
                value={userEmail}
                onChange={(e) => {
                  setUserEmail(e.target.value), setEmailError("");
                }}
                onBlur={handleEmailValidationOnBlur}
                required
              />
              <small className="error">{emailError}</small>
            </div>

            <button
              type="submit"
              disabled={disable ? "disable" : ""}
              className={
                disable
                  ? `disabled btn w-100 text_white btn-primary normal_text my-2`
                  : "btn w-100 text_white btn-primary normal_text my-2"
              }
            >
              Pay Via Razorpay
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
