import CancelRoundedIcon from '@mui/icons-material/CancelRounded';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import { CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { isMobile, ripple } from "../../../shared/utils";
import { LOCALITY_TIMEOUT_ID, RED_CART_ERROR_MESSAGES } from "../../../shared/variables";
import { useCart } from "../../../src/providers/cart";
import { selectUserDetails } from "../../../src/slice/LoginPageSlice";
import { getMMISuggestedLocations, getMMIToken, selectMMILoading, selectMMISuggestedLocations, selectMMIToken } from "../../../src/slice/mapMyIndiaSlice";
import { addAddress, getGeofenceArea, selectAddressLoading, selectGeofenceArea, selectGeofenceLoading, selectUserError, updateAddress } from "../../../src/slice/userSlice";
import styles from "./AddEditAddress.module.css";

const AddEditAddress = ({ setOpen, head, subHead, submitButtonText, addressDetails, backButton }) => {

  const { setError, setErrorMessage, errorMessage } = useCart();

  const dispatch = useDispatch();

  const [locality, setLocality] = useState("");
  const [houseNo, setHouseNo] = useState("");
  const [apartmentOrColony, setApartmentOrColony] = useState("");
  const [landmark, setLandmark] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [disableLocality, setDisableLocality] = useState(false);
  const [MMIFilteredLocations, setMMIFilteredLocations] = useState([]);
  const [selectedMMILocation, setSelectedMMILocation] = useState(null);

  const MMIToken = useSelector(selectMMIToken);
  const MMISuggestedLocations = useSelector(selectMMISuggestedLocations);
  const geofenceArea = useSelector(selectGeofenceArea);
  const MMILoading = useSelector(selectMMILoading)
  const geofenceLoading = useSelector(selectGeofenceLoading);
  const addressLoading = useSelector(selectAddressLoading);
  const userDetails = useSelector(selectUserDetails)

  const userError = useSelector(selectUserError);

  useEffect(() => {
    if (addressDetails) {
      setLocality(addressDetails?.address_line1)
      setHouseNo(addressDetails?.house_number)
      setApartmentOrColony(addressDetails?.address_line2)
      setLandmark(addressDetails?.street_name)
      setEmail(addressDetails?.email)
      setCity(addressDetails?.city?.display_name)
      setPincode(addressDetails?.customer_pincode)
      setDisableLocality(true);
    }
  }, [])

  useEffect(() => {
    !MMIToken && dispatch(getMMIToken())
  }, [userDetails?.user?.token])

  useEffect(() => {
    if (!MMILoading) {
      let tempMMIFilteredLocations = MMISuggestedLocations.filter((location) => {
        if (
          location?.type !== "CITY" &&
          location?.type !== "STATE" &&
          location?.type !== "PINCODE"
        )
          return true;
        return false;
      })
      setMMIFilteredLocations([...tempMMIFilteredLocations])
      if (!tempMMIFilteredLocations.length && locality && !disableLocality) {
        setError(true)
        setErrorMessage(RED_CART_ERROR_MESSAGES.no_MMI_Suggestions)
      }
    }
  }, [MMISuggestedLocations])

  useEffect(() => {
    if (!geofenceLoading) {
      if (geofenceArea && geofenceArea?.status && selectedMMILocation) {
        setLocality(selectedMMILocation?.placeAddress ?? "")
        setDisableLocality(true);
        setCity(selectedMMILocation?.addressTokens?.city ?? "")
        setPincode(selectedMMILocation?.addressTokens?.pincode ?? "")
        let ele = document.getElementById("cart-address-form-locality-input")
        if (ele) {
          ele.setAttribute('pattern', ".*");
        }
        // dispatch(resetMMISuggestedLocations());
        // dispatch(resetGeofenceArea());
      } else if (locality && !disableLocality) {
        setError(true);
        if (userError?.message.includes('timeout'))
          setErrorMessage(RED_CART_ERROR_MESSAGES.network_error);
        else
          setErrorMessage(RED_CART_ERROR_MESSAGES["geo_fence"]);
        setSelectedMMILocation(null);
      }
    }
  }, [geofenceLoading])

  useEffect(() => {
    if (!addressLoading && (selectedMMILocation || disableLocality)) {
      setOpen && setOpen(false)
    }
  }, [addressLoading])

  const addressRegex = /^([a-zA-Z0-9]+[ ]?([-\/,][ ]?)?)+$/;
  const emailRegex = /^(?=[a-zA-Z0-9@.%+-]{6,254}$)[a-zA-Z0-9.%+-]{1,64}@(?:[a-zA-Z0-9-]{1,63}\.){1,8}[a-zA-Z]{2,63}$/;

  const localityChangeHandler = (e) => {
    let newValue = e.target.value;
    if (newValue.match(addressRegex) || newValue === "") {
      setLocality(newValue);
      setMMIFilteredLocations([]);
      setError(false);
      if (errorMessage === RED_CART_ERROR_MESSAGES.geo_fence || errorMessage === RED_CART_ERROR_MESSAGES.no_MMI_Suggestions)
        setErrorMessage("");

      if (LOCALITY_TIMEOUT_ID.timeoutID) {
        clearTimeout(LOCALITY_TIMEOUT_ID.timeoutID)
        LOCALITY_TIMEOUT_ID.timeoutID = ""
      }
      if (newValue?.length >= 3) {
        LOCALITY_TIMEOUT_ID.timeoutID = setTimeout((newValue) => {
          dispatch(getMMISuggestedLocations({ searchText: newValue, MMIToken: MMIToken }))
          LOCALITY_TIMEOUT_ID.timeoutID = ""
        }, [1000], newValue)
      }
    }
  }

  const MMIlocationClickHandler = (e, location) => {
    // ripple(e, 250);
    if (errorMessage === RED_CART_ERROR_MESSAGES.geo_fence)
      setErrorMessage("")
    setSelectedMMILocation({ ...location })
    dispatch(getGeofenceArea({ eloc: location?.eLoc }))
  }

  const clearLocalityHandler = (e) => {
    ripple(e, 250);
    setLocality("");
    setDisableLocality(false);
    setSelectedMMILocation(null);
    setCity("");
    setPincode("");

    let ele = document.getElementById("cart-address-form-locality-input")
    if (ele) {
      ele.setAttribute('pattern', "");
    }
  }

  const addressInputHandler = (e, validRegex, validityMessage) => {
    if (e.target.value.match(validRegex)) {
      e.target.setCustomValidity('')
    } else {
      e.target.setCustomValidity(validityMessage)
    }
  }

  const cityAndPincodeHandler = () => {
    setError(true)
    if (disableLocality)
      setErrorMessage(RED_CART_ERROR_MESSAGES.city_pincode_click);
    else
      setErrorMessage(RED_CART_ERROR_MESSAGES.city_pincode_click_no_locality);
  }

  const submitButtonClickHandler = (e) => {
    ripple(e, 250)
    // if (!disableLocality && locality) {
    //   setError(true)
    //   setErrorMessage(RED_CART_ERROR_MESSAGES.add_locality)
    // }
  }

  const addressFormSubmitHandler = (e) => {
    e.preventDefault()
    // if (!disableLocality) {
    //   setError(true)
    //   setErrorMessage(RED_CART_ERROR_MESSAGES.add_locality)
    // } 
    if (disableLocality) {
      let body = {
        address_line1: locality,
        house_number: houseNo,
        address_line2: apartmentOrColony,
        street_name: landmark,
        email: email,
        customer_pincode: pincode || "",

        city: geofenceArea?.cityid,
        latitude: geofenceArea?.latitude,
        longitude: geofenceArea?.longitude,
      }
      if (addressDetails) {
        dispatch(updateAddress({ id: addressDetails?.id, body: body }))
      } else {
        body.serialize = true;
        dispatch(addAddress({ body: body }))
      }
    }
  }

  return (
    <div
      className={styles.addEditAddressCont}
      style={{
        margin: backButton ? "0" : "",
        width: isMobile() ? backButton ? "100%" : "" : '520px',
      }}
    >
      {isMobile() && backButton && <hr className={styles.hr} />}
      <div className={styles.addEditAddressHead}>
        {backButton && <ChevronLeftIcon onClick={() => setOpen(false)} />}
        <h5>{head}</h5>
      </div>
      {subHead &&
        <p className={styles.addEditAddressSubHead}>{subHead}</p>
      }
      <form onSubmit={addressFormSubmitHandler} className={styles.addEditAddressForm} id="cart-address-form">
        <div>
          <span>LOCALITY*</span>
          <div
            id="cart-address-form-locality"
            className={styles.addEditAddressLocalityWrapper}
            style={{ borderColor: locality ? "#F6F6F6" : "" }}
          >
            <div
              id="cart-address-form-locality-input-wrapper"
              className={styles.addEditAddressLocalityInputWrapper}
              style={{
                borderBottom: (locality && !disableLocality && MMIFilteredLocations.length) ? "1px solid #a7a7a7" : "none",
                borderRadius: (locality && !disableLocality && MMIFilteredLocations.length) ? "10px 10px 0 0" : "10px"
              }}
            >
              <input
                id="cart-address-form-locality-input"
                type="text"
                value={locality}
                required
                disabled={disableLocality}
                onChange={localityChangeHandler}
                autoComplete="do-not-autofill"
                pattern=""
                onInvalid={(e) => e.target.setCustomValidity(locality ? RED_CART_ERROR_MESSAGES.add_locality : "Required")}
                onInput={(e) => e.target.setCustomValidity(' ')}
              />
              {disableLocality ? (
                <CancelRoundedIcon onClick={clearLocalityHandler} />
                // <LocalityEditIcon />
              ) : (
                ((MMILoading || LOCALITY_TIMEOUT_ID.timeoutID || geofenceLoading) && locality && !disableLocality) ? (
                  <CircularProgress size={18} style={{ marginRight: "16px", color: "#A7A7A7" }} thickness={5} />
                ) : null
              )}
            </div>
            <div className={styles.addEditAddressLocalitySuggestions}>
              {locality && !disableLocality && MMIFilteredLocations.map((location, index) => (
                <span
                  key={locality + "-" + index}
                  onClick={(e) => MMIlocationClickHandler(e, location)}
                  style={{
                    opacity: (selectedMMILocation && selectedMMILocation?.orderIndex !== location?.orderIndex) ? "0.7" : "1",
                    pointerEvents: (selectedMMILocation ? "none" : "all")
                  }}
                >
                  {location?.placeAddress}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div>
          <span>HOUSE NO./FLAT NO.*</span>
          <input
            type="text"
            value={houseNo}
            required
            onChange={(e) => setHouseNo(e.target.value)}
            // pattern={`${addressRegex}`.slice(1, -1)}
            // onInvalid={(e) => e.target.setCustomValidity('Enter a valid House/Flat No.')}
            // onInput={(e) => addressInputHandler(e, addressRegex, 'Enter a valid House/Flat No.')}
            style={{ borderColor: houseNo ? "#F6F6F6" : "" }}
          />
        </div>
        <div>
          <span>APARTMENT/BUILDING NAME/COLONY*</span>
          <input
            type="text"
            value={apartmentOrColony}
            required
            onChange={(e) => setApartmentOrColony(e.target.value)}
            // pattern={`${addressRegex}`.slice(1, -1)}
            // onInvalid={(e) => e.target.setCustomValidity('Enter a valid Name')}
            // onInput={(e) => addressInputHandler(e, addressRegex, 'Enter a valid Name')}
            style={{ borderColor: apartmentOrColony ? "#F6F6F6" : "" }}
          />
        </div>
        <div>
          <span>LANDMARK*</span>
          <input
            type="text"
            value={landmark}
            required
            onChange={(e) => setLandmark(e.target.value)}
            // pattern={`${addressRegex}`.slice(1, -1)}
            // onInvalid={(e) => e.target.setCustomValidity('Enter a valid Landmark')}
            // onInput={(e) => addressInputHandler(e, addressRegex, 'Enter a valid Landmark')}
            style={{ borderColor: landmark ? "#F6F6F6" : "" }}
          />
        </div>
        <div>
          <span>EMAIL*</span>
          <input
            type="text"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
            pattern={`${emailRegex}`.slice(1, -1)}
            onInvalid={(e) => e.target.setCustomValidity('Enter a valid Email')}
            onInput={(e) => addressInputHandler(e, emailRegex, 'Enter a valid Email')}
            style={{ borderColor: email ? "#F6F6F6" : "" }}
          />
        </div>
        <div>
          <span>CITY*</span>
          <input
            id="cart-address-form-city-input"
            type="text"
            value={city || (disableLocality ? geofenceArea?.city_name?.replaceAll('_', ' ') : "")}
            // disabled
            readOnly
            style={{ borderColor: city ? "#F6F6F6" : "", cursor: "not-allowed" }}
            onClick={() => cityAndPincodeHandler()}
          />
        </div>
        {(disableLocality && !pincode) ? (
          null
        ) : (
          <div>
            <span>PINCODE*</span>
            <input
              id="cart-address-form-pincode-input"
              type="text"
              value={pincode}
              // disabled
              readOnly
              style={{ borderColor: pincode ? "#F6F6F6" : "", cursor: "not-allowed" }}
              onClick={() => cityAndPincodeHandler()}
            />
          </div>
        )}
        <button
          id="cart-address-form-submit"
          type="submit"
          onClick={submitButtonClickHandler}
        >
          {addressLoading ? <CircularProgress size={16} style={{ color: "white" }} thickness={7} /> : submitButtonText}
        </button>
      </form>
    </div>
  )
}

AddEditAddress.defaultProps = {
  head: 'Add Address',
  subHead: "Your sample will be collected as per details",
  submitButtonText: 'Save & Continue',
}

export default AddEditAddress;