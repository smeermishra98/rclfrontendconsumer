/* eslint-disable unused-imports/no-unused-imports */
import { SelectMMILocationDrawer } from "../../CartV2/AddEditAddressV2/SelectMMILocation";
import { AddressDetailsDrawer } from "../../CartV2/AddEditAddressV2/AddressDetails";
import EntryExitTransition from "../../EntryExitTransition/EntryExitTransition";
import DeleteAddress from "../../CartV2/AddEditAddressV2/DeleteAddress/DeleteAddress";
import GoogleMaps from "../../GoogleMaps";
import AddressInfoDrawer from "../../GoogleMaps/AddressInfoDrawer";
import FetchMMIScript from "../../CartV2/Address/FetchMMIScript";
import ShimmerCard from "../../shimmerCard/shimmerCard";
import CustomLoader from "../CustomLoader/CustomLoader";
import { Radio } from "@mui/material";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useDeviceType, useLoggedIn } from "../../../customHooks";

import {
  getAddresses,
  selectAddresses,
  setSelectedAddress,
  selectSelectedAddress,
  setAddressAddedFromCart,
} from "../../../src/slice/userSlice";
import { setCity, getCity } from "../../../src/slice/citySlice";

import { ripple } from "../../../shared/utils";
import { scrollToSlots } from "./Slot";
import { RED_MMI_ADDRESS, RED_DEFAULT_CITY } from "../../../shared/variables";

import EditIcon from "../../../assets/svg/edit.svg";
import styles from "./Address.module.css";
import { useCart } from "../../../src/providers/cart";

const Address = ({ currentStep, cartErrorMessage, showAlertModal, type }) => {
  const dispatch = useDispatch();
  const isLoggedIn = useLoggedIn();
  const deviceType = useDeviceType();
  const { editBookingData, setEditBookingData } = useCart();

  const [openSelectMMILocationDrawer, setOpenSelectMMILocationDrawer] =
    useState(false);
  const [openAddressDetailsDrawer, setOpenAddressDetailsDrawer] =
    useState(false);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [addressToEdit, setAddressToEdit] = useState(null);
  const [highlightError, setHighlightError] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [addressInitialized, setAddressInitialized] = useState(false);
  const [cityId, setCityId] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [addressDetailsType, setAddressDetailsType] = useState(""); // "add" | "edit"
  const [locationInfo, setLocationInfo] = useState({
    title: "",
    description: "",
  });
  const [existingAddressInfo, setExistingAddressInfo] = useState({});

  const addresses = useSelector(selectAddresses);
  const selectedAddress = useSelector(selectSelectedAddress);
  const city = useSelector(getCity);

  const router = useRouter();

  useEffect(() => {
    if (selectedAddress && !editBookingData?.address) {
      if (selectedAddress?.city?.display_name?.replaceAll(" ", "_") !== city) {
        if (
          addresses?.length &&
          addresses[0]?.city?.display_name?.replaceAll(" ", "_") === city
        ) {
          dispatch(setSelectedAddress(addresses[0]));
        } else dispatch(setSelectedAddress(null));
      }
    }
    !addressInitialized && setAddressInitialized(true);
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      !addresses && dispatch(getAddresses());
    }
  }, [isLoggedIn]);

  useEffect(() => {
    if (selectedAddress && addressInitialized) {
      let city =
        selectedAddress?.city?.display_name?.replaceAll(" ", "_") ??
        RED_DEFAULT_CITY;
      dispatch(setCity(city));
      localStorage.setItem("city", city);
    }
  }, [selectedAddress]);

  useEffect(() => {
    if (addresses && editBookingData?.address) {
      let found = false;
      let address = null;
      for (let index = 0; index < addresses?.length; index++) {
        address = addresses[index];
        if (
          address?.latitude === editBookingData?.address?.latitude &&
          address?.longitude === editBookingData?.address?.longitude &&
          address?.address_line2 === editBookingData?.address?.address_line2 &&
          address?.house_number === editBookingData?.address?.house_number &&
          address?.street_name === editBookingData?.address?.street_name
        ) {
          found = true;
          break;
        }
      }

      if (found) {
        dispatch(setSelectedAddress(address));

        setEditBookingData({ ...editBookingData, address: null });

        return;
      } else {
        setEditBookingData({
          ...editBookingData,
          address: null,
          collectionDate: "",
          collectionSlot: null,
        });
      }
    }

    if (addresses?.length === 0 && window.location.href.includes("/checkout")) {
      addAddressClickHandler(null);
      return;
    }

    if (
      addresses?.length &&
      !selectedAddress &&
      addresses[0]?.city?.display_name?.replaceAll(" ", "_") === city
    ) {
      dispatch(setSelectedAddress(addresses[0]));
    }

    // let ele = document.getElementById('cart-v5-address-' + selectedAddress?.id);
    // if (ele) {
    //   setTimeout(() => {
    //     deviceType === 'mobile'
    //       ? ele.scrollIntoView({ behavior: 'smooth' })
    //       : window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
    //   }, 500)
    // }
    window.scrollTo({ top: 0, left: 0 });
  }, [addresses?.length, editBookingData?.address]);

  // useEffect(() => {
  //   if (cartErrorMessage === RED_CART_V5_MESSAGES.address) {
  //     showAlertModal && !highlightError && setHighlightError(true);
  //   } else {
  //     highlightError && setHighlightError(false);
  //   }
  // }, [cartErrorMessage, showAlertModal])

  const addressClickHandler = (e, address) => {
    if (!editBookingData?.phleboAssignTime) {
      setSelectedLocation(address);
      if (e.target.id === address?.id + "-edit") {
        setAddressDetailsType("edit");
        // setExistingAddressInfo(address);
        setAddressToEdit({ ...address });
        setOpenAddressDetailsDrawer(true);
        editAddressEvent(address?.id);
      } else {
        ripple(e, 300, "rgb(245, 245, 245, 0.5)");
        selectedAddress?.id !== address?.id &&
          dispatch(setSelectedAddress(address));
        setHighlightError(false);
        // setOpenAddressDetailsDrawer(true);
        // scrollToSlots(deviceType, 'smooth');
      }
    }
  };

  // const addressClickHandler = (e, address) => {
  //   setAddressDetailsType("edit");
  //   setSelectedLocation(address);
  //   setOpenAddressDetailsDrawer(true);
  // }

  useEffect(() => {
    if (addingNewAddress === true) {
      dispatch(setSelectedAddress(addresses[0]));
    }
  }, [addresses?.length]);

  const [addingNewAddress, setAddingNewAddress] = useState(false);

  const addAddressClickHandler = (e) => {
    setAddingNewAddress(true);

    setAddressDetailsType("add");
    e && ripple(e, 250);
    if (selectedLocation) RED_MMI_ADDRESS.initialLocation = true;
    setOpenSelectMMILocationDrawer(true);
  };

  useEffect(() => {
    if (router.asPath !== "/checkout#address-slot") {
      setAddressDetailsType("");
      setOpenAddressDetailsDrawer(false);
      setAddingNewAddress(false);
    }
  }, [router.isReady, router]);


  // ------------------------------------------------Events-------------------------------------------
  const addMoreAddressEvent = () => {
    window?.gtag("event", "rcl_add_address_click", {
      page_title: "Address & Time",
    });

    window?.Moengage?.track_event("rcl_add_address_click", {
      page_title: "Address & Time",
    });

  }

  const editAddressEvent = (id) => {
    window?.gtag("event", "rcl_edit_address_click", {
      address_id: id,
      page_title: "Address & Time"
    });

    window?.Moengage?.track_event("rcl_edit_address_click", {
      address_id: id,
      page_title: "Address & Time"
    });

  }

  // ------------------------------------------------End Events-------------------------------------------

  return (
    <>
      {currentStep === 2 && (
        <>
          {!addresses ? (
            [1, 2, 3].map((val, index) => (
              <ShimmerCard
                key={index}
                forceShimmer={true}
                cardHeight={"120px"}
                cardBorderRadius={"15px"}
                cardWidth={deviceType === "mobile" ? "90vw" : "100%"}
              />
            ))
          ) : (
            <>
              {addresses?.length ? (
                <div id="address-container" className={styles.addressesCont}>
                  <>
                    {addresses.map((address, index) => (
                      <div
                        key={address?.id}
                        id={"cart-v5-address-" + address?.id}
                        className={styles.addressCont}
                        onClick={(e) => addressClickHandler(e, address)}
                        style={{
                          border:
                            type === "Profile"
                              ? "1px solid #d9d9d9"
                              : address?.id === selectedAddress?.id
                              ? "1px solid #235b8e"
                              : "1px solid #D9D9D9",
                          backgroundColor:
                            type === "Profile"
                              ? "white"
                              : address?.id === selectedAddress?.id
                              ? "#F5F5F5"
                              : "white",
                          cursor: editBookingData?.phleboAssignTime
                            ? "not-allowed"
                            : "pointer",
                        }}
                      >
                        {type !== "Profile" ? (
                          <div style={{ position: "relative" }}>
                            <Radio
                              checked={
                                selectedAddress?.id === address?.id &&
                                !highlightError
                              }
                              onChange={() => {}}
                              value={address?.id}
                              sx={{
                                // color: '#2F3032',
                                flexShrink: 0,
                                padding: "0",
                                "&.Mui-checked": {
                                  color: "#0E3F6C",
                                },
                                "& .MuiSvgIcon-root": {
                                  fontSize: "24px",
                                },
                                color: highlightError
                                  ? "transparent"
                                  : "rgba(0, 0, 0, 0.6)",
                                zIndex: 1,
                              }}
                            />
                            {highlightError && (
                              <CustomLoader
                                style={{
                                  height: "20px",
                                  width: "20px",
                                  borderRadius: "50%",
                                  top: "2px",
                                  left: "2px",
                                  position: "absolute",
                                  zIndex: 0,
                                }}
                                thickness={"6px"}
                                delay={500}
                                duration={1000}
                                primaryColor="#e5184e"
                                updateVariables={index === 0}
                                innerBorderRadius={"50%"}
                                iterations={1}
                              />
                            )}
                          </div>
                        ) : null}
                        <div className={styles.addressName}>
                          <span>{address?.booking_for || "Home"}</span>
                          <p
                            style={{
                              color: type === "Profile" ? "#2F3032" : "#9d9fa1",
                            }}
                          >
                            {address?.house_number}, {address?.address_line2},{" "}
                            {address?.street_name},
                          </p>
                          <p
                            style={{
                              color: type === "Profile" ? "#2F3032" : "#9d9fa1",
                            }}
                          >
                            {address?.address_line1}
                          </p>
                        </div>
                        <EditIcon
                          id={address?.id + "-edit"}
                          className={styles.addressEdit}
                          style={{
                            color: type === "Profile" ? "#2F3032" : "#0e3f6c",
                            cursor: editBookingData?.phleboAssignTime
                              ? "not-allowed"
                              : "pointer",
                          }}
                        />
                      </div>
                    ))}
                  </>
                </div>
              ) : null}
              <div className={styles.addButtonCont}>
                <button
                  className={styles.addButton}
                  style={{
                    border: highlightError
                      ? "2px solid #e5184e"
                      : "1px solid #235B8E",
                    color: highlightError ? "#e5184e" : "#235B8E",
                    cursor: editBookingData?.phleboAssignTime
                      ? "not-allowed"
                      : "pointer",
                  }}
                  disabled={editBookingData?.phleboAssignTime ? true : false}
                  onClick={()=>{addMoreAddressEvent(),addAddressClickHandler()}}
                >
                  + Add Address
                </button>
              </div>
            </>
          )}

          <GoogleMaps
            openDrawer={openSelectMMILocationDrawer}
            setOpenDrawer={setOpenSelectMMILocationDrawer}
            selectedLocation={selectedLocation}
            setSelectedLocation={setSelectedLocation}
            setOpenAddressDetailsDrawer={setOpenAddressDetailsDrawer}
            setCityId={setCityId}
            setIsEditing={setIsEditing}
            isEditing={isEditing}
            setAddressDetails={setAddressToEdit}
            setAddingNewAddress={setAddingNewAddress}
            addingNewAddress={addingNewAddress}
            addressDetailsType={addressDetailsType}
            setAddressDetailsType={setAddressDetailsType}
            locationInfo={locationInfo}
            setLocationInfo={setLocationInfo}
            setExistingAddressInfo={setExistingAddressInfo}
          />

          <AddressInfoDrawer
            openDrawer={openAddressDetailsDrawer}
            setOpenDrawer={setOpenAddressDetailsDrawer}
            selectedLocation={selectedLocation}
            setSelectedLocation={setSelectedLocation}
            addressDetailsType={addressDetailsType}
            setAddressDetailsType={setAddressDetailsType}
            setOpenMapDrawer={setOpenSelectMMILocationDrawer}
            isEditing={isEditing}
            setIsEditing={setIsEditing}
            locationInfo={locationInfo}
            setLocationInfo={setLocationInfo}
            existingAddressInfo={existingAddressInfo}
            setExistingAddressInfo={setExistingAddressInfo}
            cityId={cityId}
            setOpenDeleteModal={setOpenDeleteModal}
            setAddingNewAddress={setAddingNewAddress}
          />

          {/* <SelectMMILocationDrawer
            openSelectMMILocation={openSelectMMILocationDrawer}
            setOpenSelectMMILocation={setOpenSelectMMILocationDrawer}
            setOpenAddressDetails={setOpenAddressDetailsDrawer}
            selectedLocation={selectedLocation}
            setSelectedLocation={setSelectedLocation}
            addressDetails={addressToEdit}
            setAddressDetails={setAddressToEdit}
          /> */}

          {/* <AddressDetailsDrawer
            openAddressDetails={openAddressDetailsDrawer}
            setOpenAddressDetails={setOpenAddressDetailsDrawer}
            setOpenSelectMMILocation={setOpenSelectMMILocationDrawer}
            selectedLocation={selectedLocation}
            setSelectedLocation={setSelectedLocation}
            addressDetails={addressToEdit}
            setAddressDetails={setAddressToEdit}
            setOpenDeleteModal={type === 'Profile' ? setOpenDeleteModal : undefined}
            openDeleteModal={openDeleteModal}
            cityId={cityId}
            setIsEditing={setIsEditing}
            isEditing={isEditing}
            setAddingNewAddress={setAddingNewAddress}
            addingNewAddress={addingNewAddress}
          /> */}

          <DeleteAddress
            addressDetails={existingAddressInfo}
            open={openDeleteModal}
            setOpen={setOpenDeleteModal}
            setOpenAddressDetails={setOpenAddressDetailsDrawer}
          />
          <FetchMMIScript />
        </>
      )}
    </>
  );
};

Address.defaultProps = {
  currentStep: 2,
  cartErrorMessage: "",
  showAlertModal: false,
};

export default Address;
