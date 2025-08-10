import React from "react";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Image from "next/legacy/image";

import MobileTitleBar from "../../components/mobileTitleBar/mobileTitleBar";
import FetchMMIScript from "../../components/CartV2/Address/FetchMMIScript";
import { SelectMMILocationDrawer } from "../../components/CartV2/AddEditAddressV2/SelectMMILocation";
import { AddressDetailsDrawer } from "../../components/CartV2/AddEditAddressV2/AddressDetails";
import LoginButton from "../../components/loginButton/loginButton";
import ShimmerCard from "../../components/shimmerCard/shimmerCard";
import ConfirmModal from "../../components/Prescription/confirm-modal/confirmModal";
import AlertSnackbar from "../../components/CartV2/AlertSnackbar/AlertSnackbar";

import { getAddresses, selectAddresses, selectAddressLoading, deleteAddress } from "../../src/slice/userSlice";
import { selectUserDetails } from "../../src/slice/LoginPageSlice";
import { useCart } from "../../src/providers/cart";

import { isMobile, ripple } from "../../shared/utils";
import { RED_MMI_ADDRESS } from "../../shared/variables";

import DeleteIcon from "../../assets/svg/cart-delete.svg"
import EditIcon from "../../assets/svg/edit-pencil.svg"
import styles from "./myaddress.module.css";
import dynamic from "next/dynamic";

const DesktopHeaderV2 = dynamic(() => import('../../components/headerV2/desktopHeader/desktopHeader'))

const MyAddress = () => {

  const dispatch = useDispatch();
  const { setErrorMessage, errorMessage } = useCart()

  const [openAddressDetailsDrawer, setOpenAddressDetailsDrawer] = useState(false);
  const [openSelectMMILocationDrawer, setOpenSelectMMILocationDrawer] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null); //can be used empty string
  const [addressToEdit, setAddressToEdit] = useState(null);
  const [addressToDelete, setAddressToDelete] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const addresses = useSelector(selectAddresses);
  const addressLoading = useSelector(selectAddressLoading);
  const userDetails = useSelector(selectUserDetails)

  useEffect(() => {
    if (userDetails?.user?.token && !addresses) {
      dispatch(getAddresses())
    }
  }, [userDetails])

  useEffect(() => {
    if (confirmDelete) {
      dispatch(deleteAddress({ addressId: addressToDelete?.id }))
    }
  }, [confirmDelete])

  useEffect(() => {
    if (!addressLoading && addressToDelete) {
      setAddressToDelete(null);
      setConfirmDelete(false);
    }
  }, [addressLoading])

  const editClickHandler = (e, address) => {
    ripple(e, 250);
    setAddressToEdit({ ...address })
    setOpenAddressDetailsDrawer(true);
  }

  const addClickHandler = (e) => {
    ripple(e, 250);
    if (selectedLocation)
      RED_MMI_ADDRESS.initialLocation = true;
    setOpenSelectMMILocationDrawer(true);
  }

  const deleteClickHandler = (e, address) => {
    ripple(e, 250);
    setAddressToDelete(address);
  }

  return (
    <>
      {!isMobile() ? <DesktopHeaderV2 /> : null}
      <div className="mobileOnDesk_background">
        <div className={`${styles.main_container} mobileOnDesk`}>
          <MobileTitleBar title={"My Addresses"} />
          {addresses ? (
            userDetails?.user?.token ? (
              <>
                {addresses?.filter((address) => (address?.latitude ? true : false))?.length > 0 ? (
                  <div className={styles.card_main_container}>
                    {addresses
                      ?.filter((address) => (address?.latitude ? true : false))
                      ?.map((address) => {
                        return (
                          <div key={address.id} className={styles.card_div}>
                            <div className={styles.card_div1}>
                              <span>{address.house_number}</span>
                              <div className={styles.card_images_main_div}>
                                <div className={styles.card_image_div} onClick={(e) => editClickHandler(e, address)}>
                                  <EditIcon />
                                </div>
                                <div className={styles.card_image_div} onClick={(e) => deleteClickHandler(e, address)}>
                                  <DeleteIcon />
                                </div>
                              </div>
                            </div>
                            <div className={styles.card_div2}>
                              <span>{address?.address_line2}, {address?.street_name}, </span>
                              <span>{address?.address_line1}</span>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                ) : (
                  <div className={styles.main_container_empty_screen}>
                    <div className={styles.empty_screen_image_div}>
                      <Image
                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/242c4caf-e0aa-442f-8aff-1bf5ecc39ef4.png"
                        height={246}
                        width={246}
                        layout="responsive"
                      />
                    </div>
                    <span>You don’t have any saved <br />addressess</span>
                  </div>
                )}
                <button
                  className={styles.addAddress_btn_div}
                  onClick={addClickHandler}
                >
                  Add Address
                </button>
              </>
            ) : (
              <LoginButton message={"Log In to view saved addresses"} />
            )) : (
            Array.from(Array(4), x => null).map((val, index) => (
              <ShimmerCard forceShimmer={true} />
            )))
          }
        </div>
      </div>

      <SelectMMILocationDrawer
        openSelectMMILocation={openSelectMMILocationDrawer}
        setOpenSelectMMILocation={setOpenSelectMMILocationDrawer}
        setOpenAddressDetails={setOpenAddressDetailsDrawer}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
        addressDetails={addressToEdit}
        setAddressDetails={setAddressToEdit}
      />

      <AddressDetailsDrawer
        openAddressDetails={openAddressDetailsDrawer}
        setOpenAddressDetails={setOpenAddressDetailsDrawer}
        setOpenSelectMMILocation={setOpenSelectMMILocationDrawer}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
        addressDetails={addressToEdit}
        setAddressDetails={setAddressToEdit}
      />

      <ConfirmModal
        openConfirmModal={addressToDelete}
        setOpenConfirmModal={setAddressToDelete}
        confirmMsg={"Do you want to delete the address"}
        setConfirmModalRes={setConfirmDelete}
        showCircularProgress={addressLoading}
      />

      <FetchMMIScript />

      <AlertSnackbar message={errorMessage} setMessage={setErrorMessage} id={"myaddress"} autoHideTime={5000} />
    </>
  );
};

export default MyAddress;