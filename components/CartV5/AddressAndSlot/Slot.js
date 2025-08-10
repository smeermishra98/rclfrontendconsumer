import Image from "next/image";
import AlertModalV5 from "../AlertModalV5/AlertModalV5";
import ShimmerCard from "../../shimmerCard/shimmerCard";
import CustomLoader from "../CustomLoader/CustomLoader";
import { Radio } from "@mui/material";
import moment from "moment";
import { useEffect, useState, Fragment } from "react";
import { useSelector } from "react-redux";
import { useCart } from "../../../src/providers/cart";
import { useDeviceType, useLoggedIn } from "../../../customHooks"

import { getVIP_Status, getVIP_Bookings, selectSelectedAddress, setSelectedAddress } from "../../../src/slice/userSlice";

import { ripple } from "../../../shared/utils";
import { RED_CART_V5_MESSAGES, EXPRESS_SLOT } from "../../../shared/variables";

import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import WatchLaterRoundedIcon from '@mui/icons-material/WatchLaterRounded';
import VIPSlotIcon from "../../../assets/svg/VIP-slot.svg"
import styles from "./Slot.module.css";
import { useDispatch } from "react-redux";
import { useRouter } from "next/router";

let timerIntervalId = "";
let selectedSlot = null;
let timerValue = "";

const initialDayTimeWiseSlots = {
  "express": [],
  "morning": [],
  "afternoon": [],
  "evening": [],
}

const dayTimes = ["express", "morning", "afternoon", "evening"];

const scrollToSlots = (deviceType, behavior = 'instant') => {
  // let ele = document.getElementById('cart-v5-address-slot-cont');
  // if (ele) {
  //   ele.scrollBy({
  //     top: ele.scrollHeight,
  //     left: 0,
  //     behavior: behavior
  //   })
  // }

  let dateCont = document.getElementById('cart-collection-date-cont');
  if (deviceType === 'mobile' && dateCont) {
    dateCont.scrollIntoView({
      behavior: behavior,
      block: 'start'
    })
  }

  let dateSlotCont = document.getElementById('cart-collection-date-slot-cont')
  if (deviceType !== 'mobile' && dateSlotCont) {
    setTimeout(() => {
      window.scrollTo(0, document.body.clientHeight - dateSlotCont.clientHeight - (136 + 180))
    }, 500)
    // let rect = dateSlotCont.getBoundingClientRect();
    // window.scrollTo(0, rect.top - (128 + 136 + 10));
  }
}


const Slot = ({ currentStep, cartErrorMessage, showAlertModal, bookingData, message }) => {
  const { collectionDate, setCollectionDate, collectionSlot, setCollectionSlot, availableSlots, slotLoading, cartInfo, isExpressSlot, applyCoupon, cart, editBookingData,setEditBookingData} = useCart();
  const deviceType = useDeviceType();
  const isLoggedIn = useLoggedIn();
  const dispatch = useDispatch();
  const router = useRouter();
  const VIP_Status = useSelector(getVIP_Status);
  const VIP_Bookings = useSelector(getVIP_Bookings);
  const selectedAddress = useSelector(selectSelectedAddress);

  // NULL represents that the value is not set. It is used to elimnate jiggy behavoiur for time when available slots has some length but slotsToMap has not been initialized.
  const [slotsToMap, setSlotsToMap] = useState(null);
  const [dayTimeWiseSlots, setDayTimeWiseSlots] = useState(initialDayTimeWiseSlots);
  const [highlightError, setHighlightError] = useState(false);
  const [timerMsg, setTimerMsg] = useState("");
  const [openSlotModal, setOpenSlotModal] = useState(false);
  const [slotModalMessage, setSlotModalMessage] = useState("");
  const [initialDateShown, setInitialDateShown] = useState(bookingData ? true : false);
  const [hidePremiumSlots, setHidePremiumSlots] = useState(false);
  const [ebSlotSet, setEbSlotSet] = useState(false);
  const [rscSlotSet, setRscSlotSet] = useState(false);


  const getDateObj = (dateOffset) => {
    let tmpDate = new Date();
    tmpDate.setDate(tmpDate.getDate() + dateOffset);
    return tmpDate;
  }

  const getFormattedDate = (dateObj) => {
    return (
      dateObj.getFullYear()
      + "-" + (dateObj.getMonth() + 1).toString().padStart(2, 0)
      + "-" + dateObj.getDate().toString().padStart(2, 0)
    )
  }

  useEffect(() => {
  let hideSlots = true
    for (let i = 0; i < cart?.length; i++) {
    if(!cart[i]?.product?.package?.exclude_premium_slot && cart[i]?.members?.length > 0){
      hideSlots = false
      break;
    }   
    }
  setHidePremiumSlots(hideSlots)
  }, [cart, cartInfo] )


  useEffect(() => {
    if ((currentStep === 2) && RED_CART_V5_MESSAGES.slot_change) {
      scrollToSlots(deviceType, 'instant')
      RED_CART_V5_MESSAGES.slot_change = false;
    }
  }, [currentStep])

  
  //default date selection
  useEffect(() => {
    // setCollectionDate(getFormattedDate(new Date()))
    isLoggedIn && !bookingData && setCollectionDate(getFormattedDate(getDateObj(1)))  

    return () => {
      if (isLoggedIn) {
        setCollectionDate("");
        setCollectionSlot(null);
        timerIntervalId && clearInterval(timerIntervalId)
      }
    }
  }, [isLoggedIn])

  //Edit booking slot reset for address change
  useEffect(() => {
    if(ebSlotSet && !selectedSlot){
      setCollectionDate(getFormattedDate(getDateObj(1)));
    }
  }, [selectedAddress])

  const modifySlotsExpiryData = () => {
    let slotsExpiryData = JSON.parse(localStorage.getItem("slots-expiry-data") || "[]");
    let tmpSlotsExpiryData = [];
    slotsExpiryData?.forEach((slot) => {
      if (Date.now() < slot?.expiryTime) {
        tmpSlotsExpiryData.push(slot)
      }
    })
    if (tmpSlotsExpiryData?.length)
      localStorage.setItem('slots-expiry-data', JSON.stringify(tmpSlotsExpiryData))
    else
      localStorage.removeItem('slots-expiry-data')
    return tmpSlotsExpiryData;
  }

  useEffect(() => {
    if (!slotLoading && collectionDate && selectedAddress) {
      let tmpDayTimeWiseSlots = {
        "express": [],
        "morning": [],
        "afternoon": [],
        "evening": []
      };

      let tmpSlotsToMap = [];
      if (collectionDate === getFormattedDate(new Date())) {
        let slotsExpiryData = modifySlotsExpiryData();

        availableSlots.forEach((slot) => {
          let slotEndDateTime = new Date();
          let slotEndTimeArr = slot?.end_time.split(':');
          slotEndDateTime.setHours(parseFloat(slotEndTimeArr[0]));
          slotEndDateTime.setMinutes(parseFloat(slotEndTimeArr[1]));
          slotEndDateTime.setSeconds(parseFloat(slotEndTimeArr[2]));

          let currMilliseconds = Date.now();
          let slotEndMilliseconds = slotEndDateTime.getTime();

          if (((slotEndMilliseconds - currMilliseconds) > EXPRESS_SLOT.min_time_diff) || (slotsExpiryData?.some((savedSlot) => savedSlot?.id === slot.id)))
            tmpSlotsToMap.push(slot);
        })
      } else {
        tmpSlotsToMap = availableSlots;
      }

      tmpSlotsToMap.forEach((slot) => {
        let startTime = slot.start_time;
        let startTimeHours = Number(startTime[0] + startTime[1]);
        if (isExpressSlot(slot))
          tmpDayTimeWiseSlots.express.push(slot)
        else if (startTimeHours < 12 && !(hidePremiumSlots && cartInfo?.coupon?.coupon?.collection_charge > 0))
          tmpDayTimeWiseSlots.morning.push(slot);
        else if (startTimeHours >= 10 && startTimeHours < 16)
          tmpDayTimeWiseSlots.afternoon.push(slot);
        else if(startTimeHours >= 16){
          tmpDayTimeWiseSlots.evening.push(slot);
        }

        // --------------In case of edit slot-------------------
        if ((collectionDate === bookingData?.collectionDate) && (slot?.id === bookingData?.collectionSlot?.id) && !rscSlotSet) {
          setCollectionSlot(slot);
          setRscSlotSet(true);
        }

        // --------------In case of Edit Booking----------------
        // !editBookingData?.address
        if (  !ebSlotSet && editBookingData?.collectionSlot && (collectionDate === editBookingData?.collectionDate) && (slot?.id === editBookingData?.collectionSlot?.id)) {
          setCollectionSlot(slot);
          setEbSlotSet(true);
          // setEditBookingData({ ...editBookingData, collectionDate: '', collectionSlot: null })
        }
      })

      if (!initialDateShown && (collectionDate === getFormattedDate(new Date())) && tmpSlotsToMap?.length === 0) {
        setCollectionDate(getFormattedDate(getDateObj(1)))
        setInitialDateShown(true);
      }

      setSlotsToMap(tmpSlotsToMap);
      setDayTimeWiseSlots({ ...tmpDayTimeWiseSlots });
      if (selectedSlot) {
        setCollectionSlot(selectedSlot)
        selectedSlot = null;
      }
    }
  }, [availableSlots, cartInfo])

  useEffect(() => {
    if (cartErrorMessage === RED_CART_V5_MESSAGES.slot || message === RED_CART_V5_MESSAGES.slot) {
      // if (showAlertModal) {
        // availableSlots?.length && !highlightError && setHighlightError(true);
        scrollToSlots(deviceType, 'instant');
      // }
    } else {
      highlightError && setHighlightError(false);
    }
  }, [cartErrorMessage, showAlertModal, message])

  const slotToBeUnavailable = (slot) => {
    let timeRemaining = 0;
    let slotsExpiryData = JSON.parse(localStorage.getItem("slots-expiry-data") || "[]");
    let slotToExpire = slotsExpiryData?.find((savedSlot) => savedSlot?.id === slot?.id)
    if (slotToExpire) {
      timeRemaining = (slotToExpire.expiryTime - Date.now());
    } else {
      let slotEndDate = moment(new Date()).format("YYYY-MM-DD");
      let currMilliseconds = Date.now();
      let slotEndMilliseconds = new Date(slotEndDate+" "+slot?.end_time1hr).getTime();
      if (((slotEndMilliseconds - currMilliseconds) < (EXPRESS_SLOT.min_time_diff + EXPRESS_SLOT.buffer_time))
        && (slotEndMilliseconds - currMilliseconds > EXPRESS_SLOT.min_time_diff)
      ) {
        slotToExpire = { id: slot.id, expiryTime: Date.now() + EXPRESS_SLOT.buffer_time }
        slotsExpiryData.push(slotToExpire);
        localStorage.setItem("slots-expiry-data", JSON.stringify(slotsExpiryData))
        timeRemaining = EXPRESS_SLOT.buffer_time;
      }
    }
    return timeRemaining;
  }

  const slotToBeExpress = (slot) => {
    let slotStartDate = moment(new Date()).format("YYYY-MM-DD");
    let currMilliseconds =Date.now();
    let slotStartMilliseconds = new Date(slotStartDate+" "+slot?.start_time1hr).getTime();
    let timeRemaining = 0;
    if (((slotStartMilliseconds - currMilliseconds) > 5400000) &&
      ((slotStartMilliseconds - currMilliseconds) < (5400000 + EXPRESS_SLOT.buffer_time))
    )
      timeRemaining = slotStartMilliseconds - currMilliseconds - 5400000
    return timeRemaining;
  }

  const isSlotUnavailable = (slot) => {
    let slotsExpiryData = JSON.parse(localStorage.getItem("slots-expiry-data") || "[]");
    let slotToExpire = slotsExpiryData?.find((savedSlot) => savedSlot?.id === slot?.id)
    if (slotToExpire) {
      if (Date.now() > slotToExpire?.expiryTime) {
        modifySlotsExpiryData();
        return true;
      }
    } else {
      let slotEndDate = moment(new Date()).format("YYYY-MM-DD");
      let currMilliseconds = Date.now();
      let slotEndMilliseconds = new Date(slotEndDate+" "+slot?.end_time1hr).getTime();
      if ((slotEndMilliseconds - currMilliseconds) < (EXPRESS_SLOT.min_time_diff))
        return true;
    }
    return false;
  }

  const normalToExpressSlot = (slot) => {
    // Check Whether the slot was a normal slot.
    if (dayTimeWiseSlots?.express?.every((expressSlot) => (expressSlot?.id !== slot?.id))) {
      // Check whether the slot is express slot now.
      if (isExpressSlot(slot))
        return true;
    }
    return false;
  }

  const getFormattedTime = (timeInMilli) => {
    let timeInSecs = Math.ceil(timeInMilli / 1000)
    // console.log('timeInSecs', timeInSecs);
    let mins = Math.floor(timeInSecs / 60)?.toString()?.padStart(2, '0');
    let secs = (timeInSecs % 60)?.toString()?.padStart(2, '0');
    return `${mins}:${secs}`
  }

  const updateTimerValue = (formattedTime) => {
    let ele = document.getElementById('slot-timer');
    if (ele) {
      ele.innerText = formattedTime;
    } else {
      timerValue = formattedTime;
    }
  }

  const checkSlotStatus = (slot) => {
    if (isSlotUnavailable(slot)) {
      updateTimerValue('00:00')
      timerIntervalId && clearInterval(timerIntervalId)
      setOpenSlotModal(true);
      setSlotModalMessage(EXPRESS_SLOT.not_available);
    } else if (normalToExpressSlot(slot)) {
      updateTimerValue('00:00')
      timerIntervalId && clearInterval(timerIntervalId)
      if (!router?.asPath?.includes("bookings/view")) {  //removed alert message in case of reschedule booking
        setOpenSlotModal(true);
        setSlotModalMessage(EXPRESS_SLOT.normal_to_express);
      }
      selectedSlot = slot; //slot preserved to be set as collection slot later
    } else if (slotToBeUnavailable(slot)) {
      !timerMsg && setTimerMsg(EXPRESS_SLOT.express_msg)
      let formattedTime = getFormattedTime(slotToBeUnavailable(slot));
      updateTimerValue(formattedTime)
    } else if (slotToBeExpress(slot)) {
      !timerMsg && setTimerMsg(EXPRESS_SLOT.to_be_express);
      let formattedTime = getFormattedTime(slotToBeExpress(slot));
      updateTimerValue(formattedTime);
    } else {
      timerMsg && setTimerMsg("");
    }
  }

  useEffect(() => {
    timerIntervalId && clearInterval(timerIntervalId);
    setTimerMsg("");

    if (collectionSlot && (collectionDate === getFormattedDate(new Date()))) {
      checkSlotStatus(collectionSlot)
      timerIntervalId = setInterval((slot) => {
        checkSlotStatus(slot);
      }, 1000, collectionSlot)

      //-------------setting variable for express_slot Gtag Event------------------
      if (!window.express_slot_selected && isExpressSlot(collectionSlot))
        window.express_slot_selected = true;
    }
  }, [collectionSlot])

  const onCloseSlotModal = () => {
    setOpenSlotModal(false);
    setTimeout(() => {
      setSlotModalMessage("");
    }, 500);
    dispatch(setSelectedAddress({ ...selectedAddress }));
    if (!selectedSlot && (currentStep === 3)) {
      RED_CART_V5_MESSAGES.slot_change = true;
      window.history.go(-1);
      applyCoupon(null);
    }
  }

  const dateClickHandler = (e, date) => {
    ripple(e, 300, "rgb(245, 245, 245, 0.5)")
    if (getFormattedDate(date) !== collectionDate) {
      setSlotsToMap(null)
      setCollectionDate(getFormattedDate(date))
    }
    // setCollectionSlot(null);
  }

  const slotClickHandler = (e, slot) => {
    ripple(e, 400, "rgba(0,0,0, 0.2)")
    setCollectionSlot(slot)
  }

  const weekDayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',]

  const getSlotRange = (startTime, endTime) => {
    let startTimeHours = startTime[0] + startTime[1];
    let startTimeMins = startTime[3] + startTime[4];

    let endTimeHours = endTime[0] + endTime[1];
    let endTimeMins = endTime[3] + endTime[4];
    let AM_PM = endTime[6] + endTime[7]

    let slotRange = Number(startTimeHours) + ":" + Number(startTimeMins) + " " + AM_PM + " - " + Number(endTimeHours) + ":" + Number(endTimeMins) + " " + AM_PM
    return slotRange;
  }

  const isFreeSlot = (slot) => {
    if (((slot?.phlebo_cost ?? 0) === 0) || (cartInfo?.offerPrice >= 0))
    // || (cartInfo.offerPrice >= slot.minimum_amount_phlebo_cost)
      return true
    return false
  }

  const deemAsVIP = () => {
    if (VIP_Status && (VIP_Bookings < 10))
      return true
    return false;
  }

  const showDivider = (idx) => {
    while (idx) {
      if (dayTimeWiseSlots[dayTimes[idx - 1]]?.length)
        return true;
      idx--;
    }
    return false;
  }


  return (
    <>
      {currentStep === 2 && selectedAddress && (
        <div className={styles.dateAndSlotCont} id="cart-collection-date-slot-cont">
          <h6 className={styles.head}>
          Sample Collection Date & Time
          </h6>

          <div className={styles.collection__date__wrapper} >
            <div id="cart-collection-date-cont" className={styles.collectionDatesCont}>
              {Array.from(Array(7), (x, index) => getDateObj(index))
                .map((date, idx) => (
                  <div
                    key={date.getDate()}
                    className={`${styles.collectionDate} ${getFormattedDate(date) === collectionDate ? styles.collectionDateActive : ""}`}
                    onClick={(e) => dateClickHandler(e, date)}
                  >
                    <p> {weekDayNames[date.getDay()]} </p>
                    <span> {date.getDate().toString().padStart(2, 0)} </span>
                    <p> {monthNames[date.getMonth()]} </p>
                  </div>
                ))}
            </div>
          </div>

          {(slotLoading || (slotsToMap === null)) ? (
            <div>
              {dayTimes.slice(1).map((val, index) => (
                <Fragment key={"slot-shimmer-cont-" + val}>
                  {index !== 0 && <hr className={styles.divider} />}
                  <div className={`${styles.dayTimeSlotsCont} ${styles.slotsCont}`}>
                    {Array.apply(null, Array(Math.pow(2, 3 - index))).map((ele, index) => {
                      return (
                        <ShimmerCard
                          key={"slot-shimmer-" + val + "-" + index}
                          style={{
                            margin: '0',
                            width: deviceType === 'mobile' ? '160px' : '200px',
                            height: deviceType === 'mobile' ? '36px' : '45px',
                            borderRadius: '5px',
                          }}
                          forceShimmer={true}
                        />
                      )
                    })}
                  </div>
                </Fragment>
              ))}
            </div>
          ) : (
            slotsToMap?.length ? (
              <div id={"cart-slots-" + collectionDate} className={styles.slotsCont}>
                {dayTimes.map((val, index) => {
                  return (
                    dayTimeWiseSlots[val]?.length ? (
                      <Fragment key={val}>
                        {index !== 0 && showDivider(index) ? <hr className={styles.divider} /> : null}
                        <div className={styles.dayTimeSlotsCont}>
                          {dayTimeWiseSlots[val].map((slot, index) => {
                            return (
                              <div
                                key={collectionDate + "-" + slot.id + "-" + index}
                                className={`${styles.slot} ${slot.id === (collectionSlot && collectionSlot.id) ? styles.slotActive : ""}`}
                                onClick={(e) => slotClickHandler(e, slot)}
                              >
                                <div style={{ position: 'relative' }}>
                                  <Radio
                                    checked={collectionSlot?.id === slot?.id && !highlightError}
                                    onChange={() => { }}
                                    value={slot.id}
                                    name="radio-buttons"
                                    sx={{
                                      '& .MuiSvgIcon-root': {
                                        fontSize: 20,
                                      },
                                      '&.Mui-checked': {
                                        color: "#0E3F6C",
                                      },
                                      padding: 0,
                                      color: highlightError ? 'transparent' : "rgba(0, 0, 0, 0.6)",
                                      zIndex: 1,
                                    }}
                                  />
                                  {highlightError &&
                                    <CustomLoader
                                      style={{
                                        height: '20px',
                                        width: '20px',
                                        borderRadius: '50%',
                                        top: '0',
                                        left: '0',
                                        position: 'absolute',
                                        zIndex: 0,
                                      }}
                                      thickness={'6px'}
                                      delay={500}
                                      duration={1000}
                                      primaryColor='#e5184e'
                                      updateVariables={index === 0}
                                      innerBorderRadius={'50%'}
                                      iterations={1}
                                    />
                                  }
                                </div>
                                <div className={styles.slotTimeAndCharges}>
                                  <p>
                                    {/* {(!isFreeSlot(slot) && deemAsVIP()) ? (
                                      <VIPSlotIcon />
                                    ) : null} */}
                                    <span>{slot.start_time1hr + " - " + slot.end_time1hr}</span>
                                  </p>
                                  {val === 'express' ? (
                                    <div className={styles.expressSlot}>
                                      <Image
                                        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/e25f1369-d039-4562-92e1-8bbb6453c199.png"
                                        height={20}
                                        width={20}
                                        quality={100}
                                      />
                                      <p style={{ color: '#0E3F6C' }}>Express fee&nbsp;:&nbsp;&#x20B9;{EXPRESS_SLOT.charges}</p>
                                    </div>
                                  ) : (
                                    isFreeSlot(slot) || (deemAsVIP() || bookingData?.editAsVIP) ? (
                                      <p style={{ color: '#2F3032' }}>
                                        Free
                                      </p>
                                    ) : (
                                      <p style={{ color: '#0E3F6C' }}>Slot fee&nbsp;:&nbsp;&#x20B9;{slot.phlebo_cost}</p>
                                    ))}
                                </div>
                              </div>
                            )
                          })}

                          {(timerMsg && (val === 'express')) &&
                            <div className={styles.timerMessage}>
                              <WatchLaterRoundedIcon />
                              <p>
                                {timerMsg}
                                <span id="slot-timer">{timerValue}</span>
                              </p>
                            </div>
                          }
                        </div>
                      </Fragment>
                    ) : null
                  )
                })}
              </div>
            ) : (
              <div className={styles.noSlotAval}>
                <WarningAmberRoundedIcon />
                <p>No slots are available for this date, try selecting another date!</p>
              </div>
            ))
          }
        </div>
      )}

      <AlertModalV5
        open={openSlotModal}
        onClose={onCloseSlotModal}
        message={slotModalMessage}
        btnText={"OK"}
        onBtnClick={() => onCloseSlotModal()}
      />
    </>
  )
}

Slot.defaultProps = {
  currentStep: 2,
  cartErrorMessage: '',
  showAlertModal: false,
  bookingData: null
}

export {
  Slot as default,
  scrollToSlots,
};