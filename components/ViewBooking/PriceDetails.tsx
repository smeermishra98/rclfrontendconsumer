import React from "react";
import { useState } from "react";
import styles from "./view.module.scss";
import GrayBorderBox from "../GrayBorderBox";
import { DownloadInvoice } from "./index";
import { Booking } from "../../src/providers/types";
import InfoRoundedIcon from "@mui/icons-material/InfoRounded";
import { SwipeableDrawer } from "@mui/material";
import { RxCross2 } from "react-icons/rx";
import {
  getDrawerAnchor,
  getDrawerBorderRadius,
  getDrawerHeight,
} from "../../shared/utils";

type Props = {
  bookingCompleted?: boolean;
  bookingDetails: Booking;
  downInvoicePromise?;
  downloadLoading?: boolean;
  showDownloadInvoiceBtn?: boolean;
};

function 
PriceDetails({
  bookingDetails,
  bookingCompleted,
  downInvoicePromise,
  downloadLoading,
  showDownloadInvoiceBtn,
}: Props) {
  const [diagnosticDrawerOpen, setDiagnosticDrawerOpen] = useState(false);
  const renderCoupon = (coupon: any) => {
    let str = "Coupon Discount";

    if (coupon?.code?.startsWith("ADDFAMILY")) {
      str = `Member Discount (${coupon?.discount}%)`;
    }
    return str;
  };

  return (
    <>
      <div className={styles.booking__priceDetails}>
        <div className={styles.booking__priceDetails__header}>
          <h2>Price Details</h2>
          {showDownloadInvoiceBtn && bookingCompleted && (
            <DownloadInvoice
              onClick={() => downInvoicePromise(bookingDetails?.pk)}
              downloadLoading={downloadLoading}
            />
          )}
        </div>
        <GrayBorderBox className={styles.booking__priceDetailsBox}>
          <div className={styles["booking__priceDetailsBox--breakdown"]}>
            <div className={styles["booking__priceDetailsBox--item"]}>
              <p>Total Amount</p>
              <p>
                ₹
                {bookingDetails?.amount?.total_amount -
                  ((bookingDetails?.amount?.hard_copy_cost ?? 0) + (bookingDetails?.amount?.diagnostic_cost ?? 0))}
              </p>
            </div>

            {bookingDetails?.amount?.phlebo_cost > 0 &&
              <div className={styles["booking__priceDetailsBox--item"]}>
                <p>Home Collection charges</p>
                <p
                  style={
                    bookingDetails?.amount?.phlebo_cost === 0
                      ? { color: "#31CCB0", fontWeight: "500" }
                      : {}
                  }
                >
                  {bookingDetails?.amount?.phlebo_cost > 0
                    ? `₹${bookingDetails?.amount?.phlebo_cost}`
                    : "FREE"}
                </p>
              </div>}

            {bookingDetails?.amount?.diagnostic_cost > 0 && (
              <div className={styles["booking__priceDetailsBox--item"]}>
                <p>
                  Diagnostic Fee{" "}
                  <InfoRoundedIcon
                    className={styles.infoIcon}
                    onClick={() => setDiagnosticDrawerOpen(true)}
                  />
                </p>
                <p>₹{bookingDetails?.amount?.diagnostic_cost}</p>
              </div>
            )}

            {bookingDetails?.amount?.diagnostic_cost > 0 && (
              <div className={styles["booking__priceDetailsBox--item"]}>
                <p>Report & Diet Consultation</p>
                <p> <span style={{ textDecorationLine: "line-through" }}>₹299</span>
                  <span style={{ color: "#31CCB0" }}> &nbsp; Free</span>
                </p>
              </div>)}

            {bookingDetails?.amount.hard_copy_cost > 0 && (
              <div className={styles["booking__priceDetailsBox--item"]}>
                <p>Hard Copy Charges</p>
                <p>₹{bookingDetails?.amount?.hard_copy_cost}</p>
              </div>
            )}

            {bookingDetails?.amount?.subscription_amount > 0 && (
              <div className={styles["booking__priceDetailsBox--item"]}>
                <p>VIP Membership charges</p>
                <p>₹{bookingDetails?.amount?.subscription_amount}</p>
              </div>
            )}

            {bookingDetails?.amount?.subscription_discount_amount > 0 && (
              <div className={styles["booking__priceDetailsBox--item"]}>
                <p>VIP Discount (10%)</p>
                <p style={{ color: "#31CCB0" }}>
                  -₹{bookingDetails?.amount?.subscription_discount_amount}
                </p>
              </div>
            )}

            {bookingDetails?.amount?.coupon_discount > 0 && (
              <div className={styles["booking__priceDetailsBox--item"]}>
                <p>{renderCoupon(bookingDetails?.coupon_applied)}</p>
                <p style={{ color: "#31CCB0" }}>
                  -₹{bookingDetails?.amount?.coupon_discount}
                </p>
              </div>
            )}
            {bookingDetails?.amount?.redcash > 0 && (
              <div className={styles["booking__priceDetailsBox--item"]}>
                <p>Redcash</p>
                <p style={{ color: "#31CCB0" }}>
                  -₹{bookingDetails?.amount?.redcash}
                </p>
              </div>
            )}
            {bookingDetails?.amount?.referral > 0 && (
              <div className={styles["booking__priceDetailsBox--item"]}>
                <p>Referral</p>
                <p style={{ color: "#31CCB0" }}>
                  -₹{bookingDetails?.amount?.referral}
                </p>
              </div>
            )}

          </div>
        <div
          className={styles["booking__priceDetailsBox--receivableAmt"]}
          style={
            bookingDetails?.amount?.receivable_amount < 0 ||
            bookingDetails?.amount?.paid_amount > 0
              ? { borderRadius: "0" }
              : {}
          }
        >
          <p>
            Amount{" "}
            {bookingDetails?.amount?.receivable_amount > 0 ? "to be" : ""} paid
          </p>
          <p>
            ₹
            {bookingDetails?.amount?.receivable_amount > 0
              ? bookingDetails?.amount?.receivable_amount
              : (bookingDetails?.amount?.paid_amount-bookingDetails?.amount?.redcash??0)}
          </p>
        </div>
        {bookingDetails?.amount?.receivable_amount < 0 && (
          <div className={styles["booking__priceDetailsBox--receivableAmt"]}>
            <p>Amount to be refunded</p>
            <p>
              ₹{bookingDetails?.amount?.receivable_amount?.toString().slice(1)}
            </p>
          </div>
        )}
        {bookingDetails?.amount?.receivable_amount > 0 &&
          bookingDetails?.amount?.paid_amount > 0 &&
          bookingDetails?.amount?.redcash === 0 && (
            <div className={styles["booking__priceDetailsBox--receivableAmt"]}>
              <p>Amount Paid</p>
              <p>₹{bookingDetails?.amount?.paid_amount}</p>
            </div>
          )}
      </GrayBorderBox>
      {/* total amount diaplyed */}
    </div>
      {diagnosticDrawerOpen && (
        <SwipeableDrawer
          open={diagnosticDrawerOpen}
          onOpen={() => { }}
          onClose={() => {
            setDiagnosticDrawerOpen(false);
          }}
          anchor={getDrawerAnchor()}
          sx={{
            "& .MuiDrawer-paper": {
              height: getDrawerHeight("auto"),
              borderRadius: getDrawerBorderRadius("15px 15px 0 0"),
            },
          }}
        >
          <div className={styles.diagnosticChargesDrawer}>
            <div className={styles.diagnosticDrawerHeadCont}>
              <h6>Diagnostic Fee</h6>
              <RxCross2 onClick={() => setDiagnosticDrawerOpen(false)} />
            </div>
            <div className={styles.diagnosticChargesMsgCont}>
              <p>
                This fee is collected to ensure the safety, handling and integrity of your sample. We follow the following processes and guidelines to ensure the highest quality standards
              </p>
              <p>
                <ul>
                  <li>Vaccinated phlebotomists</li>
                  <li>Company-provided sanitized sealed kits</li>
                  <li>Special temp control bags with temperature display to protect the sample integrity</li>
                  <li>Internal Lab Quality Control</li>
                  <li>Assured Convenience with Home Sample Collection</li>
                  <li>Safety and Emergency Care Training</li>
                </ul>
              </p>
            </div>
          </div>
        </SwipeableDrawer>
      )}
    </>
  );
}

export default PriceDetails;