import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  localCart: [],
  BookingDetails: {},
  selectedTime: {},
  isDisableLocality: false,
};


const LocalCartSlice = createSlice({
  name: "localCartSlice",
  initialState,
  reducers: {
    setCart(state, action) {
      if (Array.isArray(action.payload)) {
        let newCart = action.payload
        // if (!newCart?.members) {
        //   newCart.members = [];
        // }
        state.localCart = newCart;
      } else {
        state.localCart = []
      };
    },
    setBookingDetails(state, action) {
      state.BookingDetails = action.payload
    },
    setSelectedTime(state, action) {
      state.selectedTime = action.payload
    },
    setIsDisableLocality(state, action) {
      state.isDisableLocality = action.payload
    }
  },
});

export const getLocalCart = (state) => state?.LocalCartSlice?.localCart;

export const getBookingProcess = (state) => state?.LocalCartSlice?.BookingDetails;

export const getSelectedTime = (state) => state?.LocalCartSlice?.selectedTime;


export const { setCart, setBookingDetails, setSelectedTime, setIsDisableLocality } = LocalCartSlice.actions;
export default LocalCartSlice.reducer;