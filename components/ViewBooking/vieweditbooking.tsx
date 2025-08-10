import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { Booking } from "../../src/providers/types";
import { setSelectedAddress } from "../../src/slice/userSlice";
import styles from "./view.module.scss";
import { useCart } from "../../src/providers/cart";
import { useRouter } from "next/router";
import ConfirmModal from "../CartV5/ConfirmModalV5/ConfirmModalV5";
import { useDeviceType } from "../../customHooks";
import DriveFileRenameOutlineIcon from '@mui/icons-material/DriveFileRenameOutline';

type Props = {
  bookingDetails: Booking;
};

declare global {
  interface Window {
    gtag: (param1: string, param2: any, param3: any) => void,
    Moengage: {
      track_event: (param1: string, param2: any) => void;
    }
  }
}

const
  ViewEditBooking = ({ bookingDetails }: Props) => {
    const dispatch = useDispatch();
    const router = useRouter();
    const { cart, loading } = useCart();
    const {
      deleteCart,
      setEditBookingData,
    } = useCart();
    const deviceType = useDeviceType();
    const [modalMsg, setModalMsg] = useState<string>("");
    const [openConfirmModal, setOpenConfirmModal] = useState<boolean>(false);
    const [confirmModalRes, setConfirmModalRes] = useState<boolean>(false);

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




    const editBookingHandler = () => {
      if (cart?.length) {
        setOpenConfirmModal(true)
        setModalMsg("Looks like you already have item(s) in your cart. Editing this booking will lead to loss of items from the cart.")
      } else {
        router.push('/checkout?edit=' + bookingDetails?.pk)
      }
    }

    //----------------Event---------------
    const editBookingClickEvent = () => {
      window?.gtag("event", "rcl_edit_booking_click", {
        screen_name: `https://redcliffelabs.com${router?.asPath}`
      });

      window?.Moengage?.track_event("rcl_edit_booking_click", {
        screen_name: `https://redcliffelabs.com${router?.asPath}`
      });
    }

    return (
      <>
        <div className={styles.edit__tests}>
          <button
            onClick={() => {
              editBookingClickEvent();
              editBookingHandler();
            }}
          >
            <DriveFileRenameOutlineIcon style={{ width: "24px", height: "24px", color: "#f5f5f5", paddingRight: "5px" }} />
            <p>
              Edit Booking
            </p>
          </button>
        </div>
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
export default ViewEditBooking;
