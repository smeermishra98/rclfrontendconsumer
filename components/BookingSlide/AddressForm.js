import React, { useState, useEffect, useRef } from "react";
// import { BsArrowLeftShort } from "react-icons/bs";
import { BiChevronLeft } from "react-icons/bi"
import * as styles from "./BookingSlide.module.css";
import { IoMdInformationCircle } from "react-icons/io";
import {
  getMapMyIndiaAccessToken,
  getPincode,
  postAddresses,
  editAddresses,
  getDisplayCities,
  getGeolocation,
} from "../../src/slice/BookingSlice";
import { useSelector, useDispatch } from "react-redux";
import * as EmailValidator from "email-validator";
import { unwrapResult } from "@reduxjs/toolkit";
import axios from "axios";
import { PrefixApi } from "../../src/slice/PrefixApi";
import { getFilteredCities } from "../../shared/utils";
import * as mobileCitySelectStyles from "../../components/Header/MobileHeaderComponents/MobileCitySelect/MobileCitySelect.module.css";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { FaSearch } from "react-icons/fa";
import { AiFillCloseCircle } from "react-icons/ai";
import { FiChevronLeft } from "react-icons/fi";
import { setCity, getCityList, setCitySliderState } from "../../src/slice/citySlice";

const AddressForm = (props) => {
  const dispatch = useDispatch();
  let citySlide = useSelector((state) => state.city.citySliderState)


  const { citySelect } = useSelector((state) => state.city);
  const { pincodeList } = useSelector((state) => state.BookingSlice);
  const [customer_phonenumber, setCustomer_phonenumber] = useState("");
  const [mobileValidation, setMobileValidation] = useState({
    customer_phonenumber: true,
  });
  const [emailValidation, setEmailValidation] = useState({
    customer_email: true,
  });
  const [customer_email, setCustomer_email] = useState("");
  const [houseNumber, setHouseNumber] = useState("");
  const [address, setAddress] = useState("");
  const [areaPincodeId, setAreaPincodeId] = useState("");
  const [areapincodeErr, setAreapincodeErr] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [displayVal, setDisplayVal] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [pincodeDis, setPincodeDis] = useState(true)
  const [streetName, setStreetName] = useState();
  const { LoadingAccessToken } = useSelector((state) => state.BookingSlice);
  const [citySel, setCitySel] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [DisableButton, setDisableButton] = useState(true)
  const [eloc, setEloc] = useState("");
  const [pincode, setPincode] = useState();
  const [houseNumberError, setHouseNumberError] = useState("");
  const [addressError, setAddressError] = useState("");
  const [phoneNumberError, setPhoneNumberError] = useState("")
  const [cityDrawer, setCityDrawer] = useState(false);
  const [searchCity, setSearchCity] = useState("");
  const openCityDrawer = () => setCityDrawer(true);
  const closeCityDrawer = () => setCityDrawer(false);
  const [displayCitySelect, setDisplayCitySelect] = useState("Search city");
  

  // for the slider
  useEffect(() => {
    if(cityDrawer === true) {
      dispatch(setCitySliderState(true))
    } else {
      dispatch(setCitySliderState(false))
    }
  }, [cityDrawer])
  // end of slider code

  useEffect(()=>{
    setTimeout(()=>{
      setCityDrawer(false)
    },500);
  },[citySelect])
 

  let citiesObj = useSelector((state) => state.city.navCities);
  let cities = citiesObj?.cities ?? [];

  const cityState = useSelector((state) => state.city.citySelect);
  useEffect(() => {
    let city = localStorage.getItem("city");

    if (city) {
      dispatch(setCity(city));
      setSearchCity(city);
    } else {
      // dispatch(setCity("Noida"));
      // setSearchCity("Noida");
    }


    !cities?.length && dispatch(getCityList());
  }, []);

  useEffect(() => {
    if (!cityState) {
      setSearchCity("");
      localStorage.removeItem("city");
    } else {
      setSearchCity("");
      localStorage.setItem("city", cityState);
    }
  }, [cityState]);



  const handleSearchCityClick = () => {
    setSearchCity("");
    // localStorage.removeItem("city");
    // dispatch(setCity(""));
    !displayCitySelect && setDisplayCitySelect(true);
  };

  const handleCitySelectOnBlur = () => {
    setTimeout(() => {
      setDisplayCitySelect(false);
    }, 250);
  };

  const handleSearchCityChange = (e) => {
    const city = e.target.value.replace(" ", "_");
    setSearchCity(city);
  };

  const handelCityNameClick = (city) => {

    // localStorage.setItem("city", city);
    // setSearchCity(city);
    dispatch(setCity(city != "" ? city : ""));
    setDisplayCitySelect(false);
    // document.getElementById("mobile-header-city-input").blur();
  };

  // city logic ends here


  useEffect(() => {
    if (props?.editAddress) {
      setCustomer_phonenumber(props?.addr?.mobile);
      setCustomer_email(props?.addr?.email);
      setHouseNumber(props?.addr?.house_number);
      setAddress(props?.addr?.address_line2);
      setAreaPincodeId(props?.addr?.areapincode?.id);
      setStreetName(props?.addr?.street_name);
      setDisplayVal(props?.addr?.street_name);
      setLatitude(props?.addr?.latitude);
      setLongitude(props?.addr?.longitude);
      setPincode(props?.addr?.areapincode?.pincode)
      setPincodeDis(false)
      let data = {
        code: props?.addr?.areapincode?.pincode,
        city_name: citySelect
      }
      dispatch(getPincode(data));
    } else {
      setCustomer_phonenumber("");
      setCustomer_email("");
      setHouseNumber("");
      setAddress("");
      setAreaPincodeId("");
      setDisplayVal("");
    }
  }, []);

  // useEffect(() => {
  //   // console.log([pincodeList?.results])
  //   if (pincodeList?.results && pincodeList?.results[0]?.length > 0) {
  //     setPinCodeLst(
  //       [pincodeList?.results][0].map((val) => {
  //         return { name: val.pincode + ", " + val.area, value: val.id };
  //       })
  //     );
  //   }
  // }, [pincodeList?.results]);

  useEffect(() => {
    const userFromLocal = JSON.parse(localStorage.getItem("user"));
    var token = userFromLocal && userFromLocal.token;
    token && dispatch(getMapMyIndiaAccessToken(token));
    token && dispatch(getDisplayCities());
  }, []);
  const { displayCities } = useSelector((state) => state.BookingSlice);
  useEffect(() => {
    displayCities?.forEach((city) => {
      if (city?.display_name == citySelect) {
        setCitySel(city?.display_name);
        setEloc(city?.mapmyindia_eloc?.trim());
      }
    });
  }, [displayCities]);
  const { geoCoord } = useSelector((state) => state.BookingSlice);
  useEffect(() => {
    setLatitude(geoCoord?.latitude);
    setLongitude(geoCoord?.longitude);
  }, [geoCoord]);

  const familyCartList = useSelector(
    (state) => state.CartPageSlice.familyCartList
  );

  const handleMmiChange = async (value) => {
    const data = {
      code: value?.value?.addressTokens?.pincode,
      city_name: citySelect,
    };
    if (value?.value) {
      const result = await dispatch(getGeolocation(value?.value?.eLoc));
      const ServiceNotAvailable = unwrapResult(result);
      if (ServiceNotAvailable?.errors) {
        alert(`${ServiceNotAvailable?.errors}`);
        // setDisableButton(true);
      } else {
        setDisableButton(false);
      }
      setStreetName(value?.value?.placeAddress);
      setDisplayVal(value.label);
      setPincodeDis(false);
    } else {
      setStreetName("");
      setDisplayVal("");
      setPincodeDis(true);
    }
    dispatch(getPincode(data));
    setSuggestions([])
  }

  const handlePinSel = (val) => {
    setAreaPincodeId(val.value);
    setPincode(val.name);
    setPinSuggestions([]);
  }


  const verifyMobile = (type) => {
    if (type === "mobile") {
      if (
        parseInt(customer_phonenumber && customer_phonenumber[0]) < 6 ||
        (customer_phonenumber && customer_phonenumber.length < 10)
      ) {
        setMobileValidation((prev) => ({
          ...prev,
          customer_phonenumber: false,
        }));
      }
    }
  };
  const verifyEmail = (type) => {
    if (type === "emailId") {
      if (EmailValidator.validate(customer_email) === false) {
        setEmailValidation((prev) => ({
          ...prev,
          customer_email: false,
        }));
      }
    }
  };
  const handelPincodeList = (values) => {
    setPincede(values);
    // setPincedeId()
  };

  const submitForm = async (e) => {
    e.preventDefault();
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    const data = {
      body: {
        mobile: customer_phonenumber,
        areapincode: Number(areaPincodeId),
        email: customer_email,
        address_line2: address,
        house_number: houseNumber,
        street_name: streetName,
        latitude: latitude,
        longitude: longitude,
      },
      token: token,
    };

    if (props?.addr) {
      data.id = props?.addr?.id;
    } else {
      null
    }
    if (areaPincodeId && emailError == "") {
      if (props?.editAddress) {
        const resp = await dispatch(editAddresses(data));
        const resData = unwrapResult(resp);
        if (
          JSON.parse(localStorage?.getItem("BookingAddress"))?.id == resData?.id
        ) {
          localStorage?.setItem("BookingAddress", JSON.stringify(resData));
        }
      } else {
        const resp = await dispatch(postAddresses(data));
        const resData = unwrapResult(resp);
        if (props?.initial) {

          props?.setBookingAddr(resData);
        }
      }
      !props?.initial ? props.setAddrform(false) : null;
    } else {
      setAreapincodeErr(true);
    }
  };

  const getMapMyIndiaData = (query) => {
    const urlForMap = `https://atlas.mapmyindia.com/api/places/search/json?access_token=${LoadingAccessToken.accesstoken}&query=${query}&region=IND&tokenizeAddress=true&filter=cop:${eloc}`;
    axios
      .get(urlForMap)
      .then((res) => {
        // setMmiData(res?.data?.suggestedLocations)
        setSuggestions(
          res?.data?.suggestedLocations?.map((x) => ({
            label: x.placeAddress,
            value: x,
          }))
        );
      })
      .catch((err) => {

      });

  }
  const [pinSuggestions, setPinSuggestions] = useState();
  const getPincodeSuggestions = (query) => {
    const url = `${PrefixApi}phlebo/pincode/?code=${query}&city_name=${citySelect}`;
    axios.get(url)
      .then((res) => {
        setPinSuggestions(res?.data?.results?.map((x) => {
          return {
            name: x.pincode + ", " + x.area,
            value: x.id,
          };
        }));
      })
      .catch((err) => {

      });
  }

  // const options =
  //   pincodeList?.results &&
  //   pincodeList?.results?.length > 0 &&
  //   pincodeList?.results?.map((x) => {
  //     return {
  //       name: x.pincode + ", " + x.area,
  //       value: x.id,
  //     };
  //   });

  const ref = useRef();

  useEffect(() => {
    ref.current.scrollIntoView()
  }, [ref])

  const addAddressEnableDisable = () => {
    if ((!addressError)
      && (!houseNumberError)
      && (!phoneNumberError)
      && (!emailError))
      DisableButton && setDisableButton(false);
    else
      !DisableButton && setDisableButton(true);
  }

  addAddressEnableDisable();

  return (
    <>
      <div ref={ref} style={{ marginBottom: "2rem" }}></div>
      {!props?.initial ?
        <div className={styles.head}>
          <BiChevronLeft
            onClick={() => {
              props.setAddrform(false);
            }}
          />
          {props.editAddress ? "Edit" : "Add"} address
        </div> : <div className={styles.subHead}>
          <div className={styles.step}>
            STEP 2 : <span>Enter Address</span>
          </div>
          <div className={styles.stepSub}>
            Your sample will be picked up from this address
          </div>
        </div>}
      <div className={styles.form}>
        {!props?.initial ? <div className={styles.info}>
          <IoMdInformationCircle /> Sample will be picked up for below addresss
        </div> : null}
        <form onSubmit={submitForm} autoComplete="off">
          <div style={{ display:"flex", justifyContent:"space-between", fontSize:"1.6rem", fontWeight:"500"}}>
            <label
              style={{
                display: "block",
                marginBottom: "-1rem",
                marginTop: "1.6rem",
              }}
            >
              CITY
            </label>
            {
              props.editAddress ? null : <span style={{marginTop:"1.6rem", color:"#f75010"}} onClick={() => setCityDrawer(true)}>Change city</span>
            }
            
          
          </div>
          <br />
          <input
            disabled
            placeholder="Noida"
            type="text"
            value={citySelect}
            required
          />
          <label>PINCODE*</label>
          
          <br />
          {/* <div 
            className={pincodeDis?`disabledClass`:`${styles?.pincodeDis}`}
          > */}
          <input
            required
            placeholder="Select Pincode"
            value={pincode}
            type="text"
            autoComplete="do-not-autofill"
            maxLength={200}
            onChange={(e) => {
              setPincode(e.target.value);
              setAreapincodeErr("");
              if (e.nativeEvent.data != null) {
                getPincodeSuggestions(e.target.value)
              } else {
                setPinSuggestions([]);
              }
            }}
          />
          <div className={styles.mmiOprions}>
            {pinSuggestions?.map((x) => {
              return (<><div onClick={() => handlePinSel(x)}>{x?.name}</div><hr /></>)
            })}
          </div>
          {areapincodeErr && (
            <><p className={styles.errorMsg}>Please Select Area Pincode</p> <br /></>
          )}
          <label>HOUSE NUMBER*</label>
          <br />
          <input
            placeholder="Enter House Number"
            value={houseNumber}
            onChange={(e) => {
              const newHouseNumber = e.target.value;
              setHouseNumber(newHouseNumber)
              if (!newHouseNumber) {
                setHouseNumberError("");
                return;
              }
              const regex = /^([a-zA-Z0-9]+[ ]?([-\/,][ ]?)?)+$/;
              if (!newHouseNumber.match(regex)) {
                setHouseNumberError("Enter Valid House Number");
              } else {
                setHouseNumberError("");
              }
            }}
            type="text"
            required
            autoComplete="do-not-autofill"
          />
          {houseNumberError && (
            <p className={styles.errorMsg}>{houseNumberError}</p>
          )}
          <label>ADDRESS*</label>
          <br />
          <input
            placeholder="Enter Address"
            value={address}
            onChange={(e) => {
              const newAddress = e.target.value;
              setAddress(newAddress)
              if (!newAddress) {
                setAddressError("");
                return;
              }

              const regex = /^([a-zA-Z0-9]+[ ]?([-\/,][ ]?)?)+$/;
              if (!newAddress.match(regex)) {
                setAddressError("Enter Valid Address");
              } else {
                setAddressError("");
              }
            }}
            type="text"
            required
            autoComplete="do-not-autofill"
          />
          {addressError && (
            <p className={styles.errorMsg}>{addressError}</p>
          )}
          <label>LANDMARK*</label>
          <br />
          <input
            placeholder="Enter Landmark"
            required
            value={streetName}
            type="text"
            autoComplete="do-not-autofill"
            maxLength={200}
            onChange={(e) => {
              e.target.value != " " ? setStreetName(e.target.value) : null;
            }}
          />
          {/* <div className={styles.mmiOprions}>
            {suggestions?.map((x) => {
              return (
                <>
                  <div onClick={() => handleMmiChange(x)}>{x?.label}</div>
                  <hr />
                </>
              );
            })}
          </div> */}
          {/* </div> */}
          <label>MOBILE NUMBER*</label><span className={styles.reportTxt}>REPORTS WILL BE SHARED ON THIS</span>
          <br />
          <input
            className="input"
            type="number"
            value={customer_phonenumber}
            placeholder="Enter Mobile Number"
            onChange={(e) => {
              const newUserNumber = e.target.value;
              if (newUserNumber.length <= 10) {
                setCustomer_phonenumber(newUserNumber);
                if (!newUserNumber) {
                  setPhoneNumberError("");
                }
                else {
                  const regex = /^[6-9][0-9]{0,9}$/;
                  if (newUserNumber.match(regex)) {
                    setPhoneNumberError("");
                  }
                  else {
                    setPhoneNumberError("Enter a Valid 10 Digit Number");
                  }
                }
              }
              else {
                e.target.value=customer_phonenumber;
              }
            }}
            onBlur={(e) => {
              const validNumberRegex = /^[6-9][0-9]{9}$/;
              if (customer_phonenumber.match(validNumberRegex) !== null) {
                setPhoneNumberError("");
              } else {
                setPhoneNumberError("Enter a Valid 10 Digit Number");
              }
            }}
            required
            autoComplete="do-not-autofill"
          />
          {phoneNumberError &&
            <p className={styles.errorMsg}>Incorrect Phone Number</p>
          }
          <label>EMAIL ID*</label> <span className={styles.reportTxt}>REPORTS WILL BE SHARED ON THIS</span>
          <br />
          <input
            type="email"
            value={customer_email}
            onChange={(e) => {
              setCustomer_email(e.target.value);
              const regex = /^(?=[A-Z0-9@.%+-]{6,254}$)[A-Z0-9.%+-]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,8}[A-Z]{2,63}$/i;
              if (!regex.test(e.target.value)) {
                setEmailError("Enter a Valid Email");
              } else {
                setEmailError("");
              }
            }}
            placeholder="Enter Email Id"
            required
            autoComplete="do-not-autofill"
          />
          {emailError ? (
            <p className={styles.errorMsg}>Please Enter Valid Email id</p>
          ) : null}
          <button
            disabled={DisableButton} 
            type="submit"
          >
            SAVE ADDRESS
          </button>
        </form>
      </div>

      <SwipeableDrawer
        className="citySliderMobile"
        overlayClassName="couponSliderOverlay"
        anchor={ window.innerWidth > 480 ? "right" : "bottom" }
        open={cityDrawer}
        onClose={() => setCityDrawer(false)}
      >
        <div className={mobileCitySelectStyles.hidePanel}>
          <div className={mobileCitySelectStyles.sliderPill}></div>
        </div>

        <div className={mobileCitySelectStyles.selCityContainer}>
          <div className={mobileCitySelectStyles.head_container}>
            <div className={mobileCitySelectStyles.header_city}>
              <FiChevronLeft
                onClick={() => closeCityDrawer()}
                style={{ cursor: "pointer", fontSize: "2.5rem" }}
              />
              <span onClick={closeCityDrawer}>SELECT CITY</span>
            </div>
          </div>

          {cityState ? (
            <>
              <div style={{border:"none",boxShadow:"none",fontSize:"18px",marginBottom:"1rem"}} className={mobileCitySelectStyles.current_city_div}>
                <span>{cityState.replace("_", " ")}</span>
                {/* <AiFillCloseCircle
                  onClick={() => {
                    localStorage.removeItem("city");
                    dispatch(setCity(""));
                  }}
                /> */}
              </div>
            </>
          ) : null}

          <div className={mobileCitySelectStyles.searchDivCity}>
            <FaSearch style={{ color: "#E5184E", width: "5rem" }} />
            <input
              type="text"
              className={mobileCitySelectStyles.inputSearchCity}
              placeholder="Search City here"
              value={searchCity.replace("_", " ")}
              onChange={(e) => handleSearchCityChange(e)}
              autoComplete="off"
              style={{ cursor: "none" }}
            />
            {searchCity ? (
              <AiFillCloseCircle
                onClick={() => {
                  setSearchCity("");
                  // localStorage.removeItem("city");
                  // dispatch(setCity(""));
                }}
                style={{ width: "5rem", cursor: "pointer" }}
              />
            ) : null}
          </div>

          <div className={mobileCitySelectStyles.cityListDiv}>
            {getFilteredCities(searchCity, cities).length !== 0 ? (
              getFilteredCities(searchCity, cities).map(
                (filteredCity, index) => {
                  return (
                    <>
                      <div className={mobileCitySelectStyles.cityBorder}>
                        <span
                          onClick={() => {
                            handelCityNameClick(filteredCity);
                            // closeCityDrawer();
                          }}
                          key={index}
                          className={mobileCitySelectStyles.citysss}
                        >
                          {filteredCity.replaceAll("_", " ")}
                        </span>
                      </div>
                    </>
                  );
                }
              )
            ) : (
              <div>
                <span className={mobileCitySelectStyles.noCitysss}>
                  No city found
                </span>
              </div>
            )}
          </div>
        </div>
      </SwipeableDrawer>
    </>
  );
};
export default AddressForm;
