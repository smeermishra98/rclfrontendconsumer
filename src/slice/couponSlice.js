import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { PrefixApi } from "./PrefixApi";


const initialState = {
  pending: false,
  loading: false,
  error: false,
  getCoupon: [],

};


export const getCoupon = createAsyncThunk("getCoupon", async (data,thunkAPI) => {
    const response = await fetch(
      `${PrefixApi}coupon/customer-data/`
    );
    return await response.json();
  });


const couponSlice = createSlice({
  name: "citiesFetch",
  initialState,
  reducers: {
    rehydrate(state, action) {
      state.cities = action.payload.cities;
      state.cityOnTopNav = action.payload;
    },
    setCity(state, action) {
      state.cityOnTopNav = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
    .addCase(getCoupon.fulfilled, (state,action) => {
        state.pending = false;
        state.getCoupon = action.payload;
      });
  },
});

export const { rehydrate, setCity } = homepageSlice.actions;
export default couponSlice.reducer;
