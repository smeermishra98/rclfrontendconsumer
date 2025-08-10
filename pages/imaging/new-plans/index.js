import React, { useState } from "react";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
// import ImagingNewHeader from "./ImagingNewHeader";
// import ImagingFooter from "./ImagingFooter";
import styles from "../new-plans/newplan.module.css";
import BookForm from "../../../components/BookingSlide/BookForm";
import FeaturedOn from "../../../components/FeaturedOn";
const NewPlanComponent = () => {
  const [open, setOpen] = useState(false);
  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);
  const [showDetails, setShowDetails] = useState(true);
  return (
    <div>
      <Header />
      {/* <ImagingNewHeader /> */}
      <div className={`${styles.plancomponentContent} ${styles.comp1}`}>
        <div className={styles.upperSection}>
          <div className={styles.leftside_section}>
            <div id="packageHeading" className={styles.reverseView}>
              <h1 className={`${styles.headtop} ${styles.headingBlack}`}>
                ECHO
              </h1>
              <p>
                Includes:
                <span className={styles.cardInfo_mainHeading}> 1 test</span>
              </p>
            </div>
            <ul className={styles.selectNav}>
              <div className={styles.nav_list}>
                <a
                  className={`${styles.navListItem} ${styles.currentSelected}`}
                >
                  Introduction
                </a>
                <li
                  className={`${styles.navListItem} ${styles.firstLiItem}`}
                ></li>
                <li className={styles.navListItem}>
                  <a className={styles.navListItem}>Test Details</a>
                </li>
                <li className={styles.navListItem}></li>
              </div>
            </ul>
            <div id="introduction" className={styles.introduction}>
              <div className={styles.lowerChild}>
                <p>
                  <span
                    className={styles.secHead}
                    style={{ color: "rgb(181, 178, 178)" }}
                  >
                    {" "}
                    Centre Details:{" "}
                  </span>
                  <span className={styles.cardInfo_mainHeading}>
                    {" "}
                    Plot no. 3, Block WP, Hazipur, Sector 104, Noida, Uttar
                    Pradesh 201301
                  </span>
                </p>
                <div
                  className={`${styles.Newinfo_card} ${styles.newinfo_card2}`}
                >
                  <div className={`${styles.infocards} ${styles.infocards2}`}>
                    <div
                      className={`${styles.card_infoIMG} ${styles.card_infoIMG1}`}
                    >
                      <img
                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/d4af6e2d-7e56-49ef-8b30-3dca6bfc175c.svg"
                        alt=""
                      />
                    </div>
                    <div className={styles.Newinfo_cardContent}>
                      <span
                        className={`${styles.cardInfo_mainHeading} ${styles.cardInfo_mainHeading2}`}
                      >
                        Lady Technician
                      </span>
                      <span
                        className={`${styles.cardInfo_mainHeading} ${styles.cardInfo_mainHeading2}`}
                      >
                        Available
                      </span>
                    </div>
                  </div>

                  <div className={`${styles.infocards} ${styles.infocards2}`}>
                    <div
                      className={`${styles.card_infoIMG} ${styles.card_infoIMG1}`}
                    >
                      <img
                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/7bfe3e30-2046-440b-bf04-e17f0aa3c87e.svg"
                        alt=""
                      />
                    </div>
                    <div className={styles.Newinfo_cardContent}>
                      <span
                        className={`${styles.cardInfo_mainHeading} ${styles.cardInfo_mainHeading2}`}
                      >
                        Parking Facility
                      </span>
                      <span
                        className={`${styles.cardInfo_mainHeading} ${styles.cardInfo_mainHeading2}`} id="abc"
                      >
                        Available
                      </span>
                    </div>
                  </div>

                  <div className={`${styles.infocards} ${styles.infocards2}`}>
                    <div
                      className={`${styles.card_infoIMG} ${styles.card_infoIMG1}`}
                    >
                      <img
                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/afa165a6-47e5-424b-97ac-7cf9359b3b87.svg"
                        alt=""
                      />
                    </div>
                    <div className={styles.Newinfo_cardContent}>
                      <span
                        className={`${styles.cardInfo_mainHeading} ${styles.cardInfo_mainHeading2}`}
                      >
                        100 % Covid Safe
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.parentWarDiv}>
                <div className={styles.warning}>
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    // stroke-width="0"
                    viewBox="0 0 1024 1024"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm32 664c0 4.4-3.6 8-8 8h-48c-4.4 0-8-3.6-8-8V456c0-4.4 3.6-8 8-8h48c4.4 0 8 3.6 8 8v272zm-32-344a48.01 48.01 0 0 1 0-96 48.01 48.01 0 0 1 0 96z"></path>
                  </svg>
                  <span>Physical visit to the lab required</span>
                </div>
              </div>
              <br />
              <div className={styles.lowerChild} id="details">
                <h2
                  className={`${styles.subHeading_planDetail} ${styles.subHeading_planDetail2}`}
                >
                  Test Details
                </h2>
                <p>No Special Preparation. Informed Consent Required.</p>
              </div>
            </div>
          </div>

            
          <div className={styles.rightside_section}>
            <BookForm/>
            <div>
              {/* <div className={styles.booking_Razordiv}>
                <div className={styles.topRazor}>
                  <p>
                    <span className={`${styles.textblueBold} ${styles.textblackBold} ${styles.offerprice}`}>
                      ₹2400
                    </span>&nbsp;
                    <span className={styles.sellingPrice}>₹3000</span>
                  </p>
                  <span className={`${styles.btn_neon} ${styles.btn_neon2}`}>Get 20% OFF</span>
                </div>
                <div className={styles.borderBook}></div>

                { showDetails ?
                <div>

                  <div className={`${styles.priceBreakParent} ${styles.pbpMargin}`}>
                    <span>Offer Price</span>
                    <div>₹2400</div>
                  </div>
                  <div className={styles.priceBreakParent}>
                    <span>Discount</span>
                    <div>
                      <span>-₹600</span>
                    </div>
                  </div>
                  <div className={styles.borderBook}></div>

                  <div
                    className={styles.priceBreakParent}
                    style={{fonWeight: '600', fontSize: '1.8rem'}}>
                    <span>Total Amount</span>
                    <div>
                      <span>₹2400</span>
                    </div>
                  </div>

                </div>
                :null}

                <span className={styles.guidelines}>*inclusive of all the taxes, fees and subject to availability</span>
                <div className={styles.borderBook}></div>
                <div className={styles.price_Break} onClick={() => setShowDetails(!showDetails)}>
                
                  <span className={styles.textSecondary}> {" "} {showDetails ? "Hide Price Breakup" : "Show Price Breakup"}{" "}</span>
                  <FiChevronDown />
                </div>
              </div>

              <div className={styles.booking_Razordiv}>
              <p className={`${styles.textSecondary} ${styles.note}`}>YOU SAVED ₹600&nbsp;ON THIS BOOKING!</p>
              <span className={styles.add_tocart} style={{display: 'flex', justifyContent: 'center', marginTop:'10px'}}>Add to Cart</span>
              </div> */}
            </div>

          </div> 

          
        </div>
      </div>
      
      <FeaturedOn />
      {/* <ImagingFooter telNumber="898 898 0101" /> */}
      <Footer />
    </div>
  );
};

export default NewPlanComponent;
