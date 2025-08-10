import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import styles from "../../pages/paymentstatus/doc.module.css";
import { useRouter } from "next/router";

const Doctor_consultation = () => {
  const router = useRouter();
  const { query } = useRouter();

  // let query_string = parts[0];
  // let email = parts[1];

  return (
    <div>
      <Header />
      <div>
        <div className={styles.logoDiv}>
          <img
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/e647b69b-337a-47f7-bf87-e4d64cf70804.svg"
            alt="logoImg"
          />
        </div>
      </div>
      <div className={styles.textThank}>
        <p>
        &quot;Payment Successfully Done!
          <br /> Thank you for choosing Redcliffe one of our health advisors
          will get in touch with you shortly&quot;
        </p>
        <h1>Booking ID : {query.razorpay_payment_link_reference_id}</h1>
      </div>

      <Footer />
    </div>
  );
};
export default Doctor_consultation;
