import React, { useState } from "react";
import styles from "../../components/BookingSlide/BookForm.module.css";
import { FiChevronDown } from "react-icons/fi";
const BookForm = () => {
  const [open, setOpen] = useState(false);
  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);
  const [showDetails, setShowDetails] = useState(true);
  return (
    <div>
      <div className={styles.rightside_section}>
            <div>
              <div className={styles.booking_Razordiv}>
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
                  {/* <span className={styles.textSecondary}>Hide Price Breakup</span> */}
                  <span className={styles.textSecondary}> {" "} {showDetails ? "Hide Price Breakup" : "Show Price Breakup"}{" "}</span>
                  <FiChevronDown />
                </div>
              </div>

              <div className={styles.booking_Razordiv}>
              <p className={`${styles.textSecondary} ${styles.note}`}>YOU SAVED ₹600&nbsp;ON THIS BOOKING!</p>
              <span className={styles.add_tocart} style={{display: 'flex', justifyContent: 'center', marginTop:'10px'}}>Add to Cart</span>
              </div>
            </div>
          </div>
     </div>
  );
};

export default BookForm;
