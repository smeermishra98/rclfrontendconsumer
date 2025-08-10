import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useCart } from "../../../../src/providers/cart";
import AlertModalV5 from "../../AlertModalV5/AlertModalV5";
import { SwipeableDrawer } from "@mui/material";

import { getVIP } from "../../../../src/slice/userSlice";

import {
  getDrawerAnchor,
  getDrawerBorderRadius,
  getDrawerHeight,
} from "../../../../shared/utils";
import { RED_CART_V5_MESSAGES } from "../../../../shared/variables";

import InfoRoundedIcon from "@mui/icons-material/InfoRounded";
import { RxCross2 } from "react-icons/rx";
import styles from "./PriceDetails.module.css";
import { useDeviceType } from "../../../../customHooks";
import MemberDiscount from "../../AdditionalMemberDiscount/MemberDiscount";
import InfoBar from "../PriceChangeInfo/InfoBar";

const PriceDetails = ({ currentStep, setShowAlertModal }) => {
  const {
    cart,
    cartInfo,
    userInfo,
    collectionSlot,
    offer,
    subscriptionInCart,
    isExpressSlot,
    editBookingData,
    membersToPackageIds,
    isHardCopyAdded,
    freePackageBookingData,
    diagnosticCharge,
    setDiagnosticCharge
  } = useCart();
  const VIP = useSelector(getVIP);

  const [alertModalOpen, setAlertModalOpen] = useState(false);
  const [diagnosticDrawerOpen, setDiagnosticDrawerOpen] = useState(false);
  const [collectionChargesMessage, setCollectionChargesMessage] = useState("");
  const [openCollectionChargesDrawer, setOpenCollectionChargesDrawer] = useState(false);
  const [openMaxDiscountDrawer, setOpenMaxDiscountDrawer] = useState(false);
  const [memberCount, setMemberCount] = useState(membersToPackageIds);
  const [updateMessage, SetupdateMessage] = useState(false);
  const deviceType = useDeviceType();
  const hardCopyCharges = isHardCopyAdded ? 150 : 0;

  const deemAsVIP = () => {
    if (VIP.VIP_Status && VIP.VIP_Bookings < 10) return true;
    return false;
  };

  useEffect(() => {
    if (VIP.VIP_Status && VIP.VIP_Bookings > 10) {
      setAlertModalOpen(true);
    }
  }, [VIP.VIP_Status, VIP.VIP_Bookings]);

  useEffect(() => {
    if (collectionSlot?.id) {
      let count = membersToPackageIds?.length ?? 0;
      let mainMemberCost = collectionSlot?.diagnostic_cost_main_member ?? 0;
      let AddnlMemberCost = collectionSlot?.diagnostic_cost_additional_member ?? 0;
      if (count > 0 && mainMemberCost > 0 && AddnlMemberCost > 0) {
        let cost = mainMemberCost + ((count - 1) * AddnlMemberCost);
        setDiagnosticCharge(cost);
      }
    }
  }, [collectionSlot]);

  useEffect(() => {
    if (cartInfo.phleboCost) {
      if (isExpressSlot(collectionSlot))
        setCollectionChargesMessage(RED_CART_V5_MESSAGES.express_slot_charges);
      else if (deemAsVIP())
        setCollectionChargesMessage(RED_CART_V5_MESSAGES.vip_free_collection);
      else setCollectionChargesMessage("");
    } else {
      setCollectionChargesMessage("");
    }

    setMemberCount(membersToPackageIds?.length);
  }, [cartInfo.phleboCost, VIP.VIP_Status, membersToPackageIds]);

  const getOfferDetails = () => {
    let offerDetails = {};
    if (offer.type === "coupon") {
      offerDetails.message =
        "Coupon (" + cartInfo.coupon?.coupon?.code + ") Applied";
      offerDetails.amount = cartInfo.coupon.amount;
      if (cartInfo.coupon.redcash)
        offerDetails.additional_message =
          "<em>₹" + cartInfo.coupon.redcash + " Redcash</em>" + " Cashback";
    } else if (offer.type === "redcash") {
      offerDetails.message = "Redcash Applied";
      offerDetails.amount = cartInfo.redcash.amount;
    } else{
      offerDetails.amount =0;
    }
    return offerDetails;
  };

  const isAnyMemberMapped = () => {
    for (let index = 0; index < cart.length; index++) {
      const cartItem = cart[index];
      if (cartItem?.members?.length) return true;
    }
    return false;
  };

  const noAmountInfoHandler = () => {
    setShowAlertModal(true);
  };
  
  const paidAmount = editBookingData?.amountPaid - (editBookingData?.redcashUsed?? 0);
  const payableAndPaidAmountDiff = () => {
    return (
      cartInfo.discountedPrice +
      hardCopyCharges +
      cartInfo.subscriptionAmount - paidAmount
    );
  };

  function getMemberDiscount() {
    let discountDetails = {
      percentage: 0,
      amount: cartInfo?.memberShipDiscount?.amount,
    };

    if (memberCount === 1) {
      discountDetails.percentage = 0;
    } else if (memberCount === 2) {
      discountDetails.percentage = 5;
    } else if (memberCount === 3) {
      discountDetails.percentage = 10;
    } else if (memberCount > 3) {
      discountDetails.percentage = 15;
    }

    return discountDetails;
  }

  useEffect(()=>{
    if(window.sessionStorage.getItem('booking-edit') && payableAndPaidAmountDiff() !== 0){
      if( editBookingData?.receiveableAmount !== payableAndPaidAmountDiff() ){
        SetupdateMessage(true) ;
      } else{
        SetupdateMessage(false) ;
      }
    }else{
      SetupdateMessage(false) ;
    }

  },[payableAndPaidAmountDiff()]);
  let finalAmount =
    cartInfo.discountedPrice +
    cartInfo.subscriptionAmount +
    hardCopyCharges +(diagnosticCharge && collectionSlot ? diagnosticCharge : 0)+
    (cartInfo?.coupon?.coupon?.collection_charge ?? 0);


  return (
    <>
      <div>
        <h6 className={styles.head}>Price Details </h6>

        {deviceType !== "mobile" && (
          <>
            <MemberDiscount />
          </>
        )}

        {isAnyMemberMapped() ? (
          <div className={styles.wrapper}>
            <div className={styles.details} key="cart-v5-total-amount">
              <p>Total Amount</p>
              <span>₹{cartInfo.offerPrice}</span>
            </div>
            {cartInfo?.phleboCost || cartInfo?.coupon?.coupon?.collection_charge ? (
              <div className={styles.details} key="cart-v5-collection-charges">
                <p>
                  Home Collection Charges
                  {collectionChargesMessage && (
                    <InfoRoundedIcon
                      className={styles.infoIcon}
                      onClick={() => setOpenCollectionChargesDrawer(true)}
                    />
                  )}
                </p>
                {collectionSlot ? (
                  (cartInfo.phleboCost && !cartInfo?.coupon?.coupon?.collection_charge) ? (
                    <span
                      style={{
                        textDecorationLine:
                          deemAsVIP() && !isExpressSlot(collectionSlot)
                            ? "line-through"
                            : "none",
                      }}
                    >
                      ₹{cartInfo.phleboCost}
                    </span>
                  ) : null
                ) : null}

                {(!collectionSlot || !isExpressSlot(collectionSlot)) &&
                  !cartInfo?.coupon?.coupon?.collection_charge &&
                  (deemAsVIP() || cartInfo?.phleboCost === 0) ? (
                  <span
                    style={{
                      fontWeight:
                        deemAsVIP() && cartInfo?.phleboCost ? "500" : "400",
                    }}
                  >
                    Free
                  </span>
                ) : null}

                {cartInfo?.coupon?.coupon?.collection_charge ? (
                  <span>₹{cartInfo?.coupon?.coupon?.collection_charge}</span>
                ) : (
                  // <>₹0</>
                  null
                )}
              </div>
            ) : null}

            {diagnosticCharge && collectionSlot ? (
              <div className={styles.details} key="cart-v5-diagnostic-fee">
                <p>
                  Diagnostic Fee{" "}
                  <InfoRoundedIcon
                    className={styles.infoIcon}
                    onClick={() => setDiagnosticDrawerOpen(true)}
                  />
                </p>
                <span>₹{diagnosticCharge}</span>
              </div>
            ) : null}

            {diagnosticCharge && collectionSlot ? (
              <div className={styles.details} key="cart-v5-report-consultation">
                <p>Report & Diet Consultation</p>
                <span style={{ textDecorationLine: "line-through" }}>₹299</span>
                <span>Free</span>
              </div>
            ) : null}

            {isHardCopyAdded && (
              <div className={styles.details} key="cart-v5-hard-copy-fee">
                <p>Hard Copy Charges</p>
                <span>₹150</span>
              </div>
            )}

            {subscriptionInCart?.status && (
              <div className={styles.details} key="cart-v5-membership-fee">
                <p>VIP Membership Fee</p>
                <span>
                  ₹{subscriptionInCart.subscription.subscription_amount}
                </span>
              </div>
            )}

            {VIP?.VIP_Status ? (
              <div className={styles.details} key="cart-v5-vip-discount">
                <p>
                  VIP Discount (10%){" "}
                  <InfoRoundedIcon
                    className={styles.infoIcon}
                    onClick={() => setAlertModalOpen(true)}
                  />
                </p>
                <span>- ₹{cartInfo.vipDiscount}</span>
              </div>
            ) : null}

            {getMemberDiscount()?.amount > 0 && (
              <>
                <div className={styles.details}>
                  <p>Member Discount ({getMemberDiscount()?.percentage}%) </p>
                  <span>- ₹{getMemberDiscount()?.amount}</span>
                </div>
              </>
            )}

            {getOfferDetails().message && (
              <div className={styles.details} key="cart-v5-offer-applied">
                <p>
                  {getOfferDetails().message}{" "}
                  {cartInfo?.coupon?.amount && VIP.VIP_Status ? (
                    <InfoRoundedIcon
                      className={styles.infoIcon}
                      onClick={() => setOpenMaxDiscountDrawer(true)}
                    />
                  ) : null}
                </p>
                {getOfferDetails().amount ? (
                  <span>- ₹{getOfferDetails().amount}</span>
                ) : null}
              </div>
            )}
            {getOfferDetails().additional_message && (
              <p
                className={styles.additionalOfferMsg}
                dangerouslySetInnerHTML={{
                  __html: getOfferDetails().additional_message,
                }}
                key="cart-v5-offer-add-message"
              ></p>
            )}

            {paidAmount > 0 ? (
              <div>
                <div
                  // className={`${styles.details} ${styles.amountDetails}`}
                  className={`${styles.details}`}
                  style={{
                    borderRadius: payableAndPaidAmountDiff()
                      ? "0"
                      : "0 0 15px 15px",
                    color : "#31CCB0",
                    background : "#ffffff",
                    padding : "0 15px 10px 15px",
                  }}
                >
                  <p>Already Paid</p>
                  <span>₹{paidAmount}</span>
                </div>

                {payableAndPaidAmountDiff() !== 0 ? (
                  <div
                    className={`${styles.details} ${styles.amountDetails}`}
                    style={{ paddingTop: "10px" }}
                  >
                    <p>
                      {payableAndPaidAmountDiff() > 0
                        ? "Payable Amount"
                        : "Refund Amount"}
                    </p>
                    <span>₹{Math.abs(payableAndPaidAmountDiff())}</span>
                  </div>
                ) : null}
              </div>
            ) : (
              <div
                className={`${styles.details} ${styles.amountDetails}`}
                key="cart-v5-amount-to-pay"
              >
                <p>Amount to be paid</p>
                <span>₹{finalAmount}</span>
              </div>
            )}
          </div>
        ) : (
          <div
            className={`${styles.details} ${styles.amountDetails} ${styles.zeroAmount}`}
          >
            <p>
              {currentStep === 0
                ? "Amount would be calculated in the next step"
                : "Add tests for the patients to get the amount"}
            </p>
            {/* <InfoRoundedIcon className={styles.infoIcon} onClick={() => noAmountInfoHandler()} /> */}
          </div>
        )}

        {updateMessage &&(
          deviceType !== "mobile"?(
            currentStep===3?(
              <>
              <InfoBar SetupdateMessage={SetupdateMessage} payableAndPaidAmountDiff={payableAndPaidAmountDiff()}/>
              </>
            ) : null
          ) : (
            <>
            <InfoBar SetupdateMessage={SetupdateMessage} payableAndPaidAmountDiff={payableAndPaidAmountDiff()}/>
            </>
          )  
        )}

      </div>

      <SwipeableDrawer
        open={openCollectionChargesDrawer}
        onOpen={() => {}}
        onClose={() => {
          setOpenCollectionChargesDrawer(false);
        }}
        anchor={getDrawerAnchor()}
        sx={{
          "& .MuiDrawer-paper": {
            height: getDrawerHeight("auto"),
            borderRadius: getDrawerBorderRadius("15px 15px 0 0"),
            // overflowY: deviceType === 'mobile' ? "visible" : "scroll",
          },
          // "&.MuiDrawer-modal": {
          //   zIndex: "2100",
          // },
        }}
        // ModalProps={{ keepMounted: true, disablePortal: true }}
      >
        <div className={styles.collectionChargesDrawer}>
          <div className={styles.collectionDrawerHeadCont}>
            <h6>Home Collection Charges</h6>
            <RxCross2 onClick={() => setOpenCollectionChargesDrawer(false)} />
          </div>
          <div className={styles.collectionChargesMsgCont}>
            <p
              dangerouslySetInnerHTML={{
                __html: collectionChargesMessage,
              }}
            />
          </div>
        </div>
      </SwipeableDrawer>

      <SwipeableDrawer
        open={openMaxDiscountDrawer}
        anchor={getDrawerAnchor()}
        onClose={() => setOpenMaxDiscountDrawer(false)}
        onOpen={() => setOpenMaxDiscountDrawer(true)}
        sx={{
          "& .MuiDrawer-paper": {
            height: getDrawerHeight("auto"),
            borderRadius: getDrawerBorderRadius("15px 15px 0 0"),
            // overflowY: deviceType === 'mobile' ? "visible" : "scroll",
          },
          // "&.MuiDrawer-modal": {
          //   zIndex: "2100",
          // },
        }}
        // ModalProps={{ keepMounted: true, disablePortal: true }}
      >
        <div className={styles.collectionChargesDrawer}>
          <div className={styles.collectionDrawerHeadCont}>
            <h6>Discount Details</h6>
            <RxCross2 onClick={() => setOpenMaxDiscountDrawer(false)} />
          </div>

          <div className={styles.discountInfoCont}>
            {cartInfo?.coupon?.coupon?.upper_limit_percentage ? (
              <p>
                You can get max{" "}
                {cartInfo?.coupon?.coupon?.upper_limit_percentage}% discount
                with this booking.
              </p>
            ) : null}

            {cartInfo?.coupon?.coupon?.upper_limit ? (
              <p>
                This coupon can give a maximum discount of ₹
                {cartInfo?.coupon?.coupon?.upper_limit}.
              </p>
            ) : null}

            <div className={styles.couponBreakdownDetailsCont}>
              <div className={styles.couponBreakdownDetails}>
                <p>Booking Amount</p>
                <span>
                  ₹
                  {cartInfo.offerPrice +
                    (cartInfo.phleboCost - cartInfo.vipPhleboCostDiscount)}
                </span>
              </div>

              {VIP.VIP_Status && (
                <div className={styles.couponBreakdownDetails}>
                  <p>VIP Discount</p>
                  <span>₹{cartInfo?.vipDiscount}</span>
                </div>
              )}

              <div className={styles.couponBreakdownDetails}>
                <p>Coupon Discount</p>
                <span>₹{cartInfo?.coupon?.amount}</span>
              </div>

              <div className={styles.couponBreakdownDetails}>
                <p>Total Discount</p>
                <span>
                  ₹
                  {(VIP.VIP_Status ? cartInfo?.vipDiscount : 0) +
                    cartInfo?.coupon?.amount}
                </span>
              </div>
            </div>
          </div>
        </div>
      </SwipeableDrawer>

      {alertModalOpen && (
        <AlertModalV5
          open={alertModalOpen}
          setOpen={setAlertModalOpen}
          message={
            "The VIP membership discount is applicable for a maximum of 10 bookings per customer in a calendar month. Your benefits refreshes on 1st of every month"
          }
          btnBackgroundColor={true}
          btnText={"Got it!"}
          onClose={() => {
            setAlertModalOpen(false);
          }}
          onBtnClick={() => {
            setAlertModalOpen(false);
          }}
        />
      )}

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
};

export default PriceDetails;
