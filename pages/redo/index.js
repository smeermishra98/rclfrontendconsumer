import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Footer from "../../components/Footer";
import GoogleReviews from "../../components/GoogleReviews";
import Header from "../../components/Header";
import Faq from "../../components/redoFaq";
import LoginVerify from "../../components/RedoLoginVerify/LoginVerify";
import { getTestimonials } from "../../src/slice/HomePageSlice";
import styles from "./redo.module.css";
// import { useGetRedoOtpMutation } from "../../src/services/redoApi";
import RedoForm from "../../components/RedoForm/RedoForm";
import RedoThankYou from "../../components/redoThankYou/RedoThankYou";
import {
    getRedoOtp,
    getRedopackages
} from "../../src/slice/RedoSlice";

// NextJS Components

// External Assests
import { BsArrowRightCircleFill } from "react-icons/bs";
import { Modal } from "react-responsive-modal";

const ReadMore = ({ children }) => {
  const text = children;
  const [isReadMore, setIsReadMore] = useState(true);
  const toggleReadMore = () => {
    setIsReadMore(!isReadMore);
  };
  return (
    <p className={styles.text}>
      {isReadMore ? text.slice(0, 150) : text}
      <span onClick={toggleReadMore}>
        {isReadMore ? "...read more" : " show less"}
      </span>
    </p>
  );
};

const ReadMore1 = ({ children }) => {
  const text = children;
  const [isReadMore, setIsReadMore] = useState(true);
  const toggleReadMore = () => {
    setIsReadMore(!isReadMore);
  };
  return (
    <p className={styles.text}>
      {isReadMore ? text.slice(0, 61) : text}
      <span onClick={toggleReadMore}>
        {isReadMore ? "...read more" : " show less"}
      </span>
    </p>
  );
};


function Index(props) {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState();
  const [isPaneOpen, setisPaneOpen] = useState(false);
  const [isTYOpen, setisTYOpen] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [packageId, setPackageId] = useState();
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);
  const onCloseSuccessModal = () => {
    setOpenSuccessModal(false);
  };

  // const [getRedoOtp, { isLoading: isUpdating, isSuccess, reset }] = useGetRedoOtpMutation();

  // functions

  const openPane = () => {
    setisPaneOpen(true);
  };
  const closePane = () => {
    setisPaneOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(
      getRedoOtp({
        phone_number: phoneNumber,
      })
    );
    setPhoneNumber("");
    openPane();
  };

  const handleNumberChange = (e) => {
    setPhoneNumber(e.target.value);
    setPhoneError("");
    let phoneno = /^\d{10}$/;
    if (e.target.value == "") {
      setPhoneError("");
    } else if (
      !e.target.value.match(phoneno) ||
      parseInt(e.target.value[0]) < 6
    ) {
      setPhoneError("Enter a valid number");
    } else {
      setPhoneError("");
    }
  };

  const hasWindow = typeof window !== "undefined";
  const width = hasWindow ? window.innerWidth : null;

  useEffect(() => {
    dispatch(getTestimonials());
    dispatch(getRedopackages());
  }, []);

  const testimonialData = useSelector(
    (state) => state.homepageSlice.testimonials
  );

  const redoPackages = useSelector((state) => state.redoSlice.getRedopackages);


  let checked =
  "https://staticcdn.redcliffelabs.com/media/gallary-file/None/c3f0b447-f604-45b2-9a0b-87dba0fd018f.svg";

  return (
    <div>
      <LoginVerify
        isPaneOpen={isPaneOpen}
        openPane={openPane}
        closePane={closePane}
        setOpenSuccessModal={setOpenSuccessModal}
      />

      <Header />

      {/* Header (Section 1) */}
      <div className={`${styles.redo_sec1} container`}>
        <div className={styles.redo_sec1Text}>
          <div className={styles.sec1Text_heading}>
            <h1>
              Keep Diabetes
              <br /> At Bay With Us
            </h1>
            <p>Prevent the silent killer with RedO</p>
          </div>
          <div className={styles.sec1Text_mailBox}>
            <p>
              Get <span>₹599</span> Free consultation with diabetes expert
            </p>
            <form onSubmit={handleSubmit}>
              <input
                placeholder="Enter Whatsapp Number"
                onChange={handleNumberChange}
                value={phoneNumber}
                type="number"
                required
              ></input>
              <button
                className={
                  phoneError !== ""
                    ? `${styles.disabled} ${styles.btnOne}`
                    : styles.btnOne
                }
                type="submit"
                disabled={phoneError !== ""}
              >
                SUBMIT
              </button>
              <button className={styles.btnTwo} type="submit">
                <BsArrowRightCircleFill />
              </button>
            </form>
          </div>
          <span className={styles.FormError1}>{phoneError}</span>
        </div>
        <div className={styles.redo_sec1Img}>
          <img
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/bfccee03-bb73-4246-b6c4-45cd2c64e22f.svg"
            alt="handMobile"
          />
        </div>
      </div>

      {/* Section 2 ( How it works ) */}
      <div className={`${styles.redo_sec2} container`}>
        <h1>How it works</h1>
        <p>
          {width < 781 ? (
            <ReadMore>
              Get complete assistance for medical problems like blood pressure
              and diabetes from our panel of medical experts who strive to work
              round the clock to serve you with individualized care and
              treatment. Using RedO’s app is the first step towards curating
              digital health records for you and your closed ones. RedO enables
              you to access and share your health data with your consent.
            </ReadMore>
          ) : (
            <>
              Get complete assistance for medical problems like blood pressure
              and diabetes from our panel of medical experts who strive to work
              round the clock to serve you with individualized care and
              treatment. Using RedO’s app is the first step towards curating
              digital health records for you and your closed ones. RedO enables
              you to access and share your health data with your consent.
            </>
          )}
        </p>

        <div className={styles.redo_sec2Cards}>
          <div className={`${styles.redo_sec2Card} ${styles.cardBox1}`}>
            <img
              className={styles.cardBox_Img}
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/4909fc45-0f30-4310-9148-a3a220ca6021.svg"
              alt="track"
            />
            <p className={styles.cardBox_heading}>
              <span>01</span> Track
            </p>
            <ul className={styles.cardBox_ul}>
              <li className={styles.cardBox_ulItem}>Screening HbA1C Level</li>
              <li className={styles.cardBox_ulItem}>
                Monitor BG Level, Hypertension, Weight
              </li>
              <li className={styles.cardBox_ulItem}>
                Track vitals with Smart devices
              </li>
            </ul>
          </div>
          <div className={`${styles.redo_sec2Card} ${styles.cardBox2}`}>
            <img
              className={styles.cardBox_Img}
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/8b6c8fd9-f9a2-444a-89cd-90ddf80c6a80.svg"
              alt="analyze"
            />
            <p className={styles.cardBox_heading}>
              <span>02</span> Analyze
            </p>
            <ul className={styles.cardBox_ul}>
              <li className={styles.cardBox_ulItem}>1-1 Doc Consultation</li>
              <li className={styles.cardBox_ulItem}>
                HRA with Dietician and Doctor
              </li>
              <li className={styles.cardBox_ulItem}>
                Personalized Glycemic Response -led Diet Analysis
              </li>
            </ul>
          </div>
          <div className={`${styles.redo_sec2Card} ${styles.cardBox3}`}>
            <img
              className={styles.cardBox_Img}
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/b6f281a7-f950-4f7d-a24c-cad81807accc.svg"
              alt="action"
            />
            <p className={styles.cardBox_heading}>
              <span>03</span> Action
            </p>
            <ul className={styles.cardBox_ul}>
              <li className={styles.cardBox_ulItem}>
                Guided meditation and physical activity
              </li>
              <li className={styles.cardBox_ulItem}>
                Timely health check reminders
              </li>
              <li className={styles.cardBox_ulItem}>
                Get support from peers with similar goals
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Section 3 ( Why RedO ) */}
      <div className={`${styles.redo_sec3} container`}>
        <h1>Why RedO</h1>
        <div className={styles.redo_sec3Cards}>
          <div className={`${styles.redo_sec3Card} ${styles.cardBox1}`}>
            <div className={styles.cardBox_ImgDiv}>
              <img
                className={styles.cardBox_Img}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/a0bac7ef-ee36-40cb-8bc4-06fb46f2f1b8.svg"
                alt="Health Insurance"
              />
            </div>
            <p className={styles.cardBox_heading}>Affordable health plans</p>
            <p className={styles.cardBox_para}>
              {width < 781 ? (
                <ReadMore1>
                  RedO&apos;s advanced digital glucometers and connected
                  monitoring systems help you easily monitor and get real-time
                  assistance to keep a close check on your blood sugar, blood
                  pressure and other health vitals.
                </ReadMore1>
              ) : (
                <>
                  RedO&apos;s advanced digital glucometers and connected
                  monitoring systems help you easily monitor and get real-time
                  assistance to keep a close check on your blood sugar, blood
                  pressure and other health vitals.
                </>
              )}
            </p>
          </div>
          <div className={`${styles.redo_sec3Card} ${styles.cardBox2}`}>
            <div className={styles.cardBox_ImgDiv}>
              <img
                className={styles.cardBox_Img}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/ce4b9618-ba13-4245-b2d4-46e4faeb9a7c.svg"
                alt="Medikit"
              />
            </div>
            <p className={styles.cardBox_heading}>
              Your one-size-fits-all solution
            </p>
            <p className={styles.cardBox_para}>
              {width < 781 ? (
                <ReadMore1>
                  RedO is your one-stop destination for medical essentials from
                  glucose monitors, diabetic test strips, medicines and lab
                  tests. With RedO, there’s no need to step out for medicines,
                  lab tests and other medical essentials.
                </ReadMore1>
              ) : (
                <>
                  RedO is your one-stop destination for medical essentials from
                  glucose monitors, diabetic test strips, medicines and lab
                  tests. With RedO, there’s no need to step out for medicines,
                  lab tests and other medical essentials.
                </>
              )}
            </p>
          </div>
          <div className={`${styles.redo_sec3Card} ${styles.cardBox3}`}>
            <div className={styles.cardBox_ImgDiv}>
              <img
                className={styles.cardBox_Img}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/48358b97-b488-4626-9342-f70c93e4b884.svg"
                alt="consultation"
              />
            </div>
            <p className={styles.cardBox_heading}>Tele-coaching from experts</p>
            <p className={styles.cardBox_para}>
              {width < 781 ? (
                <ReadMore1>
                  Based on your unique medical conditions, RedO&apos;s expert
                  panel of doctors and specialists endeavor to provide you with
                  personalized one on one coaching sessions to help prevent,
                  manage and treat your medical conditions.
                </ReadMore1>
              ) : (
                <>
                  Based on your unique medical conditions, RedO&apos;s expert
                  panel of doctors and specialists endeavor to provide you with
                  personalized one on one coaching sessions to help prevent,
                  manage and treat your medical conditions.
                </>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Section 4 */}
      <div className={styles.redo_sec4}>
        <GoogleReviews props={testimonialData} bgColor="#F5F5F5" />
      </div>

      {/* Section 5 */}
      <div className={styles.redo_sec5}>
        <div className={styles.redo_sec5Intro}>
          <img
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/daee0c07-bd77-45bf-862c-388e31afbe9c.svg"
            alt="meter"
          />
          <h1>RedO Diabetes Reversal/Care Plan</h1>
          <p className={styles.sec5Intro_para}>
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
            nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam
            erat, sed diam voluptua. At vero eos et accusam et justo duo
          </p>
        </div>

        {redoPackages?.map((item) => {
          return (
            <div className={styles.redo_sec5Plans}>
              <div className={`${styles.redo_sec5Plan} ${styles.sec5Plan1}`}>
                <div className={styles.plan_head}>
                  <p className={styles.plan_heading}>{item?.name}</p>
                  <p className={styles.plan_price}>₹{item?.package_price}</p>
                  <span className={styles.plan_duration}>2 Weeks</span>
                </div>

                <div className={styles.plan_body}>
                  <ul>
                    {item.package_details.map((list) => {
                      return (
                        <li>
                          <img src={checked} alt="checked" />
                          {list?.name}
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className={styles.plan_btnDiv}>
                  <button
                    onClick={() => {
                      setPackageId(item?.id), onOpenModal();
                    }}
                  >
                    Book Now
                  </button>
                  <div className={styles.redo_modalDiv}></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Modal
        classNames={{
          overlay: "customOverlay",
          modal: `${styles.redo_modal}`,
        }}
        open={open}
        onClose={onCloseModal}
        center
      >
        <RedoForm
          packId={packageId}
          setOpenSuccessModal={setOpenSuccessModal}
          setOpen={setOpen}
        />
      </Modal>

      <Modal
        classNames={{
          overlay: "customOverlay",
          modal: `${styles.redo_modal}`,
        }}
        open={openSuccessModal}
        onClose={onCloseSuccessModal}
        center
      >
        <RedoThankYou />
      </Modal>

      {/* Section 6 */}
      <div className={styles.redo_sec6}>
        <Faq />
      </div>
      <Footer />
    </div>
  );
}

export default Index;
