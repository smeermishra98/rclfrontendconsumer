import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCity } from "../../../src/slice/citySlice";
import { getAddresses, setSelectedAddress, selectAddresses, selectSelectedAddress } from "../../../src/slice/userSlice";
import { RED_DEFAULT_CITY, RED_MMI_ADDRESS } from "../../../shared/variables";
// import AddEditAddress from "../AddEditAddress/AddEditAddress";
import styles from "./Address.module.css"
// import AddEditAddressDrawer from "../AddEditAddressDrawer/AddEditAddressDrawer";
import FetchMMIScript from "./FetchMMIScript";
import { SelectMMILocationDrawer } from "../AddEditAddressV2/SelectMMILocation";
import { AddressDetailsDrawer } from "../AddEditAddressV2/AddressDetails";
import { ripple } from "../../../shared/utils";
import { selectUserDetails } from "../../../src/slice/LoginPageSlice";
import { useCart } from "../../../src/providers/cart";

const AddressCard = ({ address, setAddressToEdit, setOpenAddressDetailsDrawer }) => {

  const dispatch = useDispatch();
  const { setErrorMessage } = useCart()
  const selectedAddress = useSelector(selectSelectedAddress);

  const addressCardClickHandler = (e) => {
    if (
      (e.target.id !== ("cart-address-card-" + address.id + "-edit"))
      && (selectedAddress?.id !== address?.id)
    ) {
      ripple(e, 250, 'rgba(235, 241, 247, 1)')
      dispatch(setSelectedAddress(address))
    }
  }

  const addressSelectHandler = () => {
    if (selectedAddress?.id !== address?.id) {
      // let ele = document.getElementById("cart-address-card-" + address.id)
      // if (ele)
      //   ele.click()
      dispatch(setSelectedAddress(address))
    }
  }

  const editAddressHandler = (e) => {
    ripple(e, 250);
    setAddressToEdit({ ...address })
    setOpenAddressDetailsDrawer(true);
    setErrorMessage("")
  }

  return (
    <>
      <div
        id={"cart-address-card-" + address.id}
        className={styles.addressCard}
        onClick={addressCardClickHandler}
        style={{
          backgroundColor: selectedAddress?.id === address?.id ? "#EBF1F7" : "white"
        }}
      >
        <div
          // htmlFor={"cart-address-card-" + address.id + "-input"}
          className={styles.addressCardLeft}
        >
          <h5>{address?.house_number}</h5>
          <p>{address?.address_line2}, {address?.street_name},</p>
          <p>{address?.address_line1}</p>
        </div>
        <div className={styles.addressCardRight}>
          <div className={styles.addressCardRadioWrapper}>
            <input
              type="radio"
              id={"cart-address-card-" + address.id + "-input"}
              name={"cart-address-cards"}
              onChange={addressSelectHandler}
              checked={selectedAddress?.id === address?.id}
            />
            <span style={{ backgroundColor: selectedAddress?.id === address?.id ? "#31ccb0" : "white" }}></span>
          </div>
          <span id={"cart-address-card-" + address.id + "-edit"} onClick={editAddressHandler}>edit</span>
        </div>
      </div>
    </>
  )
}

const Address = () => {
  const dispatch = useDispatch();
  const { setErrorMessage } = useCart()
  const [filteredAddresses, setFilteredAddresses] = useState([]);
  const [openAddressDetailsDrawer, setOpenAddressDetailsDrawer] = useState(false);
  const [openSelectMMILocationDrawer, setOpenSelectMMILocationDrawer] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null); //can be used empty string
  const [addressToEdit, setAddressToEdit] = useState(null);

  const addresses = useSelector(selectAddresses);
  const selectedAddress = useSelector(selectSelectedAddress);
  const userDetails = useSelector(selectUserDetails)

  useEffect(() => {
    if (userDetails?.user?.token && !addresses) {
      dispatch(getAddresses())
    }
  }, [userDetails])

  useEffect(() => {
    if (addresses) {
      let tempFilteredAddresses = addresses.filter((address) => (address?.latitude ? true : false))
      setFilteredAddresses([...tempFilteredAddresses])
      if (!selectedAddress && tempFilteredAddresses.length) {
        dispatch(setSelectedAddress(tempFilteredAddresses[0]))
        let city = tempFilteredAddresses[0]?.city?.display_name.replaceAll(" ", "_") ?? RED_DEFAULT_CITY;
        dispatch(setCity(city))
        localStorage.setItem('city', city)
      }
    }
  }, [addresses])

  useEffect(() => {
    if (selectedAddress) {
      let city = selectedAddress?.city?.display_name.replaceAll(" ", "_") ?? RED_DEFAULT_CITY
      dispatch(setCity(city))
      localStorage.setItem('city', city);
    }
  }, [selectedAddress])

  // useEffect(() => {
  //   if (!openAddressDrawer) {
  //     setAddressToEdit(null);
  //   }
  // }, [openAddressDrawer])

  const addAddressHandler = (e) => {
    ripple(e, 250);
    if (selectedLocation)
      RED_MMI_ADDRESS.initialLocation = true;
    setOpenSelectMMILocationDrawer(true);
    setErrorMessage("")
  }

  return (
    <>
      <div className={styles.addressCont}>
        <h5>Address</h5>
        <p>Your sample will be collected as per details</p>
        {filteredAddresses.length ? (
          <>
            <div className={styles.addresses}>
              {filteredAddresses.map((address) => {
                return (
                  <AddressCard
                    key={address.id}
                    address={address}
                    setAddressToEdit={setAddressToEdit}
                    setOpenAddressDetailsDrawer={setOpenAddressDetailsDrawer}
                  />
                )
              })}
            </div>
            <hr className={styles.divider} />
            <div
              className={styles.addAddress}
              onClick={addAddressHandler}
            >
              + Add Address
            </div>
          </>
        ) : (
          <button
            id="first-add-address"
            type="button"
            className={styles.firstAddAddress}
            onClick={addAddressHandler}
          >
            Add Address
          </button>
        )}
      </div>
      {/* <AddEditAddress /> */}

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

      {/* <AddEditAddressDrawer
        open={openAddressDrawer}
        setOpen={setOpenAddressDrawer}
        head={(addressToEdit ? "Edit" : "Add") + " Address"}
        addressDetails={addressToEdit}
        submitButtonText={"Save"}
      /> */}

      <FetchMMIScript />
    </>
  )
}

export {
  Address as default,
  AddressCard,
};