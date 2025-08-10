import React, { useState, useEffect, useRef } from "react";
import { PrefixApi } from "../../src/slice/PrefixApi";
import { postAddresses } from "../../src/slice/BookingSlice";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import { setCity } from "../../src/slice/citySlice";
import { setIsDisableLocality } from "../../src/slice/localcartSlice"
import { AiFillCloseCircle } from "react-icons/ai";
import { LOCALITY_TIMEOUT_ID } from "../../shared/variables";
import styles from "./addressForm.module.css";
import styles2 from "./Toggle.module.css";

function AddressForm({ setDrawer }) {
  const [user, setUser] = useState();
  const localityRef = useRef();
  const [cities, setCities] = useState("");
  const [locality, setLocality] = useState("");

  const [houseNo, setHouseNo] = useState("");

  const [apartment, setApartment] = useState("");

  const [landmark, setLandmark] = useState("");

  const [city, setCityy] = useState("");
  const [pincode, setPincode] = useState("");
  const [email, setEmail] = useState("");

  const [validCity, setValidCity] = useState("");
  const [error, setError] = useState("");
  const [latitude, setLatitude] = useState("");
  const [FormError, setFormError] = useState("");
  const [longitude, setLongitude] = useState("");
  const [cityId, setCityId] = useState("");
  const [emailError, setEmailError] = useState("");

  const dispatch = useDispatch();
  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem("user")));
  }, []);


  const locationHandler = (val) => {
    setLocality(val)
    if (LOCALITY_TIMEOUT_ID.timeoutID !== "") {
      clearTimeout(LOCALITY_TIMEOUT_ID.timeoutID);
    }

    if (val !== "" && val.length) {
      LOCALITY_TIMEOUT_ID.timeoutID = setTimeout(() => {
        axios.get(`${PrefixApi}panel/mapmyindia-auth-token/?`, {
          headers: {
            Authorization: `Token ${user?.token}`,
          },
        })
          .then((response) => {
            axios.get(`https://atlas.mapmyindia.com/api/places/search/json?query=${locality}&access_token=${response?.data?.accesstoken}&tokenizeAddress=true`)
              .then((res) => {
                setCities(res?.data?.suggestedLocations?.filter((item) => {
                  return item?.type !== "CITY" &&
                    item?.type !== "STATE" &&
                    item?.type !== "PINCODE"
                }
                ))
                LOCALITY_TIMEOUT_ID.timeoutID = "";
              })
          })
      }, 1000)
    }
  }



  const [LandmarkError, setLandError] = useState("")
  const [houseNameError, setHouseNameError] = useState("");
  const [notServiceableModal, setNotServiceableModal] = useState(false);
  const [elocErr, setElocErr] = useState("");

  const cityHandler = (city) => {
    setPincode(city?.addressTokens?.pincode);
    setCityy(city?.addressTokens?.city);
    setLocality(city?.placeAddress);
    dispatch(setCity(city?.addressTokens?.city));
    axios
      .get(
        `${PrefixApi}booking/checking-geofence-area-mapmyindia_2/?eloc=${city?.eLoc}/`
      )
      .then((res) => {
        setLatitude(res?.data?.latitude);
        setLongitude(res?.data?.longitude);
        setCityId(res?.data?.cityid);
        dispatch(setIsDisableLocality(true))
        if (res.data?.status === true) {
          setValidCity(true);
          setElocErr("");
        }
      })
      .catch((error) => {
        if (error?.response?.status === 400 || error?.response?.data?.errors) {
          setNotServiceableModal(true);
          setElocErr("We do not provide services on selected location");
        }
      });
    setCities("");
  };


  useEffect(() => {
    if (apartment == "") {
      setError("")
    }
    if (houseNo == "") {
      setHouseNameError("")
    }
    if (landmark == "") {
      setLandError("")
    }
  }, [apartment, houseNo, landmark])

  const submitHandler = (e) => {
    e.preventDefault();
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    const data = {
      newObject: {
        email: email, //email
        address_line1: locality, // locality auto fill
        house_number: houseNo, //house number/flat number
        address_line2: apartment, //Apartment
        street_name: landmark, // landmark
        customer_pincode: pincode, //pincode
        latitude: latitude, // customer latitude
        longitude: longitude, // customer longitude
        city: cityId, // city id
      },
      token: token,
    };
    if (
      locality.trim().length > 0 && houseNo.trim().length > 0 && apartment.trim().length > 0 && landmark.trim().length > 0 &&
      city.trim().length > 0 &&
      pincode.trim().length > 0
    ) {
      dispatch(postAddresses(data));
    } else {
      setFormError("Please enter all details.");
    }
  };

  const [disable, setDisable] = useState(false);

  useEffect(() => {
    if (LandmarkError !== "" || houseNameError !== "" || emailError !== "") {
      setDisable(true);
    } else {
      setDisable(false)
    }
  }, [LandmarkError, houseNameError, emailError])
  // const handleEmailValidationOnBlur = () => {
  //   verifyUserEmailOnBlur(email, setEmailError);
  // };\

  const modalStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 350,
    bgcolor: "background.paper",
    boxShadow: 24,
    p: 4,
  };

  let isDisableLandmark = useSelector((state) => state.LocalCartSlice.isDisableLocality)
  useEffect(() => {
    dispatch(setIsDisableLocality(false))
  }, [])

  return (
    <div className={styles.checkout__address__form__wrapper}>
      {/* <h4 onClick={() => setDrawer(true)}>Add address</h4>
      <p>Your sample will be collected as per details</p> */}

      <form onSubmit={submitHandler}>
        <div
          id="checkout__address__drop__down__parent"
          className={styles.checkout_address__mono__input}
        >
          <label htmlFor="Locality">Locality*</label>
          <input
            type="text"
            ref={localityRef}
            placeholder="Type Here"
            value={locality}
            onChange={(e) => locationHandler(e.target.value)}
            required
            autoComplete="off"
            disabled={isDisableLandmark ? true : false}
            className={styles2.localityInput}
          />
          {isDisableLandmark ? <AiFillCloseCircle className={styles2.crossIcon} onClick={() => {
            setLocality("")
            setPincode("")
            setCityy("")
            dispatch(setIsDisableLocality(false))
          }} /> : null}

          {locality !== "" && cities && cities.length > 0 && (
            <div className={styles.checkout__address__form__cities__drop__down}>
              <h3>Select Locality</h3>

              <div className={styles.checkout__address__drop__down__cities__container}>
                {cities?.slice(0, 5)?.map((city, index) => (
                  <p className="cur_pointer" key={index} onClick={() => cityHandler(city)}>
                    {city.placeAddress}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* <div className={styles.checkout_address__mono__input}>
        <span>
          <MdMyLocation />
        </span>
      </div> */}

        <div className={styles.checkout_address__mono__input}>
          <label htmlFor="House No">House No./Flat No.*</label>
          <input
            type="text"
            placeholder="Type Here"
            value={houseNo}
            onChange={(e) => {
              setFormError("")
              const HouseNum = e.target.value;
              setHouseNo(HouseNum)

              const regex = /^([a-zA-Z0-9]+[ ]?([-\/,][ ]?)?)+$/;
              if (!HouseNum.match(regex)) {
                // setHouseNameError("Please enter proper House No./Flat No.");
              } else {
                setHouseNameError("");
              }

            }}
            required
            maxLength={100}
          />
          <p className="error">{houseNameError}</p>
        </div>

        <div className={styles.checkout_address__mono__input}>
          <label htmlFor="Apartment">Apartment/Building Name/ Colony*</label>
          <input
            type="text"
            placeholder="Type Here"
            value={apartment}
            onChange={(e) => {
              setFormError("")
              const inputHouseNum = e.target.value;

              setApartment(inputHouseNum);
              const regex = /^([a-zA-Z0-9]+[ ]?([-\/,][ ]?)?)+$/;
              if (!inputHouseNum.match(regex)) {
                // setError("Please enter proper Apartment/Building Name/ Colony");
              } else {
                setError("");
              }
            }}

            required
          />
          <p className="error">{error}</p>
        </div>

        <div className={styles.checkout_address__mono__input}>
          <label htmlFor="Landmark"> Landmark* </label>
          <input
            value={landmark}
            onChange={(e) => {
              e.target.value !== " " ? setLandmark(e.target.value) : null;
              setFormError("");
              const LandMark = e.target.value;
              setLandmark(LandMark)

              const regex = /^([a-zA-Z0-9]+[ ]?([-\/,][ ]?)?)+$/;
              if (!LandMark.match(regex)) {
                // setLandError("Please enter proper Landmark.");
              } else {
                setLandError("");
              }

            }}
            type="text"
            placeholder="Type Here"
            required
            maxLength={200}
            autoComplete="do-not-autofill"
          />
          <p className="error">{LandmarkError}</p>
        </div>

        <div className={styles.checkout_address__mono__input}>
          <label htmlFor="City"> City </label>
          <input
            value={city}
            readOnly
            onChange={(e) => {
              setCityy(e.target.value);
            }}
            type="text"
            placeholder="Type Here"
            id="notAllow"
            className={styles.notAllow}
          />
        </div>

        <div className={styles.checkout_address__mono__input}>
          <label htmlFor="Pincode"> Pincode </label>
          <input
            type="number"
            readOnly
            placeholder="Type Here"
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
            id="notAllow"
            className={styles.notAllow}
          />
        </div>

        <div className={styles.checkout_address__mono__input}>
          <label htmlFor="Email"> Email* </label>
          <p>You will receive your report on this email.</p>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            // onBlur={() => handleEmailValidationOnBlur()}
            required
            onChange={(e) => {
              setEmail(e.target.value);
              const regex =
                /^(?=[A-Z0-9@.%+-]{6,254}$)[A-Z0-9.%+-]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,8}[A-Z]{2,63}$/i;
              if (!regex.test(e.target.value) && e.target.value.length > 0) {
                setEmailError("Enter a Valid Email");
              } else {
                setEmailError("");
              }
            }}
          />

          {emailError !== "" && (
            <span className={styles.checkout__address__error__msg}>{emailError} </span>
          )}
        </div>
        <p className="error my-1">{FormError}</p>
        <button
          className={`w-100 btn_blue btn text_white normal_text clickAfter  `}

          type="submit"

        >
          Save Address
        </button>


      </form>


      <Modal
        open={notServiceableModal}
        onClose={() => {
          setNotServiceableModal(false);
          setLocality("");
          setPincode("");
          setCityy("");
          dispatch(setIsDisableLocality(false));
        }}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={modalStyle}>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column",
            }}
          >
            <h1 style={{ marginBottom: "2rem" }}>{elocErr}</h1>
            <button
              className={styles2.okBtn}
              onClick={() => {
                setNotServiceableModal(false),
                  setLocality(""),
                  setPincode(""),
                  setCityy("");
                dispatch(setIsDisableLocality(false));
              }}
            >
              Ok
            </button>
          </div>
        </Box>
      </Modal>
    </div>
  );
}

export default AddressForm;
