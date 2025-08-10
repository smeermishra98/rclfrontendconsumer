import { useEffect } from "react"
import { useSelector, useDispatch } from "react-redux"
import { getAddresses } from "../../src/slice/BookingSlice"
import { setSelectedAddress, selectSelectedAddress } from "../../src/slice/userSlice"
import { setCity } from "../../src/slice/citySlice"
import { Radio } from "@mui/material"
import styles from "./savedAddresses.module.css"

const AddressCard = ({ address, setAddressToEdit }) => {
  const dispatch = useDispatch();
  const selectedAddress = useSelector(selectSelectedAddress)

  const addressClickHandler = () => {
    dispatch(setSelectedAddress(address))
    dispatch(setCity(address?.city?.display_name))
    localStorage.setItem("city", address?.city?.display_name ?? "Delhi")
  }

  const editAddressHandler = () => {
    setAddressToEdit({ ...address });
  }

  return (
    <div
      className={`${styles.addressCont} ${(selectedAddress && selectedAddress.id === address.id) ? styles.selectedAddress : ""}`}
    >
      <label
        className={styles.addressDetails}
        htmlFor={"address-id-" + address.id}
        onClick={addressClickHandler}
      >
        <span className={styles.addressHead}>{address.house_number ?? ""}</span>
        <span className={styles.addressPara}>{
          (address.address_line2 ?? "")
          + ", " + (address.street_name ?? "")
          + ", " + (address.address_line1 ?? "")}
        </span>
      </label>
      <div className={styles.rightSide}>
        <Radio
          id={"address-id-" + address.id}
          checked={selectedAddress.id === address.id}
          onChange={addressClickHandler}
          className={styles.selectedAddressRadio}
          sx={{
            // color: "#31CCB0"[800],
            '&.Mui-checked': {
              color: "#31CCB0",
            },
            '& .MuiSvgIcon-root': {
              fontSize: 20,
            },
          }}
          size="medium"
        />
        <span className={styles.addressEdit} onClick={editAddressHandler}>edit</span>
      </div>
    </div>
  )
}

const SavedAddresses = ({ head, subHead, setAddressToEdit }) => {
  const userDetails = useSelector((state) => state.loginPageSlice.userDetails)
  const addresses = useSelector((state) => state.BookingSlice.addresses);
  const selectedAddress = useSelector(selectSelectedAddress)

  useEffect(() => {
    if (userDetails?.user?.token && addresses && addresses.length === 0)
      dispatch(getAddresses({ token: userDetails.user.token }))
  }, [userDetails])

  useEffect(() => {
    if (!selectedAddress && addresses && addresses?.length)
      dispatch(setSelectedAddress(addresses[0]))
  }, [addresses])

  return (
    <>
      {addresses && addresses.length ?
        <>
          <span className={styles.head}>{head}</span>
          {subHead && <span className={styles.subHead}>{subHead}</span>}
          <div className={styles.addresses}>
            {addresses.map((address, index) => {
              if (address.latitude && address.longitude)
                return (
                  <AddressCard
                    key={index + "-" + (address.id ?? "")}
                    address={address}
                    setAddressToEdit={setAddressToEdit}
                  />
                )
              return null;
            })}
          </div>
        </>
        : null}
    </>
  )
}

SavedAddresses.defaultProps = {
  head: "Saved Addresses",
  subHead: ""
}

export {
  SavedAddresses as default,
  AddressCard,
}