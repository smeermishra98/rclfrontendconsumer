import React, { useState, useEffect } from "react";
import { AiFillCloseCircle } from "react-icons/ai";
import * as styles from "./AddAddress-old.module.css";
import {
  getMapMyIndiaAccessToken,
  postAddresses,
  updateMyAddress,
  getAddresses,
  getPincode,
  getGeolocation,
  getCityData,
} from "../../src/slice/BookingSlice";
import { unwrapResult } from "@reduxjs/toolkit";
import { getCity } from "../../src/slice/citySlice";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { PrefixApi } from "../../src/slice/PrefixApi";

function AddAddress({
  handelDisplay,
  addressShow,
  addressType,
  editAddress,
  setAddressType,
}) {
  const citySelected = useSelector(getCity);
  const [customer_phonenumber, setCustomer_phonenumber] = useState("");
  const [houseNumber, setHouseNumber] = useState("");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [editId, setEditId] = useState("");
  const dispatch = useDispatch();
  const { pincodeList } = useSelector((state) => state.BookingSlice);
  const [pincode, setPincode] = useState("");
  const [areapincodeErr, setAreapincodeErr] = useState(false);
  const [areaPincodeId, setAreaPincodeId] = useState("");
  const [DisableButton, setDisableButton] = useState(false);
  const [mobileValidation, setMobileValidation] = useState({
    customer_phonenumber: true,
  });
  const [suggestions, setSuggestions] = useState([]);
  const [displayVal, setDisplayVal] = useState("");
  const [pincodeDis, setPincodeDis] = useState(true);
  const [streetName, setStreetName] = useState("");
  const [address, setAddress] = useState("");
  const { LoadingAccessToken } = useSelector((state) => state.BookingSlice);
  const citiesObj = useSelector((state) => state.city.navCities);
  const [citySel, setCitySel] = useState("");
  const [cityLst, setCityLst] = useState([]);
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");

  // simulate async updating of options
  // const getMapMyIndiaData = (query)=>{
  //   const urlForMap = `https://atlas.mapmyindia.com/api/places/search/json?access_token=${LoadingAccessToken.accesstoken}&query=${query}&region=IND&tokenizeAddress=true&filter=cop:${(citySel?.split(",")[1]).trim()}`;
  //   axios
  //     .get(urlForMap)
  //     .then((res) => {
  //       // setMmiData(res?.data?.suggestedLocations)
  //       setSuggestions(res?.data?.suggestedLocations?.map((x)=>({label:x.placeAddress,value:x})))
  //     })
  //     .catch((err) => {

  //     });

  // }
  useEffect(() => {
    if (addressType === "editAddress") {
      setCustomer_phonenumber(editAddress?.mobile);
      setHouseNumber(editAddress?.house_number);
      setEmail(editAddress?.email);
      setAddress(editAddress?.address_line2);
      setEditId(editAddress?.id);
      setStreetName(editAddress?.street_name);
      setDisplayVal(editAddress?.street_name);
      setPincodeDis(false);
      setPincode(editAddress?.areapincode?.pincode);
      setCitySel(editAddress?.areapincode?.city?.display_name);
      setAreaPincodeId(editAddress?.areapincode?.id);
      setLatitude(editAddress?.latitude);
      setLongitude(editAddress?.longitude);
    }
  }, [editAddress]);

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
  useEffect(() => {
    const userFromLocal = JSON.parse(localStorage.getItem("user"));
    var token = userFromLocal.token;
    dispatch(getMapMyIndiaAccessToken(token));
    // dispatch(getDisplayCities())
    dispatch(getCityData());
  }, []);

  const cities = useSelector((state) => state.BookingSlice.cities);
  useEffect(() => {
    setCityLst(
      cities?.cities?.map((city) => {
        return {
          name: city,
          value: city,
        };
      })
    );
  }, [cities]);

  //HANDEL EMAIL FUNCTION BELOW THIS COMMENT 1
  const handleEmail = (e) => {
    setEmail(e.target.value);
    validateEmail(e);
  };

  // Email Validation
  const validateEmail = (e) => {
    const regex =
      /^(?=[A-Z0-9@.%+-]{6,254}$)[A-Z0-9.%+-]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,8}[A-Z]{2,63}$/i;
    if (e.target.value === "") {
      setEmailError("");
    } else if (e.target.value.match(regex) === null) {
      setEmailError("Enter a Valid Email");
    } else {
      setEmailError("");
    }
  };

  useEffect(() => {
    if (!pincodeDis) {
      const data = {
        code: pincode,
        city_name: citySel,
      };
      dispatch(getPincode(data));
    }
  }, [citySel]);
  const handleMmiChange = async (value) => {
    const data = {
      code: value?.value?.addressTokens?.pincode,
      city_name: citySel.split(",")[0],
    };
    if (value?.value) {
      const result = await dispatch(getGeolocation(value?.value?.eLoc));
      const ServiceNotAvailable = unwrapResult(result);
      if (ServiceNotAvailable?.errors) {
        alert(`${ServiceNotAvailable?.errors}`);
        // setDisableButton(true)
      } else {
        setDisableButton(false);
      }
      setStreetName(value?.value?.placeAddress);
      setDisplayVal(value.label);
      setPincodeDis(false);
      setPincode(value?.value?.addressTokens?.pincode);
    } else {
      setStreetName("");
      setDisplayVal("");
      setPincodeDis(true);
      setPincode("");
    }
    dispatch(getPincode(data));
    setSuggestions([]);
  };
  const { geoCoord } = useSelector((state) => state.BookingSlice);
  useEffect(() => {
    setLatitude(geoCoord?.latitude);
    setLongitude(geoCoord?.longitude);
  }, [geoCoord]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));

    const data = {
      token: user?.token,
      body: {
        address_line2: address,
        areapincode: parseInt(areaPincodeId),
        house_number: houseNumber,
        mobile: customer_phonenumber,
        email: email,
        street_name: streetName,
        latitude: latitude,
        longitude: longitude,
      },
      id: editId,
    };

    if (addressType === "editAddress") {
      dispatch(updateMyAddress(data));
      setTimeout(() => {
        dispatch(getAddresses(data));
      }, 1000);
      setCustomer_phonenumber("");
      setHouseNumber("");
      setEmail("");
      setEditId("");
      setAddressType("newAddress");
      handelDisplay(false);
    } else {
      dispatch(postAddresses(data));
      setTimeout(() => {
        dispatch(getAddresses(data));
      }, 1000);
      setAddressType("newAddress");
      handelDisplay(false);
    }
  };
  const handleClose = () => {
    handelDisplay(false);
    setAddressType("newAddress");
  };

  //   useEffect(() => {
  //     // console.log([pincodeList?.results])
  //     if (pincodeList?.results && pincodeList?.results[0]?.length > 0) {
  //       setPinCodeLst(
  //         [pincodeList?.results][0].map((val) => {
  //           return { name: val.pincode + ", " + val.area, value: val.id };
  //         })
  //       );
  //     }
  //   }, [pincodeList?.results]);
  // const {displayCities} = useSelector((state) => state.BookingSlice);
  // useEffect(()=>{
  //   setCityLst(displayCities?.map((city)=>{
  //     if(addressType=="editAddress"){
  //       if(city?.display_name == editAddress?.areapincode?.city?.display_name){
  //         setCitySel(`${city?.display_name}` + "," + `${city?.mapmyindia_eloc}`)
  //       }
  //     }
  //     return {
  //       name:city?.display_name,
  //       value:`${city?.display_name}` + "," + `${city?.mapmyindia_eloc}`
  //     }
  //   }))

  // },[displayCities])
  const [pinSuggestions, setPinSuggestions] = useState();
  const getPincodeSuggestions = (query) => {
    const url = `${PrefixApi}phlebo/pincode/?code=${query}&city_name=${citySel}`;
    axios
      .get(url)
      .then((res) => {
        setPinSuggestions(
          res?.data?.results?.map((x) => {
            return {
              name: x.pincode + ", " + x.area,
              value: x.id,
            };
          })
        );
      })
      .catch((err) => {});
  };
  const handlePinSel = (val) => {
    setAreaPincodeId(val.value);
    setPincode(val.name);
    setPinSuggestions([]);
  };

  // const options =
  //   pincodeList?.results &&
  //   pincodeList?.results?.length > 0 &&
  //   pincodeList?.results?.map((x) => {
  //     return {
  //       name: x.pincode + ", " + x.area,
  //       value: x.id,
  //     };
  //   });
  return (
    <form onSubmit={handleSubmit}>
      <div
        className={
          addressShow
            ? `${styles.extend} ${styles.addnewAddress}`
            : `${styles.addnewAddress}`
        }
      >
        <div className="flex_1">
          <div className="box px-1">
            <p className=" d_flex  d_JFE   d_AIC">
              <AiFillCloseCircle
                className="text_pink font_3ren"
                onClick={handleClose}
              />
            </p>
            <div className={`${styles.inputDiv} normal_text d_flex flex_colmn`}>
              <label className="font_bold">Mobile Number*</label>
              <input
                className={`${styles.input} w_50 normal_text`}
                type="number"
                onWheel={(e) => e.target.blur()}
                required
                onInput={(e) => {
                  e.target.value = Math.max(0, parseInt(e.target.value))
                    .toString()
                    .slice(0, 10);
                }}
                placeholder="Enter phone number"
                value={customer_phonenumber}
                onChange={(e) => setCustomer_phonenumber(e.target.value)}
                onBlur={() => verifyMobile("mobile")}
                onFocus={() => {
                  setMobileValidation((prev) => ({
                    ...prev,
                    customer_phonenumber: true,
                  }));
                }}
              />
              <p style={{ color: "red" }}>
                {" "}
                {!mobileValidation.customer_phonenumber &&
                  "Incorrect Phone Number"}
              </p>
            </div>

            <div className={`${styles.inputDiv} normal_text d_flex flex_colmn`}>
              <label className="font_bold">Email*</label>
              <input
                placeholder="Enter Email"
                className={`${styles.input} normal_text`}
                type="email"
                value={email}
                required
                onChange={handleEmail}
              />
              <p style={{ color: "red" }}>{emailError}</p>
            </div>

            <div className={`${styles.inputDiv} normal_text d_flex flex_colmn`}>
              <label className="font_bold">House Number*</label>
              <input
                placeholder="Enter House/Flat Number"
                className={`${styles.input} normal_text`}
                type="text"
                value={houseNumber}
                required
                onChange={(e) => setHouseNumber(e.target.value)}
              />
            </div>

            <div className={`${styles.inputDiv} normal_text d_flex flex_colmn`}>
              <label className="font_bold">Address*</label>
              <input
                placeholder="Enter Address"
                className={`${styles.input} normal_text`}
                type="text"
                maxLength={30}
                value={address}
                required
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
            {/* <div className={`${styles.inputDiv} normal_text d_flex flex_colmn`}>
              <label className="font_bold">ADDRESS</label>
              <input
                placeholder="Enter Address"
                className={`${styles.input} normal_text`}
                type="text"
                value={address}
                required
                onChange={(e) => setAddress(e.target.value)}
              />
            </div> */}
            <div className={`${styles.inputDiv} normal_text d_flex flex_colmn`}>
              <label className="font_bold">Landmark</label>
              <input
                placeholder="Enter Landmark"
                className={`${styles.input} normal_text`}
                type="text"
                value={streetName}
                required
                onChange={(e) =>
                  e.target.value != " " ? setStreetName(e.target.value) : null
                }
              />
            </div>
            <div className={`${styles.inputDiv} normal_text d_flex flex_colmn`}>
              <label className="font_bold" htmlFor="city">
                City*
              </label>
            </div>
            {/* <div className={citySel!=""?`${styles.inputDiv} normal_text d_flex flex_colmn`:`${styles.inputDiv} normal_text d_flex flex_colmn disabledClass`}>
              <label className="font_bold">LANDMARK</label>
              <input className={`${styles.input} normal_text`} type="text" placeholder="Enter Landmark" onChange={(e)=>{
                  setDisplayVal(e.target.value)
                  if(e.target.value.length>2 && e.nativeEvent.data!=null){

                    getMapMyIndiaData(e.target.value)
                  }else{
                    setSuggestions([])
                  }
                  setPincodeDis(true);
                  setPincode("");
                }} 
                value={displayVal}
              />
              <div className={styles.mmiOptions}>
                {suggestions?.map((x)=>{
                  return( <><div onClick={()=>handleMmiChange(x)}>{x?.label}</div><hrs/></>)
                })}
              </div>
            </div> */}
            <div
              className={
                citySel != ""
                  ? `${styles.inputDiv} normal_text d_flex flex_colmn`
                  : `${styles.inputDiv} normal_text d_flex flex_colmn disabledClass`
              }
            >
              <label className="font_bold" htmlFor="pincode">
                Pincode*
              </label>
              <input
                required
                name="pincode"
                placeholder="Select Pincode"
                value={pincode}
                type="text"
                autoComplete="off"
                maxLength={200}
                className={`${styles.input} normal_text`}
                onChange={(e) => {
                  setPincode(e.target.value);
                  setAreapincodeErr("");
                  if (e.nativeEvent.data != null) {
                    getPincodeSuggestions(e.target.value);
                  } else {
                    setPinSuggestions([]);
                  }
                }}
              />
              <div className={styles.mmiOptions}>
                {pinSuggestions?.map((x) => {
                  return (
                    <>
                      <div onClick={() => handlePinSel(x)}>{x?.name}</div>
                      <hrs />
                    </>
                  );
                })}
              </div>
              {areapincodeErr && (
                <p className={styles.errorMsg}>Please Select Area Pincode</p>
              )}
            </div>
          </div>

          <div className="d_flex my-1 d_JCC W_100">
            {!DisableButton ? (
              <button
                className="btn text_white bg_neon font_bold "
                type="submit"
                disabled={emailError || DisableButton}
              >
                SAVE
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </form>
  );
}

export default AddAddress;
