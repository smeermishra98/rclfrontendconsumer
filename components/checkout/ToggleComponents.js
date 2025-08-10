import React, { useState, useEffect, useRef } from "react";
import styles from "./Toggle.module.css";
import { PrefixApi } from "../../src/slice/PrefixApi";

import {
  verifyUserName,
} from "../../components/Lpcomponent/FormValidationFunction";
import {
  InputComponent,
  RadioSelectDiv,
  CoupnComponent,
  SlotDetails,
} from "./index";

import { BsChevronLeft, BsChevronUp } from "react-icons/bs";
import { offersData } from "./data";

import { setloginSliderstate } from "../../src/slice/LoginPageSlice";
import { useSelector, useDispatch } from "react-redux";
import { AiFillInfoCircle } from "react-icons/ai";
import moment from "moment";
import Image from "next/legacy/image";
import {
  getAddresses,
  addMember,
  editMember,
  getMapMyIndiaAccessToken,
  addMemberToPackage,
  postAddresses,
  editAddresses,
} from "../../src/slice/BookingSlice";
import {
  getBookingProcess,
  setBookingDetails,
  setSelectedTime,
  setIsDisableLocality,
  getLocalCart,
} from "../../src/slice/localcartSlice";
import {
  getAppointmentSlot,
  getCouponCode,
  removeMemberFromCart,
} from "../../src/slice/CartPageSlice";
import axios from "axios";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { setCity } from "../../src/slice/citySlice";

//import { getCouponCode, getRedCash } from "../../src/slice/CartPageSlice";
import AlertModal from "../alertModal/alertModal";
import { setSelectedAddress } from "../../src/slice/userSlice";
import { unwrapResult } from "@reduxjs/toolkit";

// ---------------------FOR VIP MEMBERSHIP--------------
import { getVIP_Status } from "../../src/slice/userSlice";
// -------------------END FOR VIP MEMBERSHIP----------------
function ToggleComponents({
  title,
  desc,
  toggleFun,
  activeToggle,
  drawerFun,
  login,
}) {
  const dispatch = useDispatch();

  const handleCartClick = () => {
    if (!login) {
      dispatch(setloginSliderstate(true));
    } else {
      handelClick();
    }
  };

  const handelClick = (e) => {
    toggleFun(title);
    drawerFun(true);
  };

  return (
    <div
      onClick={handleCartClick}
      className={`${styles.background} clickAfter`}
    >
      <ToggleHead login={login} title={title} desc={desc} />
    </div>
  );
}

const ToggleHead = ({ title, desc, func }) => {
  const [login, setLogin] = useState(false);
  useEffect(() => {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;

    if (token) {
      setLogin(true);
    }
  }, [login]);

  return (
    <div className="normal_text">
      <div style={{ display: "flex", alignItems: "center" }}>
        {login ? (
          <BsChevronLeft
            style={{ color: "black", marginRight: "2rem", fontSize: "2.4rem" }}
            onClick={() => func({ drawer: false, type: "addNew" })}
          />
        ) : (
          ""
        )}

        <h2 className="text_dark font_bold font_2ren"> {title}</h2>
      </div>

      <p
        style={{
          margin: "0 0 0 37px",
        }}
      >
        {desc}
      </p>
    </div>
  );
};

export const AddressForm = ({
  title,
  desc,
  citySelected,
  windowWidth,
  openDrawer,
  setDrawer,
  drawer,
  editableAddress,
}) => {
  const [Formvalues, setValues] = useState({
    house_number: editableAddress?.house_number ?? "",
    address_line2: editableAddress?.address_line2 ?? "",
    city: editableAddress?.city?.display_name ?? "",
    customer_pincode: editableAddress?.customer_pincode ?? "",
    email: editableAddress?.email ?? "",
    street_name: editableAddress?.street_name ?? "",
    latitude: editableAddress?.latitude ?? "",
    address_line1: editableAddress?.address_line1 ?? "",
    longitude: editableAddress?.longitude ?? "",
  });

  const [disable, setDisable] = useState(false);

  const mapAddressToken = useSelector(
    (state) => state.BookingSlice.LoadingAccessToken
  );
  const { accesstoken } = mapAddressToken;
  const dispatch = useDispatch();
  const userDetails = useSelector(
    (state) => state.loginPageSlice.selectUserDetails
  );
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    // const token = userDetails && userDetails?.token;
    const data = { token: user?.token };

    if (user && user?.token) {
      dispatch(getAddresses(data));
      dispatch(getMapMyIndiaAccessToken(user?.token));
    }
  }, [userDetails]);
  const userAddresses = useSelector((state) => state.BookingSlice.addresses);
  const formRef = useRef();
  const [formDisplay, setForm] = useState(false);
  const [addressDetails, setaddressDetails] = useState("");

  const [AlreadyAddedAddress, setAlreadyAdreess] = useState([]);

  useEffect(() => {
    if (drawer) {
      setAlreadyAdreess([]);
    } else {
      setAlreadyAdreess(userAddresses && userAddresses);
    }
  }, [userAddresses, drawer]);

  const local = {
    id: 2,
    label: {
      name: "address_line1",
      value: "locality",
    },
  };

  const inputFieds = [
    {
      id: 2,
      label: {
        name: "house_number",
        value: "HOUSE NO./FLAT NO.*",
      },
      value: addressDetails?.house_number,
    },
    {
      id: 1,
      label: {
        name: "email",
        value: "Email*",
      },
      value: addressDetails?.email,
    },
    {
      id: 3,
      label: {
        name: "address_line2",
        value: "APARTMENT/BUILDING NAME/COLONY*",
      },
      value: addressDetails?.address_line2,
    },
    {
      id: 5,
      label: {
        name: "street_name",
        value: "LANDMARK*",
      },
    },
    {
      id: 4,
      label: {
        name: "city",
        value: "City",
        citySelect: true,
      },
      value: "delhi",
    },
    {
      id: 5,
      label: {
        name: "customer_pincode",
        value: "PINCODE",
      },
      value: addressDetails?.areapincode?.pincode,
    },
  ];

  const [formBody, setFormObject] = useState({});
  const [mapMyAddress, setMapAddress] = useState([]);
  const [eloc, setEloc] = useState("");
  const [cityId, setCityApiId] = useState(editableAddress?.city?.id ?? "");
  const [editAddId, setEditableAdreess] = useState(editableAddress?.id ?? "");
  const [formFunction, setFormFuction] = useState("add");

  const handelAddressForm = async (e) => {
    e.preventDefault();
    setFormObject(Formvalues);

    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    const newObject = { ...Formvalues };
    newObject.city = cityId;

    const data = {
      newObject,
      token: token,
    };

    if (
      Formvalues.house_number.trim().length > 0 &&
      Formvalues.street_name.trim().length > 0 &&
      Formvalues.address_line2.trim().length > 0 &&
      Formvalues.address_line1 !== "" &&
      Formvalues.city !== "" &&
      Formvalues.email.trim().length > 0
    ) {
      if (error !== "") {
        // alert("error occured");
      } else {
        if (editAddId !== "") {
          data.id = editAddId;
          const resp = await dispatch(editAddresses(data));
          await unwrapResult(resp);
          dispatch(setSelectedAddress(resp.payload));
        } else {
          dispatch(postAddresses(data));
        }

        setValues({
          house_number: "",
          address_line2: "",
          city: "",
          customer_pincode: "",
          email: "",
          street_name: "",
          address_line1: "",
        });
        setDrawer({ drawer: false });
      }
    } else {
      setValues({
        ...Formvalues,
        error: "Please fill all details",
      });
    }
    //dispatch(postAddresses(data))
  };

  const [activeAddress, setActiveAddress] = useState("");

  const handelSelectOption = (params) => {
    setMapAddress([]);
    setValues({
      ...Formvalues,
      address_line1: params?.placeAddress,
      customer_pincode: Number(params?.addressTokens?.pincode),
    });
    setEloc(params?.eLoc);
    dispatch(setIsDisableLocality(true));
  };

  const [error, setError] = useState("");
  const [elocData, setElocData] = useState("");

  const [notServiceableModal, setNotServiceableModal] = useState(false);

  const handelElocApi = async () => {
    try {
      const res = await axios.get(
        `${PrefixApi}booking/checking-geofence-area-mapmyindia_2/?eloc=${eloc}`
      );
      if (res) {
        setElocData(res.data);
        setError("");
      }
    } catch (error) {
      if (error?.response?.status === 400 || error?.response?.data?.errors) {
        setNotServiceableModal(true);
        setError("We do not provide services on selected location");
      }
    }
  };
  useEffect(() => {
    if (eloc && eloc !== "") {
      handelElocApi();
    }
  }, [eloc]);
  useEffect(() => {
    if (elocData !== "") {
      setValues({
        ...Formvalues,
        city: elocData?.city_name,
        latitude: elocData?.latitude,
        longitude: elocData?.longitude,
      });
      setCityApiId(elocData?.cityid);
      dispatch(setCity(eloc.city_name));
    } else {
    }
  }, [elocData]);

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

  return (
    <div className={`${styles.slotForm} p-2`}>
      <ToggleHead
        title={openDrawer.type == "edit" ? "EDIT ADDRESS" : title}
        // title={title}
        func={setDrawer}
        desc={desc}
      />
      <div className="font_2ren text_dark d_flex d_AIC font_bold my-2">
        {/* <span
            onClick={() => formDisplay ? setForm(!formDisplay) : setDrawer(false)}
            className="d_flex" ><BsChevronLeft /> </span>  <p className="mx-2">{!formDisplay ? "SELECT / " : ""} ADD ADDRESS</p> */}
      </div>

      <div>
        <form
          className="activeClass"
          ref={formRef}
          onSubmit={handelAddressForm}
        >
          <Modal
            open={notServiceableModal}
            onClose={() => {
              setNotServiceableModal(false);
              setValues({
                ...Formvalues,
                address_line1: "",
                city: "",
                customer_pincode: "",
              });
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
                <h1 style={{ marginBottom: "2rem" }}>{error}</h1>
                <button
                  className={styles.okBtn}
                  onClick={() => {
                    setNotServiceableModal(false);
                    dispatch(setIsDisableLocality(false));
                    setValues({
                      ...Formvalues,
                      address_line1: "",
                      city: "",
                      customer_pincode: "",
                    });
                  }}
                >
                  Ok
                </button>
              </div>
            </Box>
          </Modal>
          <InputComponent
            Formvalues={Formvalues}
            setFormObject={setFormObject}
            setFormValues={setValues}
            label={local}
            eloc={eloc !== "" && eloc}
            accesstoken={accesstoken}
            setMapAddress={setMapAddress}
            setDisable={setDisable}
            mapMyAddress={mapMyAddress}
          />

          {mapMyAddress && mapMyAddress?.length > 0 && (
            <div className={`${styles.cityDropdown} border `}>
              <p
                className="btn_blue font_2ren text_white p-1"
                style={{ position: "sticky", top: 0 }}
              >
                Select Locality
              </p>

              <ul className="normal_text ">
                {mapMyAddress
                  .filter((x) => {
                    return (
                      x?.type !== "CITY" &&
                      x?.type !== "STATE" &&
                      x?.type !== "PINCODE"
                    );
                  })
                  .map((addrr) => {
                    return (
                      <li
                        key={addrr.orderIndex}
                        onClick={() => handelSelectOption(addrr)}
                        type={addrr?.type}
                        style={{ listStyle: "none" }}
                        className="norml_text btn_color p-1 cur_pointer"
                      >
                        {addrr.placeAddress}
                      </li>
                    );
                  })}
              </ul>
            </div>
          )}

          {inputFieds.map((values, index) => {
            return (
              <div key={index}>
                <InputComponent
                  Formvalues={Formvalues}
                  setFormObject={setFormObject}
                  setFormValues={setValues}
                  addressDetails={addressDetails}
                  label={values}
                  accesstoken={accesstoken}
                  info={values}
                  setDisable={setDisable}
                  setMapAddress={setMapAddress}
                  mapMyAddress={mapMyAddress}
                />
              </div>
            );
          })}
          <p className="error my-1">{Formvalues?.error}</p>
          <div className="d_flex d_JSB">
            <button
              disabled={disable}
              type="submit"
              className={
                disable
                  ? ` bg_disable w-100 btn_blue btn text_white normal_text clickAfter`
                  : `w-100 btn_blue btn text_white normal_text clickAfter`
              }
            >
              Save Address
            </button>
          </div>
        </form>

        {/* <div className={`${styles.hr}`} /> */}
      </div>
    </div>
  );
};

export const SlotComponent = ({ title, desc, activeAddress }) => {
  const [formDisplay, setForm] = useState(true);

  // -----------------FOR VIP MEMBERSHIP---------------
  const VIP_Status = useSelector(getVIP_Status);
  // ----------------END FOR VIP MEMBERSHIP---------------

  const toogleForm = () => {
    if (activeAddress !== null) {
      setForm(true);
    } else {
      toast.error("Select booking address!", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    }
  };

  const [calenderDates, setCalenderDates] = useState([]);
  const dispatch = useDispatch();
  const setCalender = () => {
    let tempCaldrDates = [];
    for (let index = 0; index < 4; index++) {
      let tempObj = {
        formattedDate: moment()
          .add(index, "day")
          .format("DD MMM")
          .toUpperCase(),
        date: moment().add(index, "day").format("YYYY-MM-DD"),
      };
      tempCaldrDates.push(tempObj);
    }
    setCalenderDates(tempCaldrDates);
  };

  const [selDate, setSelDate] = useState({
    formattedDate: moment(new Date()).format("DD MMM"),
    date: moment(new Date()).format("YYYY-MM-DD"),
  });

  useEffect(() => {
    dispatch(setSelectedTime({}));
  }, []);

  useEffect(() => setCalender(), []);
  useEffect(() => {
    const user = JSON.parse(localStorage?.getItem("user"));
    const zoneId = activeAddress && activeAddress?.city?.customer_zone;
    if (selDate) {
      let data = {
        token: user?.token,
        body: {
          date: selDate.date,
          zoneId: zoneId,
        },
      };
      if (zoneId !== undefined && zoneId !== "") {
        dispatch(getAppointmentSlot(data));
      }
    }
  }, [selDate, activeAddress]);

  // useEffect(() => {
  //   if (activeAddress !== null) {
  //     setForm(true);
  //   }
  // }, [activeAddress]);

  const { appointmentSlots } = useSelector((state) => state.CartPageSlice);
  const [timeSlots, setTimeSlots] = useState();
  const timeNow = new Date().getHours();

  const [selTime, setSelTime] = useState("");

  const cumulativeOfferPrice = useSelector(
    (state) => state.LocalCartSlice?.BookingDetails?.cumulativeOfferPrice
  );

  const minAmount = useSelector(
    (state) =>
      state.LocalCartSlice?.localCart[0]?.package?.min_booking_amount_for_phlebo
  );

  const BookingProcess = useSelector(getBookingProcess);

  useEffect(() => {
    if (selTime !== "") {
      setForm(false);
    }
  }, [selTime]);

  useEffect(() => {
    const slots = appointmentSlots && appointmentSlots?.results;

    if (
      selDate &&
      selDate.formattedDate &&
      parseInt((selDate?.formattedDate?.split(" "))[0]) == new Date().getDate()
    ) {
      const availableTimeSlots =
        slots &&
        slots[0].zone_data &&
        slots[0].zone_data.time_slots?.filter((timeSlots) => {
          var dateNow = moment(new Date()).format("DD/MM/YYYY HH:mm:ss");
          var dateThen = moment(new Date()).format(
            `DD/MM/YYYY ${timeSlots?.start_time}`
          );
          var timeDiff = moment(dateThen, "DD/MM/YYYY HH:mm:ss").diff(
            moment(dateNow, "DD/MM/YYYY HH:mm:ss")
          );
          return timeDiff > 5400000 && timeSlots?.available_slots > 0;
        });
      setTimeSlots(availableTimeSlots);
    } else {
      let filterSLot =
        slots &&
        slots.length > 0 &&
        slots[0].zone_data.time_slots.filter(
          (timeSlots) => timeSlots.available_slots > 0
        );
      setTimeSlots(filterSLot);
    }
  }, [appointmentSlots, selDate, timeNow]);

  return (
    <div className={`checkout__slot__container`}>
      <h4>Select Slot</h4>
      <p>Choose the slot of your preference</p>

      {activeAddress ? (
        formDisplay ? (
          <div>
            <div className="checkout__slot__block__wrapper">
              <span className="checkout__slot__block__title">Date</span>

              <div className="checkout__slot__date__container">
                {calenderDates.map((obj, index) => {
                  return (
                    <div
                      className={`cur_pointer d_flex d_AIC d_JCC p-1 normal_text ${
                        styles.detailSlot
                      } ${selDate.date == obj.date ? styles.activeSlot : null}`}
                      onClick={() => {
                        setSelDate(obj);
                        dispatch(setSelectedTime({}));
                        setSelTime("");
                      }}
                      key={index}
                    >
                      {`${obj.formattedDate} (${moment(obj.date).format(
                        "ddd"
                      )})`}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="checkout__time__block__wrapper">
              <span className="checkout__slot__block__title">Time</span>

              <div className="checkout__slot__time__container">
                {timeSlots &&
                Array.isArray(timeSlots) &&
                timeSlots.length > 0 ? (
                  <>
                    {" "}
                    {timeSlots.map((time) => {
                      return (
                        <div
                          key={time.id}
                          className={`cur_pointer d_flex AIS d_JCC p-1 normal_text flex_colmn  ${
                            styles.TimeSlot
                          } ${
                            timeSlots
                              ? selTime?.id == time?.id
                                ? styles.activeSlot
                                : null
                              : null
                          }`}
                          onClick={() => {
                            dispatch(setSelectedTime(time));
                            setSelTime(time);
                          }}
                        >
                          <p>
                            {time.start_time1hr} - {time.end_time1hr}
                          </p>
                          <span
                            className="d_flex AIS"
                            style={{
                              color:
                                cumulativeOfferPrice > minAmount
                                  ? "#a2a2a2"
                                  : time?.phlebo_cost > 0
                                  ? "red"
                                  : "#a2a2a2",
                              fontSize: "10px",
                              textDecoration:
                                VIP_Status &&
                                cumulativeOfferPrice < minAmount &&
                                time?.phlebo_cost > 0
                                  ? "line-through"
                                  : null,
                            }}
                          >
                            {cumulativeOfferPrice < minAmount
                              ? time?.phlebo_cost > 0
                                ? `+₹${time?.phlebo_cost}`
                                : "Free Slot"
                              : "Free Slot"}
                          </span>
                        </div>
                      );
                    })}
                  </>
                ) : (
                  <p
                    style={{
                      fontSize: "1.6rem",
                      color: "red",
                      marginTop: "2rem",
                      fontWeight: "500",
                    }}
                  >
                    No slot available
                  </p>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="slots__details_parent">
            <SlotDetails
              selDate={selDate}
              timeSlots={timeSlots}
              selTime={selTime}
              toogleForm={toogleForm}
            />
            {/* <div className={`${styles.hr}`} /> */}
            <p
              onClick={toogleForm}
              className="checkout__change__slot__btn cur_pointer"
              style={{ display: "inline" }}
            >
              Change Slot
            </p>
          </div>
        )
      ) : null}
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
};

export const PaymentMethod = ({ title, desc }) => {
  const dispatch = useDispatch();

  const modes = [
    { id: 1, title: "Pay Online" },
    { id: 2, title: "Cash/Card on Sample Pickup" },
  ];
  const [selectedMode, setMode] = useState("Pay Online");
  const [showPaymentOptions, setShowPaymentOptions] = useState(true);

  const cumulativeOfferPrice = useSelector(
    (state) => state.LocalCartSlice?.BookingDetails?.cumulativeOfferPrice
  );
  const discountAmount = useSelector(
    (state) => state.LocalCartSlice?.BookingDetails?.offers?.amount
  );

  const BookingProcess = useSelector(getBookingProcess);

  useEffect(() => {
    dispatch(
      setBookingDetails({ ...BookingProcess, paymentMode: "Pay Online" })
    );
  }, []);

  useEffect(() => {
    if (cumulativeOfferPrice - discountAmount === 0) {
      dispatch(setBookingDetails({ ...BookingProcess, paymentMode: "Book" }));
      setShowPaymentOptions(false);
    } else {
      if (showPaymentOptions === false) {
        setMode("Pay Online");
        dispatch(
          setBookingDetails({ ...BookingProcess, paymentMode: "Pay Online" })
        );
        setShowPaymentOptions(true);
      }
    }
  }, [cumulativeOfferPrice, discountAmount]);

  return (
    <>
      {!showPaymentOptions ? (
        <div style={{ marginBottom: "11rem" }}></div>
      ) : (
        <div className="checkout__payment__container">
          <h4>Payment</h4>
          <p>Select Payment options</p>

          <div className="checout__payment__options__wrapper">
            {modes.map((values, index) => {
              return (
                <RadioSelectDiv
                  key={index}
                  selectedMode={selectedMode}
                  setMode={setMode}
                  values={values}
                />
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};

export const OfferDiv = ({
  events,
  redcash,
  referral,
  cumulativePrice,
  cartLength,
}) => {
  const BookingProcess = useSelector(getBookingProcess);
  const localCart = useSelector((state) => state.LocalCartSlice?.localCart);
  const familyCartData = useSelector(
    (state) => state.CartPageSlice.familyCartData
  );

  const [maxRed, setMaxRed] = useState();

  // -----------------FOR VIP MEMBERSHIP---------------
  const VIP_Status = useSelector(getVIP_Status);
  // ----------------END FOR VIP MEMBERSHIP---------------

  useEffect(() => {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;

    if (token) {
      axios
        .get(`${PrefixApi}coupon/redcash/`, {
          headers: {
            Authorization: `Token ${token}`,
          },
        })
        .then((res) => setMaxRed(res.data.results[0]?.redcash_percentage));
    }
  }, []);

  const [referralAmount, setReferralAmount] = useState(0);
  const [redCashAmount, setRedcashAmount] = useState(0);
  const [maxCheck, setMaxCheck] = useState(false);

  const cumulativePriceLatest = useSelector(
    (state) => state?.LocalCartSlice?.BookingDetails?.cumulativeOfferPrice
  );
  const [offers, setOffers] = useState({
    type: "clubbed",
    referral: 0,
    redcash: 0,
  });
  const minPhleboAmount = useSelector(
    (state) =>
      state?.LocalCartSlice?.localCart[0]?.package
        ?.min_booking_amount_for_phlebo
  );

  const selectedTimeSlot = useSelector(
    (state) => state.LocalCartSlice?.selectedTime
  );

  useEffect(() => {
    if (maxCheck) {
      discountHandler();
    }
  }, [cartLength.length]);

  const dispatch = useDispatch();

  const discountHandlerRefresh = () => {
    let off = {
      type: "clubbed",
      redcash: 0,
      referral: 0,
    };

    if (maxCheck === true) {
      let totalPrice = 0;

      if (
        VIP_Status ||
        cumulativePrice > (selectedTimeSlot?.minimum_amount_phlebo_cost ?? 0)
      ) {
        totalPrice = cumulativePrice;
      } else {
        totalPrice =
          cumulativePrice +
          (selectedTimeSlot?.phlebo_cost ? selectedTimeSlot?.phlebo_cost : 0);
      }

      // let maxDiscount = parseInt(0.5 * totalPrice);
      let payableRedCash = parseInt(((maxRed ?? 25) / 100) * totalPrice);
      let appliedDiscount = 0;

      if (referral.current_point > 0) {
        let amount = Math.min(totalPrice, referral.current_point);

        setReferralAmount(amount);
        appliedDiscount = amount;

        setOffers({
          ...offers,
          type: "clubbed",
          referral: amount,
          redcash: 0,
        });

        off.referral = amount;
      }

      if (redcash > 0) {
        let amount = Math.min(
          redcash,
          payableRedCash,
          totalPrice - appliedDiscount
        );

        setRedcashAmount(amount);

        setOffers({
          ...offers,
          type: "clubbed",
          redcash: amount,
          referral: referralAmount,
        });
        off.redcash = amount;
      }

      dispatch(
        setBookingDetails({
          ...BookingProcess,
          offers: off,
        })
      );
    }

    if (!maxCheck) {
      setRedcashAmount(0);
      setReferralAmount(0);
      off.redcash = 0;
      off.referral = 0;

      dispatch(
        setBookingDetails({
          ...BookingProcess,
          offers: null,
        })
      );

      // setMaxCheck(false)
    }
  };

  const discountHandler = () => {
    let off = {
      type: "clubbed",
      redcash: 0,
      referral: 0,
    };
    if (maxCheck === false) {
      let totalPrice = 0;

      if (
        VIP_Status ||
        cumulativePrice > (selectedTimeSlot?.minimum_amount_phlebo_cost ?? 0)
      ) {
        totalPrice = cumulativePrice;
      } else {
        totalPrice =
          cumulativePrice +
          (selectedTimeSlot?.phlebo_cost ? selectedTimeSlot?.phlebo_cost : 0);
      }

      // let maxDiscount = parseInt(0.5 * totalPrice);
      let payableRedCash = parseInt(((maxRed ?? 25) / 100) * totalPrice);
      let appliedDiscount = 0;

      if (referral.current_point > 0) {
        let amount = Math.min(totalPrice, referral.current_point);

        setReferralAmount(amount);
        appliedDiscount = amount;

        setOffers({
          ...offers,
          type: "clubbed",
          referral: amount,
          redcash: 0,
        });

        off.referral = amount;
      }

      if (redcash > 0) {
        let amount = Math.min(
          redcash,
          payableRedCash,
          totalPrice - appliedDiscount
        );

        setRedcashAmount(amount);

        setOffers({
          ...offers,
          type: "clubbed",
          redcash: amount,
          referral: referralAmount,
        });
        off.redcash = amount;
      }

      dispatch(
        setBookingDetails({
          ...BookingProcess,
          offers: off,
        })
      );
    }

    if (maxCheck) {
      setRedcashAmount(0);
      setReferralAmount(0);
      off.redcash = 0;
      off.referral = 0;
      dispatch(
        setBookingDetails({
          ...BookingProcess,
          offers: off,
        })
      );
      // setMaxCheck(false)
    }
  };

  useEffect(() => {
    if (!maxCheck) {
      dispatch(
        setBookingDetails({
          ...BookingProcess,
          offers: null,
        })
      );
    }
  }, [maxCheck]);

  useEffect(() => {
    discountHandlerRefresh();
  }, [localCart, familyCartData, cumulativePrice, selectedTimeSlot]);

  const maxOffer = () => {
    if (maxCheck) {
      setReferralAmount(0);
      setRedcashAmount(0);
    } else {
      dispatch(
        setBookingDetails({
          ...BookingProcess,
          offers: null,
        })
      );
    }

    setMaxCheck(!maxCheck);
    discountHandler();
  };

  return (
    <div className="checkout__offers__container">
      <h4>Offers </h4>
      <p>Get the most out of our offers</p>

      {(redcash > 0 || referral.current_point > 0) && (
        <div
          className="checkout__max__discount__wrapper"
          style={
            BookingProcess?.offers?.type !== undefined &&
            BookingProcess?.offers?.type !== "clubbed"
              ? {
                  filter: "grayscale(100%)",
                  opacity: "0.5",
                  pointerEvents: "none",
                }
              : {}
          }
        >
          <p>
            <span>
              <Image
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/2a2c7b2e-9fb6-489d-946e-18c401a67a98.png"
                width={16}
                height={21}
                alt=""
              />
              <p>Apply Maximum Discount</p>
            </span>

            <div className="checkout__max__discount__input">
              <input
                id="max-dicount-input"
                type="checkbox"
                value={maxCheck}
                onChange={() => maxOffer()}
                checked={maxCheck}
              />
            </div>
          </p>

          <div className="checkout__disc__input__parent">
            <div className="checkout__max__discount__entries">
              {referral.current_point > 0 && (
                <div className="checkout__max__disc_mono">
                  <div>
                    <Image
                      src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/a8af4462-0f62-4ad3-8833-a2954e835085.png"
                      width={16}
                      height={16}
                      alt=""
                    />
                    <p>
                      Referral Amount Used - <span> ₹{referralAmount}</span>
                    </p>
                  </div>
                  <p>
                    Available Referral Balance ₹
                    {referral.current_point - referralAmount}
                  </p>
                </div>
              )}

              {redcash > 0 && (
                <div className="checkout__max__disc_mono">
                  <div>
                    <Image
                      src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/e7e07852-a7d9-4db7-a69a-076d9a8de1bc.png"
                      width={16}
                      height={16}
                      alt=""
                    />
                    <p>
                      Redcash Amount Used - <span> ₹{redCashAmount}</span>
                    </p>
                  </div>

                  <p>Available Redcash Balance ₹{redcash - redCashAmount}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {offersData?.map((values, index) => {
        return (
          <div className="chekout__offers__mono__slide" key={index}>
            {/* <div className={`${styles.hr}`} /> */}

            <CoupnComponent
              events={events}
              coupnInfo={values}
              redcash={redcash}
              referral={referral}
            />
          </div>
        );
      })}
    </div>
  );
};

export const AddPatientForm = ({
  handelForm,
  cartIdLogin,
  main,
  memberData,
  AddMorePatient,
  removeMember,
  allMembers,
  setSelectedMembers,
  alertMessage,
  setAlertMessage,
  res,
  selectedMembers,
}) => {
  const [addNewUser, setNewUser] = useState(false);
  const dispatch = useDispatch();
  const [newSelectedMembers, setNewSelectedMembers] = useState(
    selectedMembers ? selectedMembers.map((value) => value.id) : []
  );
  const [id, setId] = useState("");

  const citySelect = useSelector((state) => state.city.citySelect);

  const toggleMember = (memberId) => {
    if (newSelectedMembers.includes(memberId)) {
      setNewSelectedMembers(
        newSelectedMembers.filter((value) => value !== memberId)
      );
    } else {
      setNewSelectedMembers([...newSelectedMembers, memberId]);
    }
  };

  //handelhandeDesignationlChange
  const [type, setType] = useState("addnew");
  const [designation, setDesignation] = useState("Mr");
  const [handelMemberName, setMemberName] = useState("");
  const [gender, setGender] = useState("Male");
  const [age, setAge] = useState("");

  const [nameError, setNameError] = useState("");
  const [oldAdditionalMember, setOldmem] = useState([]);

  useEffect(() => {
    setDesignation("Mr");
    setGender("Male");
  }, []);
  useEffect(() => {
    if (BookingProcess?.AdditionalMem) {
      setOldmem(BookingProcess?.AdditionalMem);
    }
  }, [BookingProcess]);

  const handeDesignationlChange = (e) => {
    setDesignation(e.target.value);

    if (e.target.value === "Mr" || e.target.value === "Baby Boy") {
      setGender("Male");
    } else if (
      e.target.value === "Ms" ||
      e.target.value === "Mrs" ||
      e.target.value === "Smt" ||
      e.target.value === "Baby Girl"
    ) {
      setGender("Female");
    } else if (e.target.value === "Other") {
      setGender("Other");
    }
  };

  const MemberName = (e) => {
    const newUserName = e.target.value;
    verifyUserName(newUserName, setMemberName, setNameError);
  };
  const [bookingFor, setBookingFor] = useState("");
  const handelBookingFor = (e) => {
    setBookingFor(e.target.value);
  };
  //hdnel form

  const handelAddPatient = (e) => {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;

    e.preventDefault();

    const memberDetail = {
      token: token,
      body: {
        customer_age: age,
        customer_gender: gender,
        designation: designation,
        first_name: handelMemberName,
        last_name: "",
        relation: bookingFor,
      },
    };

    if (id !== "") {
      memberDetail.id = id;
    }
    if (type == "addnew") {
      dispatch(addMember(memberDetail));
      // Track moengage event
      window.Moengage?.track_event("rcl_add_family_member", memberDetail.body);
      setTimeout(() => {
        setNewUser(!addNewUser);
      }, 500);
    } else {
      dispatch(editMember(memberDetail));
      setTimeout(() => {
        setNewUser(!addNewUser);
      }, 500);
    }
  };

  const handelEdit = (data) => {
    setType("update");
    setNewUser(!addNewUser);
    setDesignation(data.designation);
    setMemberName(data?.first_name);
    setAge(data.customer_age);
    setBookingFor(data.relation);
    setGender(data.customer_gender);
    setId(data.id);
  };

  const AddNewUser = () => {
    setNewUser(true);
    setType("addnew");
    // setNewUser(!addNewUser)
    setDesignation("Mr");
    setMemberName("");
    setAge("");
    setBookingFor("self");
    setGender("Male");
    setId("");
  };
  const BookingProcess = useSelector(getBookingProcess);

  const proceed = async (param) => {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;

    // At most 5 member should be added
    if (newSelectedMembers.length > 5) {
      setAlertMessage("You can add maximum 5 members");
      return;
    }

    // For each member that is removed call remove member api
    const removedMembers = selectedMembers.filter(
      (value) => !newSelectedMembers.includes(value.id)
    );
    removedMembers.forEach((value) => {
      dispatch(
        removeMemberFromCart({
          token: token,
          body: {
            product: main.id,
            member: value.id,
          },
          city: citySelect,
        })
      );
    });

    const data = {
      token: token,
      body: {
        product: main.id,
        member: newSelectedMembers,
      },
      city: citySelect,
    };
    handelForm(false);
    dispatch(addMemberToPackage(data));
    // Track moengage event
    window.Moengage?.track_event("rcl_add_member_to_package", {
      version: "v5",
      package_id: main?.id,
      patient_id: newSelectedMembers,
      package_name: main?.packageCart?.name,
    });
  };

  const [ageError, setAgeError] = useState("");
  const handelAge = (e) => {
    setAge(e.target.value);
    setAgeError("");
  };

  const [disable, setDisable] = useState(false);
  useEffect(() => {
    if (ageError !== "" || nameError !== "") {
      setDisable(true);
    } else {
      setDisable(false);
    }
  }, [ageError, nameError]);

  const getGender = () => {
    if (gender === "Male") return "Male";
    if (gender === "Female") return "Female";
    if (gender === "Other") return "Other";
    return "";
  };

  return (
    <>
      <div className="container p-1 my_0">
        {addNewUser ? (
          <div className={styles.AddNewUser}>
            <div className="font_2ren text_dark d_flex d_AIC font_bold my-2">
              <span onClick={() => setNewUser(!addNewUser)} className="d_flex">
                <BsChevronLeft />{" "}
              </span>{" "}
              <p className="mx-2">
                {" "}
                {type == "addnew" ? "ADD" : "UPDATE"} PATIENT DETAILS
              </p>
            </div>
            <div className=" bg_infoWr p-1 normal_text border d_JSS d_flex d_AIC my-2">
              <span className=" font_2ren d_flex d_AIC mx-1">
                <AiFillInfoCircle />
              </span>
              <p className="text_dark">
                Sample will be picked for below patient{" "}
              </p>
            </div>
            <form onSubmit={handelAddPatient} className={`${styles.members}`}>
              <div className="normal_text  my-1">
                <label className="text_dark">NAME*</label>
                <div className=" d_AIC d_flex d_JSB">
                  <select
                    onChange={handeDesignationlChange}
                    value={designation !== "" ? designation : "Mr"}
                    className={` ${styles.dropList}  p-1 normal_text text_dark border`}
                  >
                    <option value="Mr">Mr.</option>
                    {/* <option value="Mrs">Mrs.</option> */}
                    <option value="Ms">Ms.</option>
                    {/* <option value="Smt">Smt.</option> */}
                    <option value="Baby Boy">Baby Boy</option>
                    <option value="Baby Girl">Baby Girl</option>
                    <option value="Other">Other</option>
                  </select>
                  <div className="d_flex flex_colmn activeClass">
                    <input
                      onChange={MemberName}
                      value={handelMemberName}
                      required
                      className={`${styles.inputWidth} normal_text text_dark  border p-1`}
                      placeholder="Enter name"
                    />
                    <p
                      style={{
                        position: "absolute",
                        top: " 4.4rem",
                      }}
                      className="error"
                    >
                      {" "}
                      {nameError}
                    </p>
                  </div>
                </div>
              </div>

              <div className="d_flex d_JSB">
                <div className="normal_text w_47 my-1">
                  <label className="text_dark">GENDER</label>

                  <div className=" ">
                    <input
                      readOnly={true}
                      className="normal_text text_dark w-100 p-1 border"
                      placeholder="Gender"
                      value={getGender()}
                    />
                  </div>
                </div>
                <div className="normal_text w_47 my-1">
                  <label className="text_dark">AGE</label>

                  <div className="  ">
                    <input
                      type="number"
                      onChange={handelAge}
                      className="normal_text text_dark p-1 w-100 border"
                      placeholder="Enter your age"
                      value={age}
                      min="5"
                      max="110"
                      onBlur={() => {
                        if (age > 110 || age < 5) {
                          setAgeError("Please enter age between 5 to 110");
                        } else {
                          setAgeError("");
                        }
                      }}
                      required
                    />
                  </div>
                  <p className="error">{ageError}</p>
                </div>
              </div>
              <div className="normal_text my-1">
                <label className="text_dark">BOOKING FOR</label>
                <div>
                  <select
                    className="border p-1 w-100 text_dark normal_text"
                    onChange={handelBookingFor}
                    required
                    value={bookingFor}
                  >
                    <option value="self">Self</option>
                    <option value="father_in_law">Father/Father in Law</option>
                    <option value="mother_in_law">Mother/Mother in Law</option>
                    <option value="son_in_law">Son/Son in Law</option>
                    <option value="daughter_in_law">Daughter/Daughter in Law</option>
                    <option value="spouse">Spouse</option>
                    <option value="friend">Friend</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              <div className="  my-2 mx_auto d_flex d_JSB">
                {/* <p
                  onClick={() => handelForm(!AddMorePatient)}
                  className="  btn w_47 text_secondary border"
                >
                  CANCEL
                </p> */}
                <button
                  type="submit"
                  disabled={disable}
                  className={
                    disable
                      ? `bg_disable text_white w-100 font_2ren font_bold btn_blue btn text_secondary border`
                      : `text_white w-100 font_2ren font_bold btn_blue btn text_secondary border`
                  }
                >
                  {type == "addnew" ? "Save" : "Update"} patient details
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className={styles.AddNewUser}>
            <div className="font_2ren text_dark d_flex d_AIC font_bold my-2">
              <span
                style={{ cursor: "pointer" }}
                onClick={() => handelForm(false)}
                className="d_flex"
              >
                <BsChevronLeft />{" "}
              </span>{" "}
              <p className="mx-2">SELECT / ADD PATIENTS</p>
            </div>
            {/* <ToggleHead
              title="Select Patient"
              desc="Your sample will be picked for this member"
            /> */}

            <div
              style={
                allMembers && allMembers?.length > 0
                  ? {}
                  : { display: "flex", flexDirection: "column-reverse" }
              }
            >
              <div className="d_flex  my-2 d_JSB">
                <p
                  onClick={AddNewUser}
                  className=" font_2ren  border p-1   w-100 center boxShadow text_secondary  cur_pointer "
                >
                  + Add New Patient
                </p>
              </div>
              <div className={`${styles.members} activeClass`}>
                {allMembers && allMembers?.length > 0 ? (
                  allMembers.map((values, index) => {
                    const {
                      unique_name,
                      first_name,
                      designation,
                      customer_age,
                      customer_gender,
                      relation,
                      id,
                    } = values;
                    return (
                      <div
                        className={
                          newSelectedMembers.length > 0 &&
                          newSelectedMembers.includes(id)
                            ? `${styles.patientDiv} my-1 cur_pointer`
                            : ` my-1 cur_pointer`
                        }
                        key={id}
                      >
                        <div
                          style={{
                            // border: "1px solid red",
                            minHeight: "80px",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                          }}
                          className="w-100 border p-2 normal_text"
                        >
                          <div className="d_flex d_JSB">
                            <p className="text_dark">
                              {" "}
                              {`${index + 1}.  ${
                                designation ?? ""
                              } ${first_name}`}
                            </p>
                            <input
                              onChange={() => toggleMember(values.id)}
                              checked={
                                newSelectedMembers.length > 0 &&
                                newSelectedMembers.includes(id)
                              }
                              type="checkbox"
                            />
                          </div>
                          <div
                            style={{
                              marginTop: "1rem",
                            }}
                            className="d_flex d_AIC d_JSB"
                          >
                            <div>
                              <p>{`${customer_gender} , ${customer_age} Years`}</p>
                              <p>{relation}</p>
                            </div>

                            <p
                              onClick={() => handelEdit(values)}
                              style={{
                                margin: "auto 0 0 0",
                              }}
                              className="cur_pointer text_dark font_bold"
                            >
                              Edit
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div
                    className="d_flex normal_text d_AIC   d_JCC  flex_colmn"
                    style={{ height: "40vh" }}
                  >
                    <img
                      src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/7c97d780-c833-4db6-a443-a3b730b6ba1c.png"
                      width="120px"
                    />
                    <p className="normal_text my-2">
                      You have not added any patients yet{" "}
                    </p>
                  </div>
                )}
              </div>
              {allMembers && allMembers?.length > 0 && (
                <button
                  onClick={() => proceed(res)}
                  className={`${styles.proceed} btn d_flex d_AIC d_JCC font_2ren text_white  `}
                >
                  PROCEED
                </button>
              )}
            </div>

            {/* <div className={`${styles.hr}`}></div> */}
          </div>
        )}
      </div>
    </>
  );
};

export const PackageDetailsDrawer = ({
  paramDetails,
  setPackageDetailDrawer,
  packageDetails,
}) => {
  const [active, setActive] = useState("");

  const { name, parameter, description } = packageDetails;
  return (
    <div className={`${styles.slotForm} packageDetail   p-2 normal_text`}>
      <div className="navigator text_dark d_flex d_AIC font_bold font_2ren">
        <span
          className="d_flex d_AIC "
          onClick={() => setPackageDetailDrawer(false)}
        >
          <BsChevronLeft />
        </span>
        <p className="mx-1">Package Details</p>
      </div>
      <div className="packageContent my-2">
        <p className="font_2ren font_bold text_dark">{name}</p>
        <p className="my-1">Inclusions : {parameter} Tests</p>
        <p>{description}</p>
      </div>

      <h3 className="font_bold text_dark">Test Parameters</h3>
      <p className="font_1-3ren">Helps you know your test better</p>

      {paramDetails && paramDetails?.length > 0 && (
        <div className={`${styles.parmeters}   p-1 my-1 bg_light`}>
          {paramDetails &&
            paramDetails?.length > 0 &&
            paramDetails.map((values, index) => {
              const { name, package_details } = values;
              return (
                <div className="" key={index}>
                  <div className="d_flex   d_JSB text_dark">
                    <h3 className="font_bold normal_text   text_dark">
                      {`${name}  (${
                        package_details.length > 0
                          ? `${package_details.length} Tests`
                          : "Test"
                      })`}{" "}
                    </h3>
                    <span
                      onClick={() => {
                        if (active === index) setActive("");
                        else setActive(index);
                      }}
                    >
                      <BsChevronUp
                        className={
                          active === index
                            ? `${styles.rotate} font_2ren`
                            : "font_2ren"
                        }
                      />
                    </span>
                  </div>

                  {active === index &&
                    package_details?.map((subParams, index) => {
                      return (
                        <p key={index} className="mx-1 my-1">
                          {" "}
                          <span className="font_2ren">&#8226;</span>{" "}
                          {` ${subParams?.name}`}{" "}
                        </p>
                      );
                    })}

                  <div className="hr"></div>
                </div>
              );
            })}
        </div>
      )}
    </div>
  );
};

export const CoupnDrawer = ({ events, packsId }) => {
  const dispatch = useDispatch();
  const { setCoupnDrawer } = events;

  const [couponSearchText, setCouponSearchText] = useState("");
  const [packages, setPackages] = useState({});
  const [alertMessage, setAlertMessage] = useState("");

  const familyCartData = useSelector(
    (state) => state.CartPageSlice.familyCartData
  );
  const localCart = useSelector(getLocalCart);

  const BookingProcess = useSelector(getBookingProcess);
  const coupons = useSelector((state) => state.CartPageSlice.couponCode);
  const couponsArr = coupons?.results ?? [];
  const cumulativeOfferPrice = BookingProcess?.cumulativeOfferPrice ?? 0;

  const userDetails = JSON.parse(localStorage.getItem("user"));
  const token = userDetails && userDetails?.token;
  const selectedTimeSlot = useSelector(
    (state) => state.LocalCartSlice?.selectedTime
  );

  // -----------------FOR VIP MEMBERSHIP---------------
  const VIP_Status = useSelector(getVIP_Status);
  // ----------------END FOR VIP MEMBERSHIP---------------

  const initializePackages = () => {
    let newPackages = {};
    localCart.forEach((pack) => {
      const offerPrice =
        pack?.package?.package_city_prices?.offer_price ??
        pack?.package?.offer_price;
      let membersCount = 1;
      Array.isArray(familyCartData) &&
        familyCartData.forEach((mappedPack) => {
          if (mappedPack?.product?.package?.id === pack?.package?.id)
            membersCount = mappedPack?.members?.length || 1;
        });

      const productDetails = {
        offerPrice: offerPrice,
        membersCount: membersCount,
      };

      const productId = pack?.package?.id;
      newPackages[productId] = productDetails;
    });
    setPackages({ ...newPackages });
  };

  useEffect(() => {
    const data = {
      token: token,
    };
    dispatch(getCouponCode(data));
    setCouponSearchText("");
  }, []);

  useEffect(() => {
    initializePackages();
  }, [localCart, familyCartData]);

  const handleCouponSearchTextChange = (value) => {
    setCouponSearchText(value);
    if (value === "") {
      const data = {
        token: token,
      };
      dispatch(getCouponCode(data));
    }
  };

  const handelCoupnCode = (e) => {
    e.preventDefault();

    const data = {
      token: token,
      coupCode: couponSearchText,
    };
    dispatch(getCouponCode(data));
  };

  const isCouponApplicable = (coupon) => {
    let totalPackgePrice = 0;
    if (cumulativeOfferPrice < 399) {
      totalPackgePrice = cumulativeOfferPrice;
    } else {
      totalPackgePrice = cumulativeOfferPrice + 100;
    }

    if (coupon?.is_active === false) {
      return false;
    }
    if (coupon.minimum_price > totalPackgePrice) {
      return false;
    }
    if (coupon?.org_type === "homedx") {
      if (coupon?.packages?.length === 0) return true;
      else {
        let len = coupon?.packages?.length ?? 0;
        for (let i = 0; i < len; i++) {
          if (packages[coupon.packages[i].id]) {
            return true;
          }
        }
      }
    }
    return false;
  };

  const isCouponValid = async (couponId) => {
    let isValid = false;
    if (couponId) {
      let res = await fetch(
        `${process.env.API_URL}/api/v1/coupon/red_validate/${couponId}/`,
        {
          method: "GET",
          headers: {
            Authorization: "Token " + token,
          },
        }
      );
      res = await res.json();

      isValid = !res.already_applied;
      // alert(isValid);
    }
    return isValid;
  };

  const handleCouponApply = (item) => {
    if (!isCouponValid(item.id)) {
      setAlertMessage("Coupon Not Valid");
      return;
    }

    let totalPackgePrice = 0;

    if (
      !VIP_Status &&
      cumulativeOfferPrice < selectedTimeSlot?.minimum_amount_phlebo_cost
    ) {
      totalPackgePrice =
        cumulativeOfferPrice + (selectedTimeSlot?.phlebo_cost ?? 0);
    } else {
      totalPackgePrice = cumulativeOfferPrice;
    }

    if ((item?.minimum_price ?? 0) > totalPackgePrice) {
      setAlertMessage(
        "Total price is less than the minimum price required for coupon to be applied",
        item?.minimum_price
      );
      return;
    }

    if (item?.is_red_cash !== true) {
      if (item?.discount_type === "amount") {
        let discount = 0;

        if (item?.packages.length) {
          let len = item?.packages.length;
          for (let i = 0; i < len; i++) {
            if (packages[item.packages[i].id]) {
              let packagePriceForAllMembers =
                packages[item.packages[i].id].offerPrice *
                packages[item.packages[i].id].membersCount;
              discount += Math.min(packagePriceForAllMembers, item?.discount);
            }
          }
        } else {
          discount = item?.discount ?? 0;
        }

        discount = Math.ceil(discount);

        dispatch(
          setBookingDetails({
            ...BookingProcess,
            offers: { type: "coupn", method: item, amount: discount },
          })
        );
      } else {
        const percentageToAmount = item?.discount ? item.discount / 100 : 0;
        let discount = 0;

        if (item?.packages.length) {
          let len = item?.packages.length;
          for (let i = 0; i < len; i++) {
            if (packages[item.packages[i].id]) {
              let packagePriceForAllMembers =
                packages[item.packages[i].id].offerPrice *
                packages[item.packages[i].id].membersCount;
              discount += packagePriceForAllMembers * percentageToAmount;
            }
          }
        } else {
          discount = totalPackgePrice * percentageToAmount;
        }

        discount = Math.ceil(discount);
        if (item?.upper_limit) {
          discount = Math.min(discount, item.upper_limit);
        }

        dispatch(
          setBookingDetails({
            ...BookingProcess,
            offers: { type: "coupn", method: item, amount: discount },
          })
        );
      }
    } else if (
      item?.additional_discount > 0 &&
      item?.additional_discount_type
    ) {
      if (item?.additional_discount_type === "amount") {
        let discount = 0;

        if (item?.packages.length) {
          let len = item?.packages.length;
          for (let i = 0; i < len; i++) {
            if (packages[item.packages[i].id]) {
              let packagePriceForAllMembers =
                packages[item.packages[i].id].offerPrice *
                packages[item.packages[i].id].membersCount;
              discount += Math.min(packagePriceForAllMembers, item?.discount);
            }
          }
        } else {
          discount = item?.discount ?? 0;
        }

        discount = Math.ceil(discount);

        dispatch(
          setBookingDetails({
            ...BookingProcess,
            offers: { type: "coupn", method: item, amount: discount },
          })
        );
      } else {
        const percentageToAmount = item?.additional_discount
          ? item.additional_discount / 100
          : 0;
        let discount = 0;

        if (item?.packages.length) {
          let len = item?.packages.length;
          for (let i = 0; i < len; i++) {
            if (packages[item.packages[i].id]) {
              let packagePriceForAllMembers =
                packages[item.packages[i].id].offerPrice *
                packages[item.packages[i].id].membersCount;
              discount += packagePriceForAllMembers * percentageToAmount;
            }
          }
        } else {
          discount = totalPackgePrice * percentageToAmount;
        }

        discount = Math.ceil(discount);
        if (item?.upper_limit) {
          discount = Math.min(discount, item.upper_limit);
        }
        dispatch(
          setBookingDetails({
            ...BookingProcess,
            offers: { type: "coupn", method: item, amount: discount },
          })
        );
      }
    } else {
      dispatch(
        setBookingDetails({
          ...BookingProcess,
          offers: { type: "coupn", method: item, amount: 0 },
        })
      );
    }

    // alert(`COUPN APPLIED ${item.code}`);
    setCoupnDrawer(false);
  };

  return (
    <>
      <div className={`${styles.slotForm} coupnDrawer   p-2 normal_text`}>
        <div className="navigator text_dark d_flex d_AIC font_bold font_2ren">
          <span onClick={() => setCoupnDrawer(false)} className="d_flex d_AIC ">
            <BsChevronLeft />
          </span>
          <p className="mx-1">APPLY COUPONS</p>
          {/**
           *
           * */}
        </div>
        <form
          onSubmit={handelCoupnCode}
          className="inputDiv  d_flex border my-2  boxShadow"
          style={{ overflow: "hidden" }}
        >
          <input
            value={couponSearchText}
            onChange={(e) => handleCouponSearchTextChange(e.target.value)}
            className="mx-1 normal_text"
            placeholder="Enter Coupon Code"
          />
          <button
            className="btn"
            type="submit"
            style={{
              color: "black",
            }}
          >
            SEARCH
          </button>
        </form>
        {couponsArr.filter((coupon) => isCouponApplicable(coupon)).length >
          0 && <p>Select coupons from the list</p>}
        <div className={styles.coupnList}>
          {couponsArr.filter((coupon) => isCouponApplicable(coupon)).length >
          0 ? (
            couponsArr
              .filter((coupon) => isCouponApplicable(coupon))
              .map((coupns) => {
                return (
                  <div key={coupns?.id} className="coupnCard border   p-2 my-1">
                    <div className="  d_flex d_AIC d_JSB">
                      <div className="headSection d_flex d_AIC">
                        <img
                          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/5c433c95-55e5-47ea-a466-86e32082db62.png "
                          width="23px"
                          className=" "
                        />
                        <span className="  font_bold mx-1 text_dark">
                          {coupns?.code}
                        </span>
                      </div>

                      <p
                        className="btn_color font_bold"
                        onClick={() => handleCouponApply(coupns)}
                        type="button"
                        style={{
                          border: "none",
                          background: "white",
                          cursor: "pointer",
                          padding: "0 1.5rem",
                        }}
                      >
                        Apply
                      </p>
                    </div>
                    <p className="text_secondary my-2">
                      Get{" "}
                      {coupns?.discount_type === "percentage"
                        ? `${coupns?.discount}% `
                        : `₹${coupns?.discount} `}{" "}
                      Off
                    </p>

                    <div>{coupns.tnc}</div>
                  </div>
                );
              })
          ) : (
            <p className="font_2ren text_dark center">No coupons available</p>
          )}
        </div>
      </div>
      <AlertModal
        alertMessage={alertMessage}
        setAlertMessage={setAlertMessage}
      />
    </>
  );
};

export default ToggleComponents;
