import Head from "next/head";
import { CircularProgress, SwipeableDrawer } from "@mui/material";

import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  addAddress,
  updateAddress,
  selectAddressLoading,
} from "../../../src/slice/userSlice";

import {
  getAddressHead,
  getAddressSubhead,
  getDisplayAddress,
} from "./getAddressToDisplay";
import { getDrawerAnchor, getDrawerBorderRadius, ripple } from "../../../shared/utils";
import { RED_MMI_ADDRESS } from "../../../shared/variables";

import { AiOutlineClose } from "react-icons/ai";
import LocationIcon from "../../../assets/svg/addressLocation.svg";
import EditIcon from "../../../assets/svg/edit.svg";
import styles from "./AddressDetails.module.css";
import styles2 from "./SelectMMILocation.module.css";
import DeleteIcon from "../../../assets/svg/DeleteMem.svg";

const AddressDetails = ({
  openAddressDetails,
  setOpenAddressDetails,
  setOpenSelectMMILocation,
  selectedLocation,
  setSelectedLocation,
  addressDetails,
  setAddressDetails,
  setOpenDeleteModal,
  openDeleteModal,
  cityId,
  setIsEditing,
  isEditing,
  setAddNew
}) => {
  const dispatch = useDispatch();
  const [houseNo, setHouseNo] = useState("");
  const [apartmentOrColony, setApartmentOrColony] = useState("");
  const [landmark, setLandmark] = useState("");
  const [addressDispatched, setAddressDispatched] = useState(false);
  const [bookingForToggle, setBookingForToggle] = useState("Home");
  const addressLoading = useSelector(selectAddressLoading);

  useEffect(() => {
    // console.log('useEffect called 2');

    if (addressDetails) {
      setHouseNo(addressDetails?.house_number);
      setApartmentOrColony(addressDetails?.address_line2);
      setLandmark(addressDetails?.street_name);
      setBookingForToggle(addressDetails?.booking_for);
    }
  }, [addressDetails]);

  useEffect(() => {
    if (!addressLoading && addressDispatched) {
      setAddressDetails(null);

      setOpenAddressDetails(false);
    }
  }, [addressLoading]);

  const { locationTitle, addressStr } = getDisplayAddress(selectedLocation)

  console.log("addressDetails", addressDetails);

  const addressSubmitHandler = (e) => {
    
    e.preventDefault();
    let body = {
      // address_line1:
      //   addressDetails?.address_line1 ??
      //   getAddressHead(selectedLocation) +
      //   ", " +
      //   getAddressSubhead(selectedLocation),
      // address_line1: `${addressDetails ? addressDetails?.address_line1 : `${locationTitle}, ${addressStr}`}` ,
      address_line1: `${locationTitle}, ${addressStr}`,
      house_number: houseNo?.trim(),
      address_line2: apartmentOrColony?.trim(),
      street_name: landmark?.trim(),
      customer_pincode:
        addressDetails?.customer_pincode ?? selectedLocation?.pincode ?? "",
        
      // city: addressDetails?.city?.id ?? selectedLocation?.cityId,
      // latitude: addressDetails?.latitude ?? selectedLocation?.lat,
      // longitude: addressDetails?.longitude ?? selectedLocation?.lng,
      latitude: selectedLocation?.geometry?.location?.lat(),
      longitude: selectedLocation?.geometry?.location?.lng(),
      city: cityId,
      booking_for: bookingForToggle,
      app:'web_consumer'
    };
    let addressId = addressDetails?.id || selectedLocation?.addressId;
    if (addressId) {
      dispatch(updateAddress({ id: addressId, body: body }));
    } else {
      body.serialize = true;
      dispatch(addAddress({ body: body }));
    }
    setAddressDispatched(true);
  };

  const backClickHandler = () => {
    if (!addressLoading) {
      if (addressDetails) {
        setOpenAddressDetails(false);
        setAddressDetails(null);
      } else {
        RED_MMI_ADDRESS.initialLocation = true;
        setSelectedLocation({ ...selectedLocation });
        setOpenAddressDetails(false);
        setOpenSelectMMILocation(true);
      }
    }
  };

  console.log("selectedLocation", selectedLocation);

  const editClickHandler = () => {
    if (!addressLoading) {
      RED_MMI_ADDRESS.initialLocation = true;
      if (addressDetails) {
        setIsEditing(true);
        setSelectedLocation({
          ...addressDetails,
          lat: addressDetails?.latitude,
          lng: addressDetails?.longitude,
        });
      } else {
        setSelectedLocation({ ...selectedLocation });
      }
      setOpenAddressDetails(false);
      setOpenSelectMMILocation(true);
    }
  };

  const bookingForOptions = [
    {
      id: 1,
      value: "Home",
    },
    {
      id: 2,
      value: "Parent's",
    },
    {
      id: 3,
      value: "Spouse",
    },
    {
      id: 4,
      value: "Others",
    },
  ];

  const bookingForHandler = (e, value) => {
    ripple(e, 250, 'rgb(224, 246, 250, 0.5)')
    setBookingForToggle(value);
  };

  console.log("addressDetails", addressDetails)

  return (
    <>
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1 interactive-widget=resizes-content"
        />
      </Head>

      <div className={styles.cont}>
        <div className={styles.head}>
          <h6>{addressDetails ? "Edit Address" : "Enter Address Details"}</h6>

          <AiOutlineClose onClick={backClickHandler} />
        </div>
        {/* <span className={styles.subHead}>
          Your sample will be collected as per details
        </span> */}
        <div
          className={`${styles2.mapSelectedLocation} ${styles.selectedLocation}`}
        >
          <LocationIcon />
          <div>
            {/* <span>{getAddressHead(addressDetails ?? selectedLocation)}</span> */}
            {/* <p>{getAddressSubhead(addressDetails ?? selectedLocation)}</p> */}
            <span>{selectedLocation ? locationTitle : addressDetails?.address_line1?.split(", ")[0]}</span>
            <p>{selectedLocation ? addressStr : addressDetails?.address_line1}</p>
          </div>
          <EditIcon onClick={editClickHandler} />
        </div>
        <form
          onSubmit={addressSubmitHandler}
          autoComplete="do-not-autofill"
          className={styles.form__wrapper}
        >
          <div className={styles.inputCont}>
            <h6>Save As*</h6>

            <div>
              {bookingForOptions?.map((b, index) => (
                <div
                  onClick={(e) => bookingForHandler(e, b?.value)}
                  key={b?.id}
                  className={styles.mono__book__option}
                  style={{
                    backgroundColor:
                      b?.value === bookingForToggle ? "#e0f6fa" : "#fff",

                    border: "1px solid",
                    borderColor:
                      b?.value === bookingForToggle ? " #659AC9" : "#d9d9d9",
                  }}
                >
                  {b?.value}
                </div>
              ))}
            </div>
          </div>

          <div className={styles.inputCont}>
            <h6>House No/Flat No.*</h6>
            <input
              id="house-no"
              type="text"
              required
              value={houseNo}
              onChange={(e) => setHouseNo(e.target.value)}
              maxLength={100}
              // autoComplete='do-not-autofill'
              autoFocus
              pattern="^[A-Za-z0-9]+.*$"
              onInvalid={(e) => { e.target.setCustomValidity("Enter a Valid Address") }}
              onInput={(e) => {
                let newValue = e.target.value;
                if (newValue.match(/^[A-Za-z0-9]+.*$/)) {
                  e.target.setCustomValidity("");
                } else {
                  e.target.setCustomValidity("Enter a Valid Address")
                  let trimmedValue = newValue?.trim();
                  if (trimmedValue !== newValue) {
                    // setLandmark(trimmedValue)      //not working if set landmark
                    e.target.value = trimmedValue
                  }
                }
              }}
            />
          </div>
          <div className={styles.inputCont}>
            <h6>Apartment/Building Name/Colony*</h6>
            <input
              id="apartment-or-colony"
              type="text"
              required
              value={apartmentOrColony}
              onChange={(e) => setApartmentOrColony(e.target.value)}
              maxLength={100}
              // autoComplete='do-not-autofill'
              pattern="^[A-Za-z0-9]+.*$"
              onInvalid={(e) => { e.target.setCustomValidity("Enter a Valid Address") }}
              onInput={(e) => {
                let newValue = e.target.value;
                if (newValue.match(/^[A-Za-z0-9]+.*$/)) {
                  e.target.setCustomValidity("");
                } else {
                  e.target.setCustomValidity("Enter a Valid Address")
                  let trimmedValue = newValue?.trim();
                  if (trimmedValue !== newValue) {
                    // setLandmark(trimmedValue)      //not working if set landmark
                    e.target.value = trimmedValue
                  }
                }
              }}
            />
          </div>
          <div className={styles.inputCont}>
            <h6>Landmark*</h6>
            <input
              id="landmark"
              type="text"
              required
              value={landmark}
              onChange={(e) => setLandmark(e.target.value)}
              maxLength={100}
              // autoComplete='do-not-autofill'
              pattern="^[A-Za-z0-9]+.*$"
              onInvalid={(e) => { e.target.setCustomValidity("Enter a Valid Address") }}
              onInput={(e) => {
                let newValue = e.target.value;
                if (newValue.match(/^[A-Za-z0-9]+.*$/)) {
                  e.target.setCustomValidity("");
                } else {
                  e.target.setCustomValidity("Enter a Valid Address")
                  let trimmedValue = newValue?.trim();
                  if (trimmedValue !== newValue) {
                    // setLandmark(trimmedValue)      //not working if set landmark
                    e.target.value = trimmedValue
                  }
                }
              }}
            />
          </div>

          <div className={styles.lower__div}>
            {addressDetails && !!setOpenDeleteModal && (
              <div
                className={styles.del__icon}
                onClick={() => {
                  setOpenDeleteModal(true);
                  setOpenAddressDetails(false);
                }}
              >
                <DeleteIcon />
              </div>
            )}

            <button className={styles2.submitButton}>
              {addressLoading ? (
                <CircularProgress
                  style={{ color: "white" }}
                  size={15}
                  thickness={6}
                />
              ) : addressDetails ? (
                "Save Address" //Details
              ) : (
                "Save Address"
              )}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

const AddressDetailsDrawer = ({
  openAddressDetails,
  setOpenAddressDetails,
  setOpenSelectMMILocation,
  selectedLocation,
  setSelectedLocation,
  addressDetails,
  setAddressDetails,
  setOpenDeleteModal,
  cityId,
  setIsEditing
}) => {

  const addressLoading = useSelector(selectAddressLoading);

  return (
    <SwipeableDrawer
      open={openAddressDetails}
      onOpen={() => setOpenAddressDetails(true)}
      onClose={() => {
        if (!addressLoading) {
          setAddressDetails(null);
          setOpenAddressDetails(false);
        }
      }}
      anchor={getDrawerAnchor()}
      sx={{
        "& .MuiDrawer-paper": {
          borderRadius: getDrawerBorderRadius(),
        },
      }}
      ModalProps={{ keepMounted: false, disablePortal: false }}
    >
      <AddressDetails
        openAddressDetails={openAddressDetails}
        setOpenAddressDetails={setOpenAddressDetails}
        setOpenSelectMMILocation={setOpenSelectMMILocation}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
        addressDetails={addressDetails}
        setAddressDetails={setAddressDetails}
        setOpenDeleteModal={setOpenDeleteModal}
        cityId={cityId}
        setIsEditing={setIsEditing}
      />
    </SwipeableDrawer>
  );
};

export { AddressDetails as default, AddressDetailsDrawer };
