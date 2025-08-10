import React from 'react';
import styles from "./customer_feedback.module.css";
import { BiChevronLeft } from "react-icons/bi";
import FeedbackQuestionCard from "../../components/FeedbackQuestionCard";

const index = () => {
    // let [otpErr, setOtpErr] = useState(false);
    // let [emailOtpScreen, setEmailOtpScreen] = useState(false);
    // const [seconds, setSeconds] = useState(59);

    // useEffect(() => {
    //     let myInterval = setInterval(() => {
    //         if (seconds > 0) {
    //             setSeconds(seconds - 1);
    //         }
    //         if (seconds === 0) {
    //             setSeconds(0);
    //         }
    //     }, 1000);
    //     return () => {
    //         clearInterval(myInterval);
    //     }
    // });   

    // const handleSendVerification = () => {
    //     setEmailOtpScreen(true);
    //     setSeconds(59);
    // }
    
    return (
        <div className="container" >
            <div className={styles.topNav} >
                <BiChevronLeft />
                <span>Order Confirmed</span>
            </div>

            {/* <div className={styles.orderConfirm} >
                <div className={styles.top_orderConfirm} >
                    <img src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/8afb062a-e55a-4d99-9c88-5266be687c15.png" alt="confirm order" />
                    <span>ORDER CONFIRMED</span>
                </div>
                <div className={styles.bottom_orderConfirm} >
                    <span>Booking ID : #22222</span>
                    <span>10:00AM, 24 June 2022</span>
                    <span style={{ color: "#E5184E" }} >Payment Failed</span>
                    <span style={{ color: "#659AC9" }} >Pay Via Cash/Card on sample pickup</span>
                </div>
            </div>

            {
                !emailOtpScreen ? <>
                    <div className={styles.verifyEmailDiv} >
                        <span>Verify Your Email Address</span>
                        <p>Report will be sent on this email, We will send a verification code on this email ID</p>
                        <input type="text" placeholder='Enter your email ID' />
                        <span style={{ color: "#659AC9", cursor: "pointer" }} onClick={handleSendVerification} >Send Verification Code</span>
                    </div>
                </> : <>
                    <div className={styles.verifyEmialDivOtp}>
                        <span>Verify Your Email Address</span>
                        <p>Report will be sent on this email, We will send a verification code on this email ID</p>
                        <OtpInput isInputNum={true} containerStyle="d_flex d_JSB" numInputs={4}
                            inputStyle={`${styles.otpInput} normal_text ${otpErr == "" ? "" : "border-red"
                                }`}
                        />
                        <div className={styles.resend}><span style={{ marginRight: "1rem" }} >Resend</span> <span style={{ color: "#E5184E" }}>00:{seconds < 10 ? `0${seconds}` : seconds}</span></div>
                        <div className={styles.editEmialDiv} ><span>abe@gmail.com</span> <span style={{ color: "#659AC9", cursor: "pointer" }} onClick={() => setEmailOtpScreen(false)} >edit</span> </div>
                    </div>
                </>
            } */}

        <div className={styles.center_div}>
            <FeedbackQuestionCard />
        </div>
           

        </div>
    )
}

export default index;