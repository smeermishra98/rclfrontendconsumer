import React, { useState, useEffect } from "react";
import styles from "./index.module.css";
import Carousel from "react-multi-carousel";
import Loadable from 'react-loadable'
import { WhychooseUs2 } from "../Lpcomponent/componentimaging"
import { ImagingFaq, ImagingTestimonials } from "../../jsonData/faq";
import { Calltoaction } from "../callocation";
import LpForm from "../Lpcomponent/Lpform";
import Loader from "../../pages/lp/sms/Loader/Loader";
import PopUpNotificationModal from "../../components/PopUpNotificationModal/PopUpNotificationModal";
const responsive = {
  superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 4000, min: 3000 },
    items: 5,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 3,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
  },
};

const responsiveOurService = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 5,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 5,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 4,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 2,
  },
};
const FaqAccorComponent = Loadable({
  loader: () => import('../../pages/lp/FaqAccorComponent'),
  loading: Loader,
})

function LpImageing(data) {
  const [home, setHome] = useState(false);
  const [isMobile, setIsMobile] = useState(false)
  const [open, setOpen] = useState(false);
  const number = "898 898 0101";
  const [popUpTimeout, setPopUpTimeout] = useState(60000);
  useEffect(() => {
    setIsMobile(false)
  }, [])

  useEffect(() => {
    setTimeout(() => {
      onOpenModal();
    }, 60000);

  }, []);
  const { Lpcities } = data.data

  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);
  return (
    <>
      <div className={styles.lpImaging}>
        <div className={styles.lpImaginContainer}>
          <div className={styles.lpImgingLeftside}>
            <img
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/9f72807e-aec8-497c-8327-987bdfcd0b58.png"
              className={styles.imglpLogo}
            />
            <div className={styles.mobileBackground}>
              <div className={styles.imagingText}>
                <span className={styles.brightText}>ONE-STOP SOLUTION</span>
                <span className={styles.pinkText}> for all your imaging needs!</span>
                <span className={styles.subText}>
                  Imaging Diagnostic Services Now Under One Roof
                </span>
              </div>
              <div className={styles.ImagingpriceTag}>
                Starts From <span>₹600/-</span>
              </div>
            </div>

            <div className={styles['mri-card']}>
              <div className={styles.lpImagingCard}>
                <img src={'/assets/img/checked.svg'} alt="mri" />
                <span>PET Scan</span>
              </div>
              <div className={styles.lpImagingCard}>
                <img src={'/assets/img/checked.svg'} alt="mri" />
                <span>MRI Scan</span>
              </div>
              <div className={styles.lpImagingCard}>
                <img src={'/assets/img/checked.svg'} alt="mri" />
                <span>CT Scan</span>
              </div>
              <div className={styles.lpImagingCard}>
                <img src={'/assets/img/checked.svg'} />
                <span>Ultrasound</span>
              </div>
              <div className={styles.lpImagingCard}>
                <img src={'/assets/img/checked.svg'} alt="mri" />
                <span>Mammography</span>
              </div>
              <div className={styles.lpImagingCard}>
                <img src={'/assets/img/checked.svg'} alt="mri" />
                <span>ECHO</span>
              </div>
              <div className={styles.lpImagingCard}>
                <img src={'/assets/img/checked.svg'} alt="mri" />
                <span>X-Ray</span>
              </div>
              <div className={styles.lpImagingCard}>
                <img src={'/assets/img/checked.svg'} alt="mri" />
                <span>TMT</span>
              </div>
            </div>
            {/* <ul className={styles.mobilePackagelist}>
              <li>
                <MdDone /> MRI Scan
              </li>
              <li>
                <MdDone /> Ultrasound
              </li>
              <li>
                <MdDone /> PET Scan
              </li>
              <li>
                <MdDone /> CT Scan
              </li>
              <li>
                <MdDone /> Mammography
              </li>
            </ul> */}
          </div>

          <div className={styles.lpImgingRightside}>
            <div className={styles.imagingSubmit} onClick={()=>setPopUpTimeout("600000")}>
              {" "}
              <LpForm
                isImagine={true}
                isLp={true}
                title=''
                push={true}
                upload={true}
                CityList={Lpcities}
                formId={'ImagingLpTop'}
                isMobile={isMobile}
              />
            </div>
          </div>
        </div>
      </div>
      {/* <div className={styles.DesktopPackage}>
        <Ourpackages />
      </div> */}

      <div className={`${styles.imagine_Ourpackage_Lp} reactmodal`}>
        <div className={styles.parentDivImagine}>
          <div className={styles.imagine_heading}>
            <h2 className={styles.textPink}>Our Services</h2>
            <span>All Imaging Services Under One Roof</span>
          </div>
          <div className={styles.mobileImagineDiv}>
            <div className={styles.imagineCardRow}>
              <Carousel
                swipeable={true}
                draggable={false}
                showDots={false}
                responsive={responsiveOurService}
                ssr={true}
                infinite={true}
                autoPlay={true}
                autoPlaySpeed={2500}
                transitionDuration={200}
              >
                {/* <div className={styles.cardcenter}> */}
                  <div className={styles.cardImagine}>
                    <img src={'/assets/img/newAsset/imaging/mri.svg'} />
                    <span className={styles.textBlue}>MRI Scan</span>
                  </div>
                  <div className={styles.cardImagine}>
                    <img src={'/assets/img/newAsset/imaging/pet.svg'} />
                    <span className={styles.textBlue}>PET Scan</span>
                  </div>

                  <div className={styles.cardImagine}>
                    <img src={'/assets/img/newAsset/imaging/ct.svg'} />
                    <span className={styles.textBlue}>CT Scan</span>
                  </div>

                  <div className={styles.cardImagine}>
                    <img src={'/assets/img/newAsset/imaging/ultrasound.svg'} />
                    <span className={styles.textBlue}>Ultrasound</span>
                  </div>

                  <div className={styles.cardImagine}>
                    <img src={'/assets/img/newAsset/imaging/mammography.svg'} />
                    <span className={styles.textBlue}>Mammography</span>
                  </div>

                  <div className={styles.cardImagine}>
                    <img src={'/assets/img/newAsset/imaging/Soundassistant.svg'} />
                    <span className={styles.textBlue}>ECHO</span>
                  </div>
                  <div className={styles.cardImagine}>
                    <img src={'/assets/img/newAsset/imaging/outline.svg'} />
                    <span className={styles.textBlue}>X-Ray</span>
                  </div>
                  <div className={styles.cardImagine}>
                    <img src={'/assets/img/newAsset/imaging/ecg.svg'} />
                    <span className={styles.textBlue}>TMT</span>
                  </div>
                {/* </div> */}
              </Carousel>

            </div>
          </div>
        </div>
      </div>

      <div className={styles.MobilePackageCard}>
        <p>Our Services</p>
        <span>All Imaging Service Under one roof</span>
        <div style={{ margin: "2rem 0px" }}>
          <div className={styles.lpImagingCardServices}>
            <img src={'/assets/img/newAsset/imaging/mriM.svg'} alt="mri" />
            <span>MRI Scan</span>
          </div>
          <div className={styles.lpImagingCardServices}>
            <img src={'/assets/img/newAsset/imaging/peetM.svg'} alt="mri" />
            <span>PET Scan</span>
          </div>
          <div className={styles.lpImagingCardServices}>
            <img src={'/assets/img/newAsset/imaging/ctM.svg'} alt="mri" />
            <span>CT Scan</span>
          </div>
          <div className={styles.lpImagingCardServices}>
            <img src={'/assets/img/newAsset/imaging/ultrasoundM.svg'} alt="mri" />
            <span>Ultrasound</span>
          </div>
          <div className={styles.lpImagingCardServices}>
            <img src={'/assets/img/newAsset/imaging/mammographyM.svg'} alt="mri" />
            <span>Mammography</span>
          </div>

          <div className={styles.lpImagingCardServices}>
            <img src={'/assets/img/newAsset/imaging/Soundassistant.svg'} alt="echo" />
            <span>ECHO</span>
          </div>
          <div className={styles.lpImagingCardServices}>
            <img src={'/assets/img/newAsset/imaging/outline.svg'} alt="echo" />
            <span>X-Ray</span>
          </div>
          <div className={styles.lpImagingCardServices}>
            <img src={'/assets/img/newAsset/imaging/ecg.svg'} alt="echo" />
            <span>TMT</span>
          </div>
        </div>
      </div>
      <div className={styles.imagingTest}>
        <div className={`${styles.parentDiv} reactmodal2`}>
          <div className={`${styles.childDiv} ${styles.container}`}>
            <div className={styles.HeaderDiv}>
              <div className={styles.divHeading}>
                <h2>Testimonials</h2>
                <p> </p>
              </div>
            </div>
            <Carousel
              swipeable={true}
              draggable={false}
              showDots={false}
              responsive={responsive}
              ssr={true} // means to render carousel on server-side.
              infinite={true}
              autoPlay={true}
              autoPlaySpeed={2500}
              transitionDuration={200}
              deviceType={"desktop"}
            >
              {ImagingTestimonials.map((value) => {
                return (

                  // <div className={styles.center}>
                    <div
                      className={`${styles.testimonial} ${styles.testimonialImaging}`}
                      key={value.id}
                    >
                      <div className={`${styles.testimonial__card} ${styles.testimonial__cardHeight}`}>
                        <div className={styles.testimonial__cardHeader}>
                          <img
                            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/55febaec-ccb9-4709-8390-516c2bfc5687.webp"
                            alt="Profile logo"
                          ></img>
                          <div className={styles.card__headerUserDetails}>
                            <span>
                              {value.title ? (
                                <span>{value.author_name}</span>
                              ) : (
                                <span>nothing</span>
                              )}
                            </span>
                            <span>
                              {value.address ? (
                                <span>
                                  {value.address}, {value.age}
                                </span>
                              ) : (
                                <span> </span>
                              )}
                            </span>
                          </div>
                        </div>
                        <div className={styles.testimonial__cardTitle}>
                          <span>&quot;{value.title}&quot;</span>
                        </div>
                        <div className={styles.testimonial__cardFooter}>
                          <span>
                            <div>{value.description}</div>
                          </span>
                        </div>
                      </div>
                    </div>
                  // </div>
                );
              })}
            </Carousel>
          </div>
        </div>
      </div>
      {/* <WhychooseUs /> */}
      <WhychooseUs2 />
      <Calltoaction />
      <div className={styles.accordionNew}>
        {home ? (
          <h2 className={styles.h1style}> FAQs</h2>
        ) : (
          <h2 className={styles.h1style}> Frequently Asked Questions</h2>
        )}

        {ImagingFaq.map((value, index) => (
          <div key={value.id}>
            <FaqAccorComponent value={value} />
          </div>
        ))}
      </div>
      <div className={styles.ImagineDiscalimer}>
        <span>
          Disclaimer: As per &quot;Pre-Natal Diagnostic Techniques (Regulation and
          prevention of Misuse) Act, 1994&quot;, our labs strictly does not determine
          the sex of the fetus.
        </span>
      </div>

      <PopUpNotificationModal number={number} time={popUpTimeout}/>
      {/* <Modal
        classNames={{
          overlay: "customOverlay",
          modal: "notificationPopup_modal",
          root: "notificationPopup_modal_root",
        }}
        open={open}
        onClose={onCloseModal}
        center
      >
        <Popup setOpen={setOpen} number={number} />
      </Modal> */}
    </>
  );
}

export default LpImageing