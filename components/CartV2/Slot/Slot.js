import React, { useEffect } from "react";
import { useCart } from "../../../src/providers/cart";
import { ripple, isMobile } from "../../../shared/utils";
import ShimmerCard from "../../shimmerCard/shimmerCard";
import { getVIP_Status, getVIP_Bookings } from "../../../src/slice/userSlice";
import styles from "./Slot.module.css";
import { useSelector } from "react-redux";
import VIPSlotIcon from "../../../assets/svg/VIP-slot.svg"
import { selectSelectedAddress } from "../../../src/slice/userSlice";
import { selectUserDetails } from "../../../src/slice/LoginPageSlice";

const Slot = () => {

  const { collectionDate, setCollectionDate, collectionSlot, setCollectionSlot, availableSlots, cartInfo, slotLoading } = useCart()
  const VIP_Status = useSelector(getVIP_Status);
  const VIP_Bookings = useSelector(getVIP_Bookings);
  const selectedAddress = useSelector(selectSelectedAddress);
  const userDetails = useSelector(selectUserDetails)

  // const [freeVIPSlotsIds, setFreeVIPSlotIds] = useState([]);

  const getFormattedDate = (dateObj) => {
    return (
      dateObj.getFullYear()
      + "-" + (dateObj.getMonth() + 1).toString().padStart(2, 0)
      + "-" + dateObj.getDate().toString().padStart(2, 0)
    )
  }

  useEffect(() => {
    userDetails?.user?.token && setCollectionDate(getFormattedDate(getDateObj(1)))
  }, [userDetails])

  const getDateObj = (dateOffset) => {
    let tmpDate = new Date();
    tmpDate.setDate(tmpDate.getDate() + dateOffset);
    return tmpDate;
  }

  const dateClickHandler = (e, date) => {
    ripple(e, 300, "rgba(219, 245, 249, 0.5)")
    getFormattedDate(date) !== collectionDate && setCollectionDate(getFormattedDate(date))
    // setCollectionSlot(null);
  }

  const slotClickHandler = (e, slot) => {
    ripple(e, 400, "rgba(219, 245, 249, 0.5)")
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

    let slotRange = ""
    slotRange += Number(startTimeHours)
    if (Number(startTimeMins)) {
      slotRange += "."
      slotRange += Number(startTimeMins)
    }
    slotRange += '-'
    slotRange += Number(endTimeHours)
    if (Number(endTimeMins)) {
      slotRange += "."
      slotRange += Number(startTimeMins)
    }
    slotRange += ` ${AM_PM}`
    return slotRange;
  }

  // const addSlotToFreeVIPSlots = (id) => {
  //   if (!freeVIPSlotsIds.includes(id)) {
  //     setFreeVIPSlotIds([...freeVIPSlotsIds, id]);
  //   }
  //   return null;
  // }

  const isFreeSlot = (slot) => {
    if (((slot.phlebo_cost ?? 0) === 0) || (cartInfo.offerPrice >= slot.minimum_amount_phlebo_cost))
      return true
    return false
  }

  const deemAsVIP = () => {
    if (VIP_Status && (VIP_Bookings < 10))
      return true
    return false;
  }

  return (
    <div className={styles.cart__slot__container}>
      <h4>Select Slots</h4>
      <p>Check for available slots</p>

      {/* <div className={styles.cart__slot__date__wrapper}> */}
      <div id="cart-collection-date-cont" className={styles.cart__slot__date__cont}>
        {Array.from(Array(4), (x, index) => getDateObj(index))
          .map((date, idx) => (
            <div
              key={date.getDate()}
              className={`${styles.slots__date__slots__card} ${getFormattedDate(date) === collectionDate ? styles.slots__date__slots__card__active : ""}`}
              onClick={(e) => dateClickHandler(e, date)}
            >
              <p> {weekDayNames[date.getDay()]} </p>
              <h4> {date.getDate().toString().padStart(2, 0)} </h4>
              <p> {monthNames[date.getMonth()]} </p>
            </div>
          ))}
      </div>
      {/* </div> */}
      {slotLoading ? (
        <div className={styles.timeslot__slot__shimmerCont}>
          {Array.apply(null, Array(12)).map((ele, index) => {
            return (
              <ShimmerCard
                key={index}
                cardWidth={isMobile() ? 'calc((90vw - 60px)/3)' : '145px'}
                cardHeight={isMobile() ? "48px" : "62px"}
                cardBorderRadius={"5px"}
                forceShimmer={true}
              />
            )
          })}
        </div>
      ) : (
        availableSlots.length ? (
          <div className={styles.cart__slot__time__wrapper} id={"cart-slots-" + collectionDate}>
            {availableSlots.map((slot, index) => {
              return (
                <div
                  key={collectionDate + "-" + slot.id + "-" + index}
                  className={`${styles.timeslot__slot__mono__chip} ${slot.id === (collectionSlot && collectionSlot.id) ? styles.timeslot__slot__mono__chip__active : ""}`}
                  onClick={(e) => slotClickHandler(e, slot)}
                >
                  <p>
                    {(!isFreeSlot(slot) && deemAsVIP()) ? (
                      <VIPSlotIcon />
                    ) : null}
                    <span>{getSlotRange(slot.start_time1hr, slot.end_time1hr)}</span>
                  </p>
                  {isFreeSlot(slot) ? (
                    <p style={{ color: slot.id === (collectionSlot && collectionSlot.id) ? '#659AC9' : '#9D9FA1' }}>
                      Free Slot
                    </p>
                  ) : (
                    <>
                      {deemAsVIP() ? (
                        <>
                          {/* {addSlotToFreeVIPSlots(slot.id)} */}
                          <p style={{ color: "#FFD02F", fontWeight: "700" }}>
                            <span style={{ color: "#FFB452", textDecoration: 'line-through' }}>
                              ₹{slot.phlebo_cost}
                            </span>
                            &nbsp;•Free for VIP
                          </p>
                        </>
                      ) : (
                        <p
                          style={{
                            fontWeight: "600",
                            color: slot.id === (collectionSlot && collectionSlot.id) ? '#659AC9' : '#9D9FA1'
                          }}
                        >
                          High Demand&nbsp;•&nbsp;
                          <span>₹{slot.phlebo_cost}</span>
                        </p>
                      )}
                    </>
                  )}
                </div>
              )
            })}
          </div>
        ) : (
          <span className={styles.timeslot__slot__not__available}>
            {selectedAddress?.city?.customer_zone ? "No Available Slots" : "Add Address"}
          </span>
        ))
      }
    </div >
  );
}

export default Slot;