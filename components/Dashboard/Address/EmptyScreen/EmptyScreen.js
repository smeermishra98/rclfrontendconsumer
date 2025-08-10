import React, { useState } from "react";
import styles from "./EmptyScreen.module.css";
import Image from "next/image";
import { RED_MMI_ADDRESS } from "../../../../shared/variables";
import { ripple } from "../../../../shared/utils";
// import { SelectMMILocationDrawer } from "../../../CartV2/AddEditAddressV2/SelectMMILocation";
// import FetchMMIScript from "../../../CartV2/Address/FetchMMIScript";
// import { AddressDetailsDrawer } from "../../../CartV2/AddEditAddressV2/AddressDetails";
import GoogleMaps from "../../../GoogleMaps";
import AddressInfoDrawer from "../../../GoogleMaps/AddressInfoDrawer";

function EmptyScreen() {
  let imgSrc =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/323d2e21-cd25-4021-8092-2c25de192281.png";

  const [selectedLocation, setSelectedLocation] = useState("");
  const [openSelectMMILocationDrawer, setOpenSelectMMILocationDrawer] =
    useState(false);
  const [addressToEdit, setAddressToEdit] = useState(null);
  const [openAddressDetailsDrawer, setOpenAddressDetailsDrawer] =
    useState(false);
    const [cityId, setCityId] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [addressDetailsType, setAddressDetailsType] = useState("");
  const [addingNewAddress, setAddingNewAddress] = useState(false);
  const [locationInfo, setLocationInfo] = useState({
    title: "",
    description: "",
  });
  const [existingAddressInfo, setExistingAddressInfo] = useState({});
  const [openDeleteModal, setOpenDeleteModal] = useState(false);

  const addAddressClickHandler = (e) => {
    setAddingNewAddress(true);
    setAddressDetailsType("add");
    ripple(e, 250);
    if (selectedLocation) RED_MMI_ADDRESS.initialLocation = true;
    setOpenSelectMMILocationDrawer(true);
  };

  return (
    <>
      <div className={styles.empty__screen__wrapper}>
        <div className={styles.img__wrapper}>
          <Image alt="No Addresses" src={imgSrc} fill />
        </div>

        <p>Your saved addresses will appear here</p>

        <button onClick={() => addAddressClickHandler()}>+ Add address</button>
      </div>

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

      <FetchMMIScript /> */}
    </>
  );
}

export default EmptyScreen;
