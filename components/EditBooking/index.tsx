import React, { useState, useEffect } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import { useDispatch, useSelector } from "react-redux";
import CallIcon from "@mui/icons-material/Call";
import { SwipeableDrawer } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Booking } from "../../src/providers/types";
import { setSelectedAddress, getVIP_Status } from "../../src/slice/userSlice";

import GrayBorderBox from "../GrayBorderBox";
import PackageDetailsDrawer from "../packageDetailsDrawer/packageDetailsDrawer";
import EditIcon from "/assets/svg/edit_square.svg";

import styles from "./edit.module.scss";
import moment from "moment";
import {
  capitalizeString,
  getBookingItems,
  getDrawerAnchor,
  getDrawerBorderRadius,
  getDrawerHeight,
  getDrawerWidth,
} from "../../shared/utils";
import Modal from "../Modal/Modal";
import CancelBooking from "./CancelBooking";
import TestPackage from "./TestPackage";
import MemberName from "./MemberName";
import Slot from "../CartV5/AddressAndSlot/Slot";
import { useCart } from "../../src/providers/cart";
import { EXPRESS_SLOT } from "../../shared/variables";
import { flattenItems } from "../../helperFunctions/moenage";
import axios from "axios";
import { PrefixApi } from "../../src/slice/PrefixApi";
import PriceDetails from "../ViewBooking/PriceDetails";
import { useRouter } from "next/router";
import ConfirmModal from "../CartV5/ConfirmModalV5/ConfirmModalV5";	
import { useDeviceType } from "../../customHooks";


let slotChangeModalToShow: number | undefined = undefined;

type Props = {
  bookingDetails: Booking;
};

type BookingTitleProps = {
  title: string;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
  setModalMsg?: React.Dispatch<React.SetStateAction<string>>;
  setModalBtnTxt?: React.Dispatch<React.SetStateAction<string>>;
  setCollectionDate?: React.Dispatch<React.SetStateAction<string>>;
  setCollectionSlot?: React.Dispatch<React.SetStateAction<any>>;
  bookingDetails?: Booking;
};

const EditBookingTitle = ({
  title,
  setOpenModal,
  setModalMsg,
  setModalBtnTxt,
  setCollectionDate,
  setCollectionSlot,
  bookingDetails,
}: BookingTitleProps) => {

  const router = useRouter();

  const btnOnClickHandler = () => {
    setOpenModal(true);
    if (title === "time") {
      setCollectionDate(bookingDetails?.collection_date);
      // setCollectionSlot(bookingDetails?.collection_slot);
    } else if (title === "address") {
      // setModalMsg("Contact our support team to get help on this matter.")
      // setModalBtnTxt("8988980606");
      // sessionStorage.setItem('booking-edit', JSON.stringify({ bookingId: bookingDetails?.pk, expiryTime: 108000 }));
      if (setOpenModal) {
        setOpenModal(true);
        setModalMsg("Looks like you already have item(s) in your cart. Editing this booking will lead to loss of items from the cart.")
      } else {
        router.push('/checkout?edit=' + bookingDetails?.pk);
      }
    }
    // @ts-ignore
    window.gtag("event", `edit_booking_${title}`, {
      page_title: "Edit Booking",
    });
  };

  return (
    <div className={styles.edit__title}>
      <h2>Sample Collection {capitalizeString(title)}</h2>
      {(bookingDetails?.phlebo_assign_time === null && title === "time") ||
      title === "address" ? (
        <div className={styles.edit__title__icon} onClick={btnOnClickHandler}>
          <EditIcon style={{ width: "100%", height: "100%" }} />
        </div>
      ) : null}
    </div>
  );
};

const 
EditBooking = ({ bookingDetails }: Props) => {
  const dispatch = useDispatch();
  const router = useRouter();	
  const { cart, loading } = useCart();
  const {
    setCollectionDate,
    setCollectionSlot,
    collectionDate,
    collectionSlot,
    isExpressSlot,
    deleteCart,	
    setEditBookingData,
  } = useCart();

  const deviceType = useDeviceType();	

  const { updateBookingStatus } = useSelector((state: any) => state.BookingSlice);	
  const VIP_Status = useSelector(getVIP_Status);	
  const { userDetails } = useSelector((state: any) => state.loginPageSlice);

  const [showPDP, setShowPDP] = useState(false);
  const [pdpInfo, setPdpInfo] = useState({});

  const [modalMsg, setModalMsg] = useState<string>("");
  const [modalBtnTxt, setModalBtnTxt] = useState<string>("");
  const [openCallModal, setOpenCallModal] = useState<boolean>(false);
  const [openInfoModal, setOpenInfoModal] = useState<boolean>(false);
  const [openRescheduleDrawer, setOpenRescheduleDrawer] =
    useState<boolean>(false);
  const [loader, setLoader] = useState<boolean>(false);
  const [bookingUpdatedSuccessfully, setBookingUpdatedSuccessfully] =
    useState<boolean>(false);

  const [openConfirmModal, setOpenConfirmModal] = useState<boolean>(false);	
  const [confirmModalRes, setConfirmModalRes] = useState<boolean>(false);
  const [showCancelBooking, setShowCancelBooking] = useState<any>(false);

  const sampleCollectionAddress = `${bookingDetails?.customer_address}, ${bookingDetails?.address_line2}, ${bookingDetails?.landmark}, ${bookingDetails?.customer_landmark}`;

  const sampleCollectionDate = moment(bookingDetails?.collection_date).format(
    "Do MMM yyyy"
  );

  const sampleCollectionTime = `${bookingDetails.collection_slot?.start_time1hr} - ${bookingDetails.collection_slot?.end_time1hr}`;

  // setting the customer zone and booking city id in redux
  useEffect(() => {
    dispatch(
      setSelectedAddress({
        city: {
          id: bookingDetails?.cityid,
          customer_zone: bookingDetails?.customer_zone,
        },
      })
    );
    // collectionDate && setCollectionDate(bookingDetails?.collection_date);
  }, [bookingDetails?.customer_zone]);

  // console.log("collection", { collectionDate, collectionSlot });

  // console.log("bookingDetails", bookingDetails);

  useEffect(() => {
    if (updateBookingStatus?.success) {
      if (slotChangeModalToShow === 1) {
        setOpenInfoModal(true);
      } else if (slotChangeModalToShow === -1) {
        setOpenCallModal(true);
      } else if (slotChangeModalToShow === 0) {
        setOpenInfoModal(true);
      }
    }
  }, [updateBookingStatus]);

  const fetchBooking = async (bookingId: number, token: string) => {
    try {
      const { data } = await axios.get(
        `${PrefixApi}booking/customer_booking/?booking_id=${bookingId}`,
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );

      setLoader(false);

      const bookingDetails: Booking = data?.results[0];

      if (bookingDetails?.amount?.receivable_amount < 0) {
        setOpenCallModal(true);
        slotChangeModalToShow = -1;
        setModalMsg("Contact our support team regarding refund");
        setModalBtnTxt("8988980606");
      } else {
        setOpenInfoModal(true);
        slotChangeModalToShow = 1;
        setModalMsg("Booking updated successfully.");
        setModalBtnTxt("Ok, Got it!");
      }
      setBookingUpdatedSuccessfully(true);
    } catch (err: any) {
      throw Error(err);
    }
  };

  const updateBookingHandler = async (booking: {
    id: number;
    token: string;
    body: { collection_date: string; collection_slot: number };
  }) => {
    try {
      setLoader(true);
      const { data } = await axios.put(
        `${PrefixApi}booking/customer_booking/${booking.id}/?_v=2`,
        booking.body,
        {
          headers: {
            Authorization: `Token ${booking.token}`,
          },
        }
      );
      if (data?.success === true) {
        setTimeout(() => {
          fetchBooking(booking.id, booking.token);
        }, 1000);
      }
    } catch (err: any) {
      console.log(err);
    }
  };

  useEffect(() => {	
    if (confirmModalRes) {	
      deleteCart()	
    }	
  }, [confirmModalRes])	

  useEffect(() => {	
    if (!loading && confirmModalRes && cart?.length === 0) {	
      setConfirmModalRes(false)	
      router.push('/checkout?edit=' + bookingDetails?.pk)	
    }	
  }, [loading])	

  useEffect(() => {	
    //--------Default device type is mobile. bookingDetails check is to give time for correct device type initialization-------------	
    if (deviceType === 'mobile' && bookingDetails?.pk)	
      if (sessionStorage.getItem('booking-edit')) {	
        window.sessionStorage.removeItem('booking-edit')	
        deleteCart();	
        setEditBookingData(null);	
      }	
  }, [deviceType, bookingDetails])

  const rescheduleBookingHandler = (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.preventDefault();
    let bookingCollectionCharges: number =
      bookingDetails?.amount?.phlebo_cost ?? 0;
    let bookingPrice: number = bookingDetails?.amount?.total_amount;
    let rescheduleCollectionCharges: number = 0;
    if (isExpressSlot(collectionSlot)) {
      rescheduleCollectionCharges = EXPRESS_SLOT.charges;
    } else if (VIP_Status || bookingDetails?.amount?.subscription_amount) {
      rescheduleCollectionCharges = 0;
    } else if (bookingPrice < collectionSlot?.minimum_amount_phlebo_cost) {
      rescheduleCollectionCharges = collectionSlot?.phlebo_cost;
    }

    if (rescheduleCollectionCharges > bookingCollectionCharges) {
      // setOpenInfoModal(true);
      slotChangeModalToShow = 1;
      setModalMsg(
        "You can pay the additional amount on sample collection or via sms"
      );
      setModalBtnTxt("Ok, Got it!");
    } else if (rescheduleCollectionCharges < bookingCollectionCharges) {
      // setOpenCallModal(true);
      if (bookingDetails?.amount?.receivable_amount < 0) {
        slotChangeModalToShow = -1;
        setModalMsg("Contact our support team regarding refund");
        setModalBtnTxt("8988980606");
      } else {
        slotChangeModalToShow = 1;
        setModalMsg("Booking updated successfully.");
        setModalBtnTxt("Ok, Got it!");
      }
    } else {
      slotChangeModalToShow = 0;
      setModalMsg("Slot is Resheduled");
      setModalBtnTxt("Ok");
    }

    updateBookingHandler({
      id: bookingDetails?.pk,
      token: userDetails?.user?.token,
      body: {
        collection_date: collectionDate,
        collection_slot: collectionSlot?.id,
      },
    });

    // @ts-ignore
    window.gtag("event", "edit_booking_time_popup", {
      page_title: "Edit Booking",
    });
  };

  const cancelBookingHandler = (bookingDetails: Booking) => {
    setShowCancelBooking(true);
    // @ts-ignore
    window.gtag("event", "cancel_booking", {
      page_title: "Edit Booking",
    });

    // @ts-ignore
    // window.gtag("event", "refund", {
    //   currency: "USD",
    //   transaction_id: bookingDetails?.pk + "",
    //   value: bookingDetails?.amount?.paid_amount,
    //   items: getBookingItems(bookingDetails)
    // });

    // @ts-ignore
    if (window.Moengage) {
      // @ts-ignore
      Moengage.track_event("refund", {
        currency: "INR",
        transaction_id: bookingDetails?.pk,
        value: bookingDetails?.amount?.paid_amount,
        affiliation: "Redcliffe labs",
        items: flattenItems(getBookingItems(bookingDetails)),
      });
    }
  }

  const editBookingHandler = () => {
    if (cart?.length) {
      setOpenConfirmModal(true)
      setModalMsg("Looks like you already have item(s) in your cart. Editing this booking will lead to loss of items from the cart.")
    } else {
      router.push('/checkout?edit=' + bookingDetails?.pk)
    }
  }


  const onCloseModal = () => {
    setOpenInfoModal(false);
    setOpenCallModal(false);
    setTimeout(() => {
      setModalMsg("");
      setModalBtnTxt("");
    }, 500);
    if (bookingUpdatedSuccessfully) {
      window.location.reload();
    }
  };

  return (
    <>
      <div className={styles.edit}>
        <GrayBorderBox className={styles.edit__container}>
          <EditBookingTitle
            title="address"
            setOpenModal={cart?.length ? setOpenConfirmModal : null}
            setModalMsg={setModalMsg}
            setModalBtnTxt={setModalBtnTxt}
            bookingDetails={bookingDetails}
          />
          <p>{sampleCollectionAddress}</p>
        </GrayBorderBox>

        <GrayBorderBox className={styles.edit__container}>
          <EditBookingTitle
            title="time"
            setOpenModal={setOpenRescheduleDrawer}
            setCollectionDate={setCollectionDate}
            setCollectionSlot={setCollectionSlot}
            bookingDetails={bookingDetails}
          />
          <p>
            {sampleCollectionDate} | {sampleCollectionTime}
          </p>
        </GrayBorderBox>

        <div className={styles.edit__tests}>
          <h2>Tests</h2>
          <p
            onClick={() => {
              // setOpenInfoModal(true);
              // setModalMsg(
                // "You can modify your tests by adding or removing them while the sample collection is taking place."
              // );
              // setModalBtnTxt("Ok, Got it!");
              // @ts-ignore

              editBookingHandler();
              window.gtag("event", "edit_booking_test", {
                page_title: "Edit Booking",
              });
            }}
          >
            Edit Tests
          </p>
        </div>

        {/* main member */}
        <GrayBorderBox className={styles.edit__tests__container}>
          <div className={styles.edit__tests__member}>
            {/* member name, age, and gender */}
            <MemberName
              bookingDetails={bookingDetails}
              // setOpenModal={setOpenInfoModal}
              // setModalMsg={setModalMsg}
              // setModalBtnTxt={setModalBtnTxt}
              onEditClick={editBookingHandler}
              showEditIcon={true}
            />
            {/* member packages */}
            <div className={styles.edit__tests__member__packages}>
              {bookingDetails?.packages?.map((packageItem, index) => {
                return (
                  <TestPackage
                    key={index}
                    packageItem={packageItem}
                    onClick={() => {
                      setShowPDP(true);
                      setPdpInfo(packageItem);
                    }}
                  />
                );
              })}
            </div>
          </div>
        </GrayBorderBox>

        {/* addtional member */}
        {bookingDetails?.additional_members?.length === 0 ? null : (
          <div className={styles.edit__tests__member__additional}>
            {bookingDetails?.additional_members?.map(
              (member: any, index: any) => {
                return (
                  <>
                    {member?.booking_status !== "cancelled" &&
                    member?.pickup_status !== "cancelled" ? (
                      <GrayBorderBox
                        className={styles.edit__tests__container}
                        key={index}
                      >
                        <div className={styles.edit__tests__member}>
                          {/* member name, age, and gender */}
                          <MemberName
                            bookingDetails={member}
                            // setOpenModal={setOpenInfoModal}
                            // setModalMsg={setModalMsg}
                            // setModalBtnTxt={setModalBtnTxt}
                            onEditClick={editBookingHandler}
                            showEditIcon={true}
                          />
                          {/* member packages */}
                          <div className={styles.edit__tests__member__packages}>
                            {member?.packages?.map(
                              (packageItem: any, index: any) => {
                                return (
                                  <TestPackage
                                    key={index}
                                    packageItem={packageItem}
                                    onClick={() => {
                                      setShowPDP(true);
                                      setPdpInfo(packageItem);
                                    }}
                                  />
                                );
                              }
                            )}
                          </div>
                        </div>
                      </GrayBorderBox>
                    ) : null}
                  </>
                );
              }
            )}
          </div>
        )}

        {/* Price Details */}
        <div className={styles.price_detail_container} >
        <PriceDetails bookingDetails={bookingDetails} showDownloadInvoiceBtn = {false} />
        </div>

        {/* cancel booking */}
        {bookingDetails?.phlebo_assign_time === null && (
          <div className={styles.edit__cancelBooking}>
            <button
              type="button"
              onClick={() => cancelBookingHandler(bookingDetails)}
            >
              Cancel Booking
            </button>
          </div>
        )}
      </div>

      {/* Info Modal */}
      <Modal
        open={openInfoModal}
        setOpen={setOpenInfoModal}
        onClose={onCloseModal}
      >
        <div
          className={styles.edit__booking__close}
          onClick={() => onCloseModal()}
        >
          <CloseIcon style={{ fill: "#fff" }} />
        </div>
        <div className={styles.edit__booking}>
          <p>{modalMsg}</p>
          <button type="button" onClick={() => onCloseModal()}>
            {modalBtnTxt}
          </button>
        </div>
      </Modal>

      {/* Call modal */}
      <Modal
        open={openCallModal}
        setOpen={setOpenCallModal}
        onClose={onCloseModal}
      >
        <div className={styles.edit__booking}>
          <div
            className={styles.edit__booking__close}
            onClick={() => {
              onCloseModal();
              // @ts-ignore
              window.gtag("event", "edit_booking_address_popup", {
                page_title: "Edit Booking",
              });
            }}
          >
            <CloseIcon style={{ fill: "#fff" }} />
          </div>
          <p>{modalMsg}</p>
          <button
            type="button"
            onClick={() => {
              // onCloseModal();
              // @ts-ignore
              window.gtag("event", "edit_booking_address_popup", {
                page_title: "Edit Booking",
              });
            }}
          >
            <a href={"tel:" + modalBtnTxt}>
              {/* @ts-ignore */}
              <CallIcon fontSize={"19"} />
              <span>Call {modalBtnTxt}</span>
            </a>
          </button>
        </div>
      </Modal>

      {/* booking reschedule drawer */}
      <SwipeableDrawer
        anchor={getDrawerAnchor()}
        onClose={() => setOpenRescheduleDrawer(false)}
        onOpen={() => setOpenRescheduleDrawer(true)}
        open={openRescheduleDrawer}
        sx={{
          "& .MuiDrawer-paper": {
            minWidth: getDrawerWidth(),
            borderRadius: getDrawerBorderRadius("15px 15px 0 0", "0"),
            height: getDrawerHeight("80vh", "100vh"),
            overflow: "hidden",
          },
        }}
        ModalProps={{ keepMounted: false, disablePortal: false }}
      >
        <div className={styles.edit__reschedule}>
          <div className={styles.edit__reschedule__top}>
            <h2>Reschedule Booking</h2>
            <CloseIcon
              className={styles.edit__reschedule__close}
              onClick={() => setOpenRescheduleDrawer(false)}
            />
          </div>

          {/* same component as cart, yet to be added */}

          <Slot
            bookingData={{
              collectionDate: bookingDetails?.collection_date,
              collectionSlot: bookingDetails?.collection_slot,
              editAsVIP:
                VIP_Status || bookingDetails?.amount?.subscription_amount,
            }}
            message={null}
          />
          <div className={styles.edit__reschedule__btn}>
            <button
              style={
                collectionSlot === null
                  ? { cursor: "not-allowed", background: "#b7b6b6" }
                  : {}
              }
              type="submit"
              onClick={rescheduleBookingHandler}
              disabled={!collectionSlot}
            >
              {loader ? (
                <CircularProgress
                  size={"15px"}
                  thickness={6}
                  style={{ color: "white" }}
                />
              ) : (
                "Confirm"
              )}
            </button>
          </div>
        </div>
      </SwipeableDrawer>

      {/* Cancel Booking Drawer */}
      {showCancelBooking && (
        <CancelBooking
          showCancelBooking={showCancelBooking}
          setShowCancelBooking={setShowCancelBooking}
          bookingDetails={bookingDetails}
          setOpenRescheduleDrawer={setOpenRescheduleDrawer}
          setCollectionDate={setCollectionDate}
          setCollectionSlot={setCollectionSlot}
        />
      )}

      {/* @ts-ignore */}
      <PackageDetailsDrawer
        setShowPackageDetailsDrawer={setShowPDP}
        packageDetails={pdpInfo}
        showPackageDetailsDrawer={showPDP}
      />

<ConfirmModal	
        confirmMsg={modalMsg}	
        openConfirmModal={openConfirmModal}	
        setOpenConfirmModal={setOpenConfirmModal}	
        setConfirmModalRes={setConfirmModalRes}	
        showCircularProgress={loading}	
      />
    </>
  );
};

export default EditBooking;
