import React, { useState, useEffect, useRef } from "react";
import { MdLogin } from "react-icons/md";
import styles from "./checkoutComponents.module.css";
import { AddPatientForm } from "./ToggleComponents";
import { IoChevronDown } from "react-icons/io5";
import {
  removeMemberFromCart,
} from "../../src/slice/CartPageSlice";
import { AiFillCloseCircle } from "react-icons/ai";
import { setloginSliderstate } from "../../src/slice/LoginPageSlice";
import { useDispatch, useSelector } from "react-redux";
import { getPackParameters } from "../../src/slice/packageSlice";
import { useRouter } from "next/router";
import { getCity, setCity } from "../../src/slice/citySlice";
import {
  getLocalCart,
  setBookingDetails,
  getBookingProcess,
  setIsDisableLocality,
} from "../../src/slice/localcartSlice";

import moment from "moment";
import {
  deleteCart,
  getGiftCardDetails,
  resetGiftCard,
} from "../../src/slice/BookingSlice";
import { getReferralPoints } from "../../src/slice/referralSlice";

import axios from "axios";
import Drawer from "@mui/material/Drawer";
import DeleteModal from "../deleteModal/DeleteModal";
import AlertModal from "../alertModal/alertModal";
import RazorPayLogo from "../../assets/svg/razorpay-logo-blue.svg";
import { LOCALITY_TIMEOUT_ID } from "../../shared/variables";
import { setSelectedAddress } from "../../src/slice/userSlice";
import { getVIP_Status } from "../../src/slice/userSlice";

export function LoginStatus() {
  const [login, setLogin] = useState(false);
  const userDetails = useSelector((state) => state.loginPageSlice);

  const dispatch = useDispatch();
  let name = "";
  let phoneNumber = "";
  useEffect(() => {
    try {
      const userDetails = JSON.parse(localStorage.getItem("user"));
      const token = userDetails && userDetails?.token;
      // var citySelect = "";

      if (token) {
        setLogin(true);
        const data = {
          token: token,
          city: citySel == undefined ? "" : citySel,
        };
      } else {
      }
    } catch {}

    if (userDetails?.useProfile?.profile?.fullname) {
      name = userDetails?.useProfile?.profile?.fullname;
      phoneNumber = userDetails?.useProfile?.profile?.phonenumber;
    }
  }, [userDetails]);
  const handleCartClick = () => {
    if (!login) {
      setTimeout(() => {
        dispatch(setloginSliderstate(true));
      }, 200);
    }
  };
  return (
    <div className={`${styles.LoginStatusContainer}`}>
      <div
        className={
          userDetails?.useProfile?.profile?.fullname
            ? `w-100 normal_text p-1`
            : `w_90 normal_text p-1`
        }
      >
        <p className="text_white">
          {" "}
          {userDetails?.useProfile?.profile?.fullname
            ? userDetails?.useProfile?.profile?.fullname
            : "Log In/Signup"}
        </p>
        <p className="font_weight-300">
          {userDetails?.useProfile?.profile?.phonenumber
            ? userDetails?.useProfile?.profile?.phonenumber
            : "Enter phone number to get started"}
        </p>
      </div>
      {userDetails?.useProfile?.profile?.fullname ? null : (
        <div
          className={`${styles.whiteIconBG} clickAfter bg_light`}
          onClick={handleCartClick}
        >
          <MdLogin />
        </div>
      )}
    </div>
  );
}

export const PackageDetailsCard = ({
  res,
  remove,
  cartArray,
  main,
  members,
  statusCheck,
  cartIdLogin,
  setPackageDetailDrawer,
  setSelectedPacakge,
  alertMessage,
  setAlertMessage,
  setShowLogin,
}) => {
  const localCart = useSelector(getLocalCart);
  const BookingProcess = useSelector(getBookingProcess);
  const [windowWidth, setWidth] = useState();
  const membersdata = useSelector(
    (state) => state.CartPageSlice.familyCartData
  );
  const citySel = useSelector(getCity);

  const addMember = useRef();

  useEffect(() => {}, [addMember]);
  useEffect(() => {
    if (window.screen) {
      setWidth(window.screen.width);
    }
  }, []);

  const [expand, setExpand] = useState(false);

  const [AdditionalMemebersArray, setAdditionalMember] = useState([]);
  useEffect(() => {
    if (BookingProcess && BookingProcess?.AdditionalMem) {
      setAdditionalMember(BookingProcess?.AdditionalMem);
    }
  }, [BookingProcess?.AdditionalMem]);

  const [Proceed, setProceed] = useState(false);

  const [selectedMembers, setSelectedMembers] = useState([]);
  const name = res?.name;
  const parameter = res?.parameter;
  const id = res?.id;
  // const { name, parameter, id } = res;
  const package_price =
    res?.package_city_prices?.package_price ?? res?.package_price;
  const offer_price = res?.package_city_prices?.offer_price ?? res?.offer_price;
  const [AddMorePatient, showPatientForm] = useState(false);
  const userDetails = useSelector((state) => state.loginPageSlice);
  const [login, setLogin] = useState(false);
  const dispatch = useDispatch();
  useEffect(() => {
    try {
      const userDetails = JSON.parse(localStorage.getItem("user"));
      const token = userDetails && userDetails?.token;
      // var citySelect = "";
      if (token) {
        setLogin(true);
      }
    } catch {}
  }, [userDetails]);

  const handleCartClick = () => {
    if (!login) {
      dispatch(setloginSliderstate(true));
      // setShowLogin(true);
    } else {
      showPatientForm(!AddMorePatient);
    }
  };

  const deleteItem = (cartId, id) => {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;

    if (token) {
      const body = {
        token,
        cart_id: cartId,
        city: citySel ?? "",
      };
      dispatch(deleteCart(body));
    }
    const deletedArray = cartArray.filter((values) => {
      
      // GA4 EVENT
      if(values.package.id === id) {
       
        const item = {
          item_id: values?.package?.id,
          item_name: values?.package?.name,
          affiliation: "Redcliffe labs",
          currency: "INR",
          item_brand: "Redcliffe labs",
          price: values?.package?.package_city_prices?.offer_price ?? values?.package?.offer_price,
          item_category: values?.package?.package_or_test
        }
        gtag("event", "remove_from_cart", {
            currency: "INR",
            value: item?.price,
            items: [
              item
            ]
        })
        if(window.Moengage){
          Moengage.track_event("remove_from_cart", item);
        }
      }
      // END GA4 EVENT
      return values?.package?.id !== id;
    });
    setTimeout(() => {
      dispatch(remove(deletedArray));
      // localstorage.setItem("localCart", JSON.stringify(deletedArray));
    }, 200);
  };

  const removeMember = (id) => {
    // const pckageId = res?.id;
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;

    const data = {
      token: token,
      body: {
        product: cartIdLogin,
        member: id,
      },
      city: citySel == undefined ? "" : citySel,
    };

    dispatch(removeMemberFromCart(data));
    const filteredArray = selectedMembers.filter((values) => {
      return values.id !== id;
    });

    setSelectedMembers(filteredArray);
  };

  const handelArrow = (packageData) => {
    setExpand(!expand);
    dispatch(getPackParameters(packageData?.id));
    setSelectedPacakge({
      ...packageData,
      name: packageData?.name?.startsWith("Recommendation Package")
        ? "Your Special Package"
        : packageData?.name,
    });
    setPackageDetailDrawer(true);
  };
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (
      membersdata.length > 0 &&
      membersdata?.filter((x) => x.product?.id === cartIdLogin)[0]
    ) {
      setSelectedMembers(
        membersdata?.filter((x) => x.product?.id === cartIdLogin)[0]?.members
      );
    }
  }, [membersdata]);

  const modalData = {
    head: "Delete a package?",
    sub: "Are you sure you want to delete this package?",
  };

  return (
    <div className={styles.cardDetail}>
      {
        <>
          <div className={`${styles.cardContent} d_flex normal_text`}>
            <div className={`${styles.card_left} flex_1 d_AIC`}>
              <p className="product__details__card__tag">
                {name?.startsWith("Recommendation Package")
                  ? "Your Special Package"
                  : name}
                <span onClick={() => handelArrow(res)} className="cur_pointer">
                  <IoChevronDown />
                </span>
              </p>
              <p>
                Includes {parameter} {parameter <= 1 ? "Test" : "Tests"}
              </p>
              <div className="product__details__card__price__wrap">
                <p className="product__details__card__price">₹{offer_price}</p>
                <span style={{ textDecoration: "line-through" }}>
                  ₹{package_price}
                </span>
              </div>

              <div
                className={`${styles.additionalMemberDiv} w-100  ${styles.expand}`}
              >
                {/* <p>{res.description}</p> */}
                {login === true && AddMorePatient == false ? (
                  <div ref={addMember}>
                    {membersdata &&
                    membersdata.length > 0 &&
                    membersdata?.filter((x) => x.product?.id === cartIdLogin)[0]
                      ?.members.length > 0
                      ? membersdata
                          ?.filter((x) => x.product?.id === cartIdLogin)[0]
                          ?.members.map((val, i) => {
                            return (
                              <div className="memberList" key={i}>
                                <PatientDiv
                                  removeMember={removeMember}
                                  memberDetail={val}
                                />
                              </div>
                            );
                          })
                      : " "}
                  </div>
                ) : (
                  ""
                )}
              </div>
            </div>
            <div className={styles.card_right}>
              <button
                id={`${cartIdLogin}_${id}`}
                onClick={() => setShow(true)}
                // className={`${styles.button} cur_pointer`}

                className="package__details__card_del__btn"
              >
                <img
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/20852aea-3662-4500-8a71-1a5cd624f1d4.png"
                  width="20px"
                  height="22px"
                />
              </button>
            </div>
          </div>
          <div
            onClick={handleCartClick}
            className={`${styles.cardMember}  cur_pointer`}
          >
            <p className="package__details__card_add__package__btn">
              + Add patients for this item
            </p>
          </div>

          {show && (
            <DeleteModal
              modalData={modalData}
              setShow={setShow}
              removeBothItem={deleteItem}
              id={{ id, cartIdLogin }}
            />
          )}
        </>
      }

      <Drawer
        anchor={windowWidth > 780 ? "right" : "bottom"}
        open={AddMorePatient}
        onClose={() => {
          showPatientForm(false);
        }}
      >
        <div className={styles.navLine} />

        <AddPatientForm
          setSelectedMembers={setSelectedMembers}
          selectedMembers={selectedMembers ?? []}
          allMembers={members}
          memberData={membersdata}
          proceedHandel={{ Proceed, setProceed }}
          cartIdLogin={cartIdLogin}
          removeMember={removeMember}
          handelForm={showPatientForm}
          res={res}
          alertMessage={alertMessage}
          setAlertMessage={setAlertMessage}
          main={main}
          AddMorePatient={AddMorePatient}
        />
      </Drawer>
    </div>
  );
};

export const ImportantMessage = (res) => {
  const { fasting_time, specimen_instructions } = res;
  return (
    <div className={`${styles.box_shadow}`}>
      <div className={`${styles.bg_red}`}>
        <p>Important Information</p>
      </div>
      <ul className={styles.unorderlist}>
        {fasting_time ? <li>{fasting_time}</li> : <li>"Dummy"</li>}
        {specimen_instructions ? (
          <li>{specimen_instructions}</li>
        ) : (
          <li>"Dummy"</li>
        )}
      </ul>
    </div>
  );
};

export const AddMore = () => {
  const router = useRouter();
  const { citySelect } = useSelector((state) => state.city);

  const city = citySelect ?? "Delhi";
  return (
    <div
      onClick={() => {
        window.screen.width < 480
          ? router.push(`/search`)
          : router.push(`/${city.toLowerCase()}/package`);
      }}
      className={`${styles.AddMore} `}
    >
      <p>+ Add more packages</p>
    </div>
  );
};

export const PatientDiv = ({ memberDetail, removeMember }) => {
  const { relation, first_name, id } = memberDetail;

  const [show, setShow] = useState(false);

  const modalData = {
    head: "Remove a patient ?",
    sub: "Are you sure you want to remove this patient ?",
  };

  return (
    <>
      <div
        className={`patientDiv d_flex border my-1 w-100 d_JSB normal_text d_AIC ${styles.patientDiv}`}
      >
        <p className="p-1 text_dark">{`${first_name} | ${relation} `} </p>
        <div
          onClick={() => setShow(true)}
          className={`${styles.button} cur_pointer`}
        >
          <img
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/a520b479-e91d-406b-8385-8027da77485a.png"
            width="25px"
            className="package__details__card__delete__icon"
          />
        </div>
      </div>

      {show && (
        <DeleteModal
          setShow={setShow}
          id={id}
          modalData={modalData}
          removeItem={removeMember}
        />
      )}
    </>
  );
};

export const InputComponent = ({
  label,
  setDisable,
  addressDetails,
  setFormObject,
  setFormValues,
  Formvalues,
  accesstoken,
  setMapAddress,
}) => {
  const [backSpace, setBackSpace] = useState(false);
  const { label: placeholder, value } = label;
  const [cityVal, setCityValue] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    if (placeholder.name == "city") {
      setCityValue(Formvalues?.city?.value ?? "");
    }
  }, []);

  const [datafromMap, setDatafromApi] = useState([]);

  const getMapPrams = async (locality, accesstoken) => {
    try {
      if (LOCALITY_TIMEOUT_ID.timeoutID !== "") {
        clearTimeout(LOCALITY_TIMEOUT_ID.timeoutID);
      }
      if (locality !== "" && locality.length) {
        LOCALITY_TIMEOUT_ID.timeoutID = setTimeout(() => {
          axios
            .get(
              `https://atlas.mapmyindia.com/api/places/search/json?query=${locality}&access_token=${accesstoken}&tokenizeAddress=true`
            )
            .then((res) => {
              setDatafromApi(res.data.suggestedLocations);
            });
          LOCALITY_TIMEOUT_ID.timeoutID = "";
        }, 1000);
      }
    } catch (error) {
      setDatafromApi([]);
    }
  };

  useEffect(() => {
    setMapAddress(datafromMap);
  }, [datafromMap]);

  const [emailError, setEmailError] = useState("");

  const handelchange = async (e) => {
    const { name, value } = e.target;
    setBackSpace(true);
    if (name == "address_line1") {
      const locality = e.target.value;
      if (locality.length > 2) {
        setTimeout(() => {
          getMapPrams(e.target.value, accesstoken);
        }, 1000);
      } else {
        if (locality == "") {
          setMapAddress([]);
        }
      }
    }

    if (name == "email") {
      const regex =
        /^(?=[A-Z0-9@.%+-]{6,254}$)[A-Z0-9.%+-]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,8}[A-Z]{2,63}$/i;
      if (!regex.test(e.target.value) && e.target.value.length > 0) {
        setEmailError("Enter a Valid Email");
        setDisable(true);
      } else {
        setEmailError("");
        setDisable(false);
      }
    }

    // if(name=="street_name"){
    //   house_number: editableAddress?.house_number ?? "",
    //   address_line2: editableAddress?.address_line2 ?? "",
    //   city: editableAddress?.city?.display_name ?? "",
    //   customer_pincode: editableAddress?.customer_pincode ?? "",
    //   email: editableAddress?.email ?? "",
    //   : editableAddress?.street_name ?? "",
    //   latitude: editableAddress?.latitude ?? "",
    //   address_line1: editableAddress?.address_line1 ?? "",
    //   longitude: editableAddress?.longitude ?? "",
    // }

    setFormValues({
      ...Formvalues,
      [name]: value,
      error: "",
    });
    // setErrors({
    //   ...errors,
    //   [name]: "",
    // });
  };

  const handelPress = (e) => {
    if (e.keyCode === 8) {
      setBackSpace(true);
    }
  };

  let isDisableLocality = useSelector(
    (state) => state.LocalCartSlice.isDisableLocality
  );

  return (
    <div>
      <div className={styles.inputDiv}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "1.6rem",
          }}
        >
          <label
            htmlFor={placeholder && placeholder.value}
            className="text-uppercase text_dark normal_text"
          >
            {placeholder && placeholder.value}
          </label>
          {/* {placeholder.value == "locality" ? <span onClick={() => { 
            setFormValues({...Formvalues , address_line1:""}) 
            setDisableLocality(false)
            }} >Change</span> : null} */}
        </div>
        <div
          className={
            placeholder.value === "locality" ? `${styles.inputFlexDiv}` : null
          }
        >
          <input
            name={placeholder && placeholder.name}
            onChange={handelchange}
            onKeyDown={handelPress}
            required
            autoComplete="off"
            disabled={
              placeholder.value === "locality" && isDisableLocality
                ? true
                : false
            }
            readOnly={
              (placeholder && placeholder.name === "city") ||
              placeholder.name === "customer_pincode"
                ? true
                : false
            }
            className={
              (placeholder && placeholder.name === "city") ||
              placeholder.name === "customer_pincode"
                ? `${styles.form_input} text_capitalize input_disable`
                : placeholder.value === "locality"
                ? ` ${styles.crossInput}`
                : `${styles.form_input} `
            }
            placeholder={
              placeholder && placeholder.value === "locality"
                ? `Search Here...`
                : "Type Here..."
            }
            value={
              placeholder && placeholder.value && placeholder.value === "city"
                ? cityVal
                : Formvalues[`${placeholder.name}`]
            }
          />
          {placeholder.value === "locality" && isDisableLocality ? (
            <AiFillCloseCircle
              onClick={() => {
                setFormValues({
                  ...Formvalues,
                  address_line1: "",
                  customer_pincode: "",
                  city: "",
                });
                dispatch(setIsDisableLocality(false));
              }}
            />
          ) : null}
        </div>

        <span className="error normal_text">
          {placeholder.name == "email" && emailError !== "" ? emailError : ""}
        </span>
      </div>
      {/* 
        {placeholder && placeholder.value === "locality" ?
          <div className='normal_text btn_color d_flex d_AIC  ' >
            <BiCurrentLocation />
            <span className='mx-1 clickAfter cur_pointer'> Use current location</span>
          </div> : null} */}
    </div>
  );
};

export const RadioSelectDiv = ({ values, setMode, selectedMode }) => {
  const dispatch = useDispatch();
  const BookingProcess = useSelector(getBookingProcess);

  // useEffect(() => {
  //   if (BookingProcess?.paymentMode) {
  //     setMode(BookingProcess?.paymentMode);
  //   }
  // }, [BookingProcess]);
  const handelPaymentMode = () => {
    setMode(values.title);

    dispatch(
      setBookingDetails({
        ...BookingProcess,
        paymentMode: values.title === "Pay Online" ? "Pay Online" : "Pay Later",
      })
    );
  };
  return (
    <div
      onClick={() => handelPaymentMode()}
      className={
        selectedMode === values?.title
          ? `${styles.selected_payment} cur_pointer checkout__payment__options__slide`
          : `checkout__payment__options__slide cur_pointer `
      }
    >
      <p
        style={{
          display: "flex",
          width: "100%",
          columnGap: "1rem",
          alignItems: "center",
        }}
        className="text_dark"
      >
        {values?.title}
        {values?.title === "Pay Online" && (
          <span
            style={{
              display: "inline-block",
              height: "2.5rem",
              width: "10rem",
            }}
          >
            <RazorPayLogo height="100%" width="100%" />
          </span>
        )}
      </p>
      <p className="d_flex">
        <input
          type="radio"
          name="payment_options"
          id=""
          checked={selectedMode === values?.title}
        />
      </p>
    </div>
  );
};

export const CoupnComponent = ({
  coupnInfo,
  events,
  redcash,
  referral,
  disableHandler,
}) => {


  const dispatch = useDispatch();

  const referralBalance = useSelector(
    (state) => state.referralSlice.total_balance
  );

  const { type, extras, clickEventOnly } = coupnInfo;
  const { coupnDrawer, setCoupnDrawer } = events;

  const [checked, setChecked] = useState(false);
  const [refChecked, setRefChecked] = useState(false);
  const [giftCard, setGiftCard] = useState("");
  const [initializeGiftCard, setInitializeGiftCard] = useState(true);
  const [giftCardApplyMessage, setGiftCardApplyMessage] = useState("");
  const [alertMessage, setAlertMessage] = useState("");

  const [referralStatus, setRefferalStatus] = useState(false);

  const giftCardDetailsObj = useSelector(
    (state) => state.BookingSlice.giftCardDetails
  );
  const giftCardDetails = giftCardDetailsObj?.results ?? [];

  const localCart = useSelector(getLocalCart);
  const BookingProcess = useSelector(getBookingProcess);
  const cumulativeOfferPrice = BookingProcess?.cumulativeOfferPrice ?? 0;

  const userDetails = JSON.parse(localStorage.getItem("user"));
  const token = userDetails && userDetails?.token;

  const selectedTimeSlot = useSelector(
    (state) => state.LocalCartSlice?.selectedTime
  );

  const VIP_Status = useSelector(getVIP_Status)

  useEffect(() => {
    dispatch(setBookingDetails({ ...BookingProcess, offers: null }));
    if (typeof window !== undefined) {
      const user = JSON.parse(localStorage.getItem("user"));
      dispatch(getReferralPoints(user?.token));
    }
  }, [cumulativeOfferPrice]);

  useEffect(() => {
    if (type === "giftCard") {
      if (initializeGiftCard) {
        dispatch(resetGiftCard());
        setInitializeGiftCard(false);
      } else {
        if (giftCardDetailsObj?.results !== undefined) {
          if (giftCardDetails.length === 0) {
            // setGiftCardApplyMessage("Invalid Code");
            setAlertMessage("Invalid Code");
          } else if (giftCardDetails[0]?.is_active === false) {
            setAlertMessage("Gift Card Expired");
            // setGiftCardApplyMessage("Gift Card Expired");
          } else if (giftCardDetails[0]?.is_active === true) {
            if (giftCardDetails[0].amount === 0) {
              setAlertMessage("Gift Card Balance is 0");
            } else {
              let totalCheckoutPrice =
                cumulativeOfferPrice + (VIP_Status ? 0 : (selectedTimeSlot?.phlebo_cost ?? 0));
              // if (
              //   localCart?.length &&
              //   (localCart[0]?.package?.min_booking_amount_for_phlebo ?? 200) >
              //     cumulativeOfferPrice
              // ) {
              //   totalCheckoutPrice = localCart[0]?.package?.phlebo_cost ?? 100;

              // }
              let discount = 0;
              // if (
              //   totalCheckoutPrice <
              //   localCart[0]?.package?.min_booking_amount_for_phlebo
              // ) {
              //   discount = Math.min(
              //     totalCheckoutPrice + localCart[0]?.package?.phlebo_cost,
              //     giftCardDetails[0]?.amount ?? 0
              //   );
              // } else {
              //   discount = Math.min(
              //     totalCheckoutPrice,
              //     giftCardDetails[0]?.amount ?? 0
              //   );
              // }

              discount = Math.min(
                totalCheckoutPrice,
                giftCardDetails[0]?.amount ?? 0
              );

              dispatch(
                setBookingDetails({
                  ...BookingProcess,
                  offers: {
                    type: "giftCard",
                    method: giftCardDetails[0],
                    amount: discount,
                  },
                })
              );
              // setAlertMessage("Gift Card Applied");
              // setGiftCardApplyMessage("Gift Card Applied");
            }
          }
        }
      }
    }
  }, [giftCardDetailsObj]);

  useEffect(() => {
    setChecked(false);
  }, [localCart.length]);

  const handelDrawer = (type) => {

    if (
      BookingProcess?.offers?.type == type ||
      BookingProcess?.offers === null ||
      BookingProcess?.offers === undefined ||
      Object.keys(BookingProcess?.offers).length === 0
    ) {
      if (type === "coupn") {

        if (BookingProcess?.offers?.type === "coupn") {
          dispatch(setBookingDetails({ ...BookingProcess, offers: null }));
        } else {
          setCoupnDrawer(true);
        }
        return;
      }

      if (type === "giftCard") {
        const userDetails = JSON.parse(localStorage.getItem("user"));
        const token = userDetails && userDetails?.token;

        if (BookingProcess?.offers?.type === "giftCard") {
          dispatch(setBookingDetails({ ...BookingProcess, offers: null }));
          setGiftCard("");
        } else {
          const regex = /^[a-zA-Z0-9]+$/;
          if (!giftCard.match(regex)) {
            setAlertMessage("Invalid Code");
          } else {
            const data = {
              token,
              searchName: giftCard,
            };
            dispatch(getGiftCardDetails(data));
          }
        }
        return;
      }

      if (type === "redcash" && redcash) {
        if (!checked) {
          let totalCheckoutPrice = cumulativeOfferPrice;
          if (
            localCart?.length &&
            (localCart[0]?.package?.min_booking_amount_for_phlebo ?? 200) >
              cumulativeOfferPrice
          ) {
            totalCheckoutPrice += localCart[0]?.package?.phlebo_cost ?? 100;
          }
          const amount = Math.min(
            Math.floor(0.25 * totalCheckoutPrice),
            redcash
          );
          dispatch(
            setBookingDetails({
              ...BookingProcess,
              offers: { type: "redcash", amount: amount },
            })
          );
          setChecked(true);
        } else {
          dispatch(setBookingDetails({ ...BookingProcess, offers: null }));
          setChecked(false);
        }
        return;
      }
    }
  };


  return (
    <>
      <div
        className={` coupnDiv ${
          clickEventOnly ? "cur_pointer" : ""
        }   checkout__inner__coupon__slide`}
        onClick={() => {
          (type == "redcash" || type == "coupn") &&
            (() => {
              handelDrawer(type);
            });
        }}
        style={
          BookingProcess?.offers?.type !== undefined &&
          BookingProcess?.offers?.type !== type
            ? {
                filter: "grayscale(100%)",
                opacity: "0.5",
                pointerEvents: "none",
              }
            : {}
        }
      >
        <div className="checkout__coupon__left__panel">
          <div className="checkout__coupon__image">
            <img src={extras?.img} />
          </div>

          <div className="checkout__coupon__head__text">
            <p>
              {BookingProcess?.offers?.type === type &&
              (type === "coupn" || type === "redcash")
                ? type === "coupn"
                  ? `Coupon Applied ${BookingProcess?.offers?.method?.name}`
                  : `RedCash Applied ₹${BookingProcess?.offers?.amount}`
                : extras?.text[0]}
            </p>
            {clickEventOnly ? (
              <p className="text_secondary">
                {BookingProcess?.offers?.type === "coupn" && type === "coupn"
                  ? BookingProcess?.offers?.method?.is_red_cash === true
                    ? `Redcash Cashback 
                  ${
                    BookingProcess?.offers?.method?.discount_type === "amount"
                      ? "₹"
                      : ""
                  }
                  ${BookingProcess?.offers?.method?.discount} 
                  ${
                    BookingProcess?.offers?.method?.discount_type ===
                    "percentage"
                      ? "%"
                      : ""
                  }
                  applied `
                    : `you saved ₹${BookingProcess?.offers?.amount} on this booking`
                  : token &&
                    (extras?.text[1]
                      ? `${extras?.text[1]} ₹${redcash ?? 0} `
                      : "")}
              </p>
            ) : (
              <div>
                <input
                  className={`normal_text border_none ${styles.hr} ${
                    BookingProcess?.offers?.type === "giftCard"
                      ? "text_secondary"
                      : ""
                  }`}
                  placeholder={extras?.text[1]}
                  value={`${giftCard}${
                    BookingProcess?.offers?.type === "giftCard"
                      ? " Applied"
                      : ""
                  }`}
                  onChange={(e) => setGiftCard(e.target.value)}
                />
              </div>
            )}
          </div>
        </div>

        {extras?.btn === "btn" ? (
          <input
            type="checkbox"
            disabled={redcash ? false : true}
            checked={checked || BookingProcess?.offers?.type === "redcash"}
            className="checkout__coupon__input"
          />
        ) : (
          <p
            onClick={() => handelDrawer(type)}
            className={`checkout__coupon__input ${
              BookingProcess?.offers?.type === type
                ? "checkout__coupon__remove"
                : ""
            }`}
          >
            {BookingProcess?.offers?.type === "coupn" && type === "coupn"
              ? "Remove"
              : BookingProcess?.offers?.type === "giftCard" &&
                type === "giftCard"
              ? "Remove"
              : extras?.btn}
          </p>
        )}
      </div>
      <AlertModal
        alertMessage={alertMessage}
        setAlertMessage={setAlertMessage}
      />
    </>
  );
};

export const UserAddressDetails = ({
  addressDetails,
  editFun,
  activeAddress,
  setActiveAddress,
  arrayEditStateFunc,
}) => {
  const dispatch = useDispatch();
  const BookingProcess = useSelector(getBookingProcess);

  const AddAddress = useRef();
  const {
    house_number,
    street_name,
    city,
    id,
    address_line2,
    address_line1,
    customer_pincode,
  } = addressDetails;
  const userDetails = useSelector((state) => state.loginPageSlice);

  const handelActiveDiv = () => {
    // try{
    //   addressChangeTimeoutId && clearTimeout(addressChangeTimeoutId);
    // } catch {
    // }
    setActiveAddress(addressDetails);
    dispatch(setSelectedAddress(addressDetails));
    dispatch(setCity(city?.display_name.replaceAll(" ", "_")));
    localStorage.setItem(
      "city",
      city?.display_name.replaceAll(" ", "_") ?? "Delhi"
    );
    dispatch(
      setBookingDetails({ ...BookingProcess, selectedAddress: addressDetails })
    );
  };

  // useEffect(() => {
  //   dispatch(
  //     setBookingDetails({ ...BookingProcess, selectedAddress: activeAddress })
  //   );
  //   dispatch(setCity(activeAddress?.city?.display_name.replaceAll(' ','_')));
  //   localStorage.setItem("city", activeAddress?.city?.display_name.replaceAll(' ', '_') ?? "Delhi");
  // }, [activeAddress]);

  const EditFunction = (param) => {
    editFun({ drawer: true, type: "edit" });
    arrayEditStateFunc(param);
    dispatch(setIsDisableLocality(true));
  };

  return (
    <>
      <div
        onClick={handelActiveDiv}
        className={
          activeAddress && activeAddress.id === addressDetails?.id
            ? `${styles.patientDiv} checkout_saved_address__card   bg_curpointer`
            : `$ checkout_saved_address__card   bg_curpointer`
        }
      >
        <div className="checkout__saved__address__username__wrapper">
          <p className="checkout__saved__address__username"> {house_number}</p>
          <input
            className="font_2ren"
            checked={activeAddress && addressDetails.id == activeAddress?.id}
            name="address"
            type="radio"
          />
        </div>
        <div className="d_flex my-1 normal_text">
          <div className=" flex_1">
            <p>
              {address_line2}, {street_name}
            </p>
            <p>{`Near ${address_line1}`}</p>
          </div>

          <p
            className="checkout__saved__address__edit__btn"
            onClick={() => EditFunction(addressDetails)}
          >
            Edit
          </p>
        </div>
      </div>
    </>
  );
};

export const SlotDetails = ({ selDate, timeSlots, selTime }) => {
  const BookingProcess = useSelector(getBookingProcess);
  const collectionSlot = { selDate, timeSlots };



  const dispatch = useDispatch();
  useEffect(() => {
    if (selDate && timeSlots) {
      dispatch(setBookingDetails({ ...BookingProcess, collectionSlot }));
    }
  }, [selDate, timeSlots]);

  return (
    <div className="checkout__selected__slots__wrapper">
      <div className="font_1-3ren w_47 ">
        <label className="text_dark">Date</label>
        <p className={`${styles.patientDivSlot} p-1 text_dark center `}>
          {`${moment(selDate.date).format("MMM Do")} (${moment(
            selDate.date
          ).format("ddd")})`}
        </p>
      </div>
      <div className="font_1-3ren w_47">
        <label className="text_dark">Time</label>
        {selTime && selTime !== "" ? (
          <>
            <p
              className={`${styles.patientDivSlot} p-1 text_dark d_flex d_JCC`}
            >
              {" "}
              {selTime?.start_time1hr} - {selTime?.end_time1hr}{" "}
            </p>
          </>
        ) : null}
      </div>
    </div>
  );
};

export const CartRedirect = ({ cartDetails }) => {
  const router = useRouter();
  const localCart = useSelector(getLocalCart);

  let sum = 0;
  let validator = 0;
  if (!cartDetails) {
    cartDetails = localCart;
  }
  cartDetails.map((values) => {
    sum +=
      values.package?.package_city_prices?.offer_price ??
      values.package?.offer_price;
  });

  //  const finalPrice =  FinalPrice();
  return (
    <>
      {cartDetails.length ? (
        <div className={`${styles.cartRedirect}`}>
          <div>
            {cartDetails.length == 1
              ? `${cartDetails.length} Item `
              : `${cartDetails.length} Items `}{" "}
            | ₹{sum}
          </div>
          <div onClick={() => router.push("/checkout")}>VIEW CART</div>
        </div>
      ) : null}
    </>
  );
};