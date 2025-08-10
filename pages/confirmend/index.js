// import { style } from '@mui/system';
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
// import styles from "./Confirmend.modile.css";
import * as styles from "./Confirmed.module.css";
// import "./.css";
import Link from 'next/link';
import {
    AiFillYoutube, AiOutlineInstagram,
    AiOutlineTwitter
} from "react-icons/ai";
import { MdContentCopy } from "react-icons/md";
import { RiWhatsappFill } from "react-icons/ri";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
// import { FaShare } from "react-icons/fa";
import Image from "next/legacy/image";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { Modal } from "react-responsive-modal";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { getCityData } from "../../src/slice/BookingSlice";
import { getFamilyCartData } from "../../src/slice/CartPageSlice";
import { generateLead } from "../../src/slice/HomePageSlice";
import { useDeviceType } from "../../customHooks";

const Confirmed = () => {
  const deviceType = useDeviceType();
  const dispatch = useDispatch();
  const router = useRouter();
  const [optIn, setOptIn] = useState(false);
  const [bookingID, setbookingID] = useState();
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [number, setNumber] = useState("");
  const [errorNum, setErrorNum] = useState("");
  const [open2, setOpen2] = useState(false)
  
  const onOpenModal2 = () => setOpen2(true)
  const onCloseModal2 = () => setOpen2(false)

  const handleNumber = (e) => {
    setNumber(e.target.value);
    setErrorNum("");

    let phoneno = /^\d{10}$/;
    if (e.target.value == "") {
      setErrorNum("");
    } else if (!e.target.value.match(phoneno) || parseInt(number[0]) < 6) {
      setErrorNum("Enter a valid number");
    } else {
      setErrorNum("");
    }
  };

  const handleLeadGenerateSubmit = (e) => {
    e.preventDefault();
    const data = {
      body: {
        phone_no: number,
        source: (deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web"),
        optin: optIn,
        url: `https://redcliffelabs.com${router.asPath}`,
      },
    };
    dispatch(generateLead(data));
    setNumber("");
    handleClose();
    onOpenModal2()
  };

  const notify = () => {
    toast.success('Copied the link to clipboard', {
      position: "bottom-center",
      autoClose: 4000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });

  }

  const citySel = useSelector((state) => state.city.citySelect);


  useEffect(() => {
    let bookingID = localStorage.getItem("bookingid");
    setbookingID(bookingID);
    const user = JSON.parse(localStorage?.getItem("user"));
    dispatch(getCityData())
    const data = {
      token: user?.token,
      city: citySel == undefined ? "" : citySel,
    };

    dispatch(getFamilyCartData(data))
  }, []);
  return (
    <>
      <Header />

      <div className={styles.container}>
        <div className={styles.subContainer}>
          <div className={styles.tkImg}>
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/e647b69b-337a-47f7-bf87-e4d64cf70804.svg"
              alt="ThankYou Image"
              width={150}
              height={100}
            />
          </div>
        </div>

        <div className={styles.nav}>
          <div className={styles.Summision}>
            <p>&quot;Thank you For your submission!</p>
            <p>
              {" "}
              One of our health advisors will get in touch with you shortly.
              &quot;
            </p>
          </div>
          <span className={styles.bookingid}>
            Booking ID : {bookingID}
            <MdContentCopy
              onClick={() => {
                navigator.clipboard.writeText(bookingID)
                notify()
              }}
            />
          </span>

          <div className={styles.btnorders}>
            <Link href="dashboard/orders" passHref >
              <button style={{cursor:"pointer"}} >Check My Orders</button>
            </Link>
          </div>

          <div className={styles.icon}>
            <div className={styles.tkDes_socialIcons}>
              <p>Follow us on</p>

              <div className={styles.socialIcons_box}>
                <div className={styles.iconContainerbox}>
                  {/* <AiOutlineInstagram /> */}
                  <Link
                    target="_blank"
                    href="https://www.instagram.com/redcliffelabs/"
                    className="followUs__link"
                    passHref
                  >
                    <AiOutlineInstagram />
                  </Link>
                </div>
                <div className={styles.iconContainerbox}>
                  <Link
                    target="_blank"
                    href="https://www.facebook.com/RedcliffeLabs/"
                    className="followUs__link"
                    passHref
                  >
                    <FaFacebookF />
                  </Link>

                </div>
                <div className={styles.iconContainerbox}>
                  <Link
                    passHref
                    target="_blank"
                    href="https://twitter.com/redcliffelab"
                    className="followUs__link"
                  >
                    <AiOutlineTwitter />
                  </Link>
                </div>
                <div className={styles.iconContainerbox}>
                  <Link
                    target="_blank"
                    href="https://www.linkedin.com/company/redcliffe-labs/"
                    className="followUs__link"
                    passHref
                  >
                    <FaLinkedinIn />
                  </Link>
                </div>
                <div className={styles.iconContainerbox}>
                  <Link
                    target="_blank"
                    href="https://www.youtube.com/c/RedcliffeLabs"
                    className="followUs__link"
                    passHref
                  >
                    <AiFillYoutube />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.tkDes_apps}>
            <p>The Redcliffe labs app is available for iOS and Android</p>
            <div className={styles.appsContainer}>
              <div className={styles.appsContainer2}>
                <Link
                  passHref
                  target="_blank"
                  href="https://play.google.com/store/apps/details?id=com.redcliffelabs&showAllReviews=true">
                  <Image
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/2d9761b1-3062-4375-8f00-da28a1e23126.png"
                    alt="playstore image"
                    width={140}
                    height={70}
                  // style={{ marginRight: "2px" }}
                  />
                </Link>
              </div>
              <div className={styles.appsContainer3}>
                <Link
                  passHref
                  target="_blank"
                  href="https://apps.apple.com/in/app/redcliffe-labs/id1602990503">
                  <Image
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/0f959dad-f102-4504-ab09-5cd9b4572ba9.png"
                    alt="appstore image"
                    width={140}
                    height={50}
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.tkOpt}>
          <div className={styles.tkOpt_box}>
            <div className={styles.tkOpt_imgBox}>
              <Image
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/97010cf3-e46f-4744-90cc-d26593aba1e2.svg"
                alt="signup image"
                width={100}
                height={100}
              />
            </div>
            <p>Exclusive sign-up offer</p>
          </div>
          <div className={styles.tkOpt_box}>
            <div className={styles.tkOpt_imgBox}>
              <Image
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/e2bdad05-733b-4122-87ae-238805bff1c6.svg"
                alt="upload image"
                width={100}
                height={100}
              />
            </div>
            <p>Upload Prescription</p>
          </div>
          <div className={styles.tkOpt_box}>
            <div className={styles.tkOpt_imgBox}>
              <Image
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/f99586ff-83c0-4889-bd77-1b4f072441ec.svg"
                alt="getdr image"
                width={100}
                height={100}
              />
            </div>
            <p>Get Dr Consultation</p>
          </div>
        </div>
        <div className={styles.tkCallback}>
          <div className={styles.tkCallback_text}>
            For any queries related to your booking please{" "}
            <a href="tel:8988988787">Contact Us</a> or
          </div>
          <div className={styles.btnback}>
            <button style={{cursor:"pointer"}} onClick={handleOpen}>REQUEST A CALLBACK</button>
          </div>
        </div>
      </div>

      <Modal open={open} onClose={handleClose} center
        classNames={{
          overlay: "customOverlay",
          modal: "confirm_modal",
        }}
      >
        <div className={styles.confirmedModalDiv}>

          <div className={styles.formcallback1}>
            <h1>Get A Free Call</h1>
            <div className={styles.formcallback2}>
              <span>+91</span>
              <input
                value={number}
                onChange={handleNumber}
                type="number"
                placeholder="Enter Phone Number"
                style={{ fontSize: "20px" }}
              />
            </div>
            {errorNum ? (
              <p className={styles.error}>Enter a valid number</p>
            ) : null}
            <div className={styles.optbtn}>
              <p>
                <input
                  value={optIn}
                  onChange={(e) => {
                    setOptIn(!optIn);
                  }}
                  checked={optIn}
                  type="checkbox"
                />
                <RiWhatsappFill /> <span className={styles.optbtnText}>Opt-in for WhatsApp updates</span>
              </p>
            </div>
            <div className={styles.btnsubmit}>
              <button
                disabled={
                  errorNum ? "disabled" : ""
                }
                onClick={handleLeadGenerateSubmit}>
                Submit</button>
            </div>

          </div>

        </div>
      </Modal>

      <Modal open={open2} onClose={onCloseModal2} center  classNames={{
          overlay: 'customOverlay',
          modal: `${styles.modal}`,
          
        }}   

        >
            <div className={styles.message}>
                    <p className={styles.leadMessage}>
                    We have received your information. We shall call you in few minutes to confirm the details. For any queries please call us at <a href="tel:+91-898 898 8787" style={{color: "#0000ff"}}>898 898 8787</a>  - Team Redcliffe Labs
                    </p>
            </div>     
        </Modal>

      <ToastContainer
        position="bottom-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />

      <Footer />
    </>
  );
};

export default Confirmed;
