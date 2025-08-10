import React, { useState, useEffect } from "react";
import { Paper } from "@mui/material";
import * as styles from "./Slot.module.css";
import moment from "moment";
import { useSelector, useDispatch } from "react-redux";
import { getAppointmentSlot } from "../../src/slice/CartPageSlice";
import { updateBooking,resetUpdateBooking } from "../../src/slice/BookingSlice";
import AlertModal from "../alertModal/alertModal";

function Slot(props) {
  const dispatch = useDispatch();
  const { appointmentSlots } = useSelector((state) => state.CartPageSlice);

  const updateBookingStatus = useSelector((state)=>state.BookingSlice.updateBookingStatus)
  const updateBookingError = useSelector((state)=>state.BookingSlice.updateBookingError)
  const [alertMessage, setAlertMessage] = useState("")

  const [timeSlots, setTimeSlots] = useState();
  const [timeSlot, setTimeSlot] = useState();
  const [timeNow, setTimeNow] = useState(new Date().getHours());
  const [calenderDates, setCalenderDates] = useState([]);
  const [dateIndex, setDateIndex] = useState(0);
  const [selDate, setSelDate] = useState({
    formattedDate: moment(new Date()).format("DD MMMM").toUpperCase(),
    date: moment(new Date()).format("YYYY-MM-DD"),
  });

  const setCalender = () => {
    let tempCaldrDates = [];
    for (let index = 0; index < 4; index++) {
      let tempObj = {
        formattedDate: moment()
          .add(index, "day")
          .format("DD MMMM")
          .toUpperCase(),
        date: moment().add(index, "day").format("YYYY-MM-DD"),
      };
      tempCaldrDates.push(tempObj);
    }
    setCalenderDates(tempCaldrDates);
  };

  const clearAlertMessage = () =>{
    dispatch(reset)
  }

  useEffect(() => {
    setCalender(), []
    dispatch(resetUpdateBooking())
  },[]);

  useEffect(()=>{
    if(!alertMessage){
      dispatch(resetUpdateBooking())
    }
  },[alertMessage])

  useEffect(() => {
    const user = JSON.parse(localStorage?.getItem("user"));
    if (selDate) {

      const data = {
        body: {
          date: selDate?.date,
          zoneId: props?.userDetails?.customer_zone ?? 1,
        },
        token: user?.token,
      };
      dispatch(getAppointmentSlot(data));
    }
  }, [selDate, dispatch]);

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
      setTimeSlots(
        slots && slots[0].zone_data && slots[0].zone_data.time_slots
      );
    }
  }, [appointmentSlots, selDate, timeNow]);
  const handleReshduleBooking = async () => {
    const user = JSON.parse(localStorage?.getItem("user"));
    const data = {
      body: {
        collection_date: selDate?.date,
        collection_slot: timeSlot?.id,
      },
      id: props?.userDetails?.pk || props?.userDetails?.id,
      token: user?.token,
    };
    // props?.closeBoth()
    let res = await dispatch(updateBooking(data));
  };

  useEffect(()=>{
    console.log("updateBooking",updateBookingError,updateBookingStatus)
    if(updateBookingError){
      setAlertMessage(updateBookingError?.data?.errors?.toString())
    } else if(updateBookingStatus?.errors){
      setAlertMessage(updateBookingStatus?.errors?.toString())
    }
    else if(updateBookingStatus){
      props?.getData("completed");
      props?.setOpen(false);
    }
  },[updateBookingError, updateBookingStatus])

  useEffect(() => {
    if (dateIndex == 0) {
      setSelDate(calenderDates[0]);
    }
  }, [selDate, timeSlot, calenderDates, dateIndex, props?.refresh]);

  return (
    <>
      <div className={`${styles.slot}`}>
        <Paper className="p-2">
          <div>
            <p className="font_2ren text_dark font_bold">
              Reschedule your appointment
            </p>
            <span className="normal_text text_dark">
              You can also select from the available slots
            </span>
          </div>
          <div className="my-1">
            <p className="font_2ren font_bold text_dark">
              Select Appointment Date
            </p>
            <div className="d_flex  d_AIC flex_wrap">
              {calenderDates?.map((obj, index) => {
                return (
                  <span
                    className={
                      obj == selDate ? styles.slotDates : styles.slotDates2
                    }
                    onClick={() => {
                      setSelDate(obj);
                      setDateIndex(index);
                    }}
                    key={index}
                  >
                    {" "}
                    {obj?.formattedDate}{" "}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="font_2ren text_dark font_bold">
            <p>Select Appointment Time</p>
            {timeSlots && timeSlots?.length > 0 ? (
              timeSlots?.map((slot, index) => {
                return slot?.available_slots > 0 ? (
                  <div
                    className="d_flex  d_AIC d_JSB border_botom py-1"
                    key={index}
                    onClick={() => {
                      setTimeSlot(slot);
                    }}
                  >
                    <p className="normal_text">
                      {slot?.start_time1hr} - {slot?.end_time1hr}
                    </p>{" "}
                    <input
                      name="slot"
                      type="radio"
                      style={{
                        width: "2rem",
                        height: "2rem",
                      }}
                      checked={slot?.id === timeSlot?.id}
                    />
                  </div>
                ) : (
                  ""
                );
              })
            ) : (
              <h2>No Slot Available</h2>
            )}
          </div>
          <div className="my-1 d_flex d_JFE">
            <button
              disabled={timeSlot ? false : true}
              className="btn btn_primary   btn-primary text_white"
              onClick={handleReshduleBooking}
            >
              Confirm Reschedule
            </button>
          </div>
        </Paper>
      </div>
      <AlertModal alertMessage={alertMessage} setAlertMessage={setAlertMessage} />
    </>
  );
}

export default Slot;
