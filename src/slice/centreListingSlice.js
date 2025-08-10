import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { PrefixApi } from "./PrefixApi";

const initialState = {
  pending: false,
  loading: false,
  error: false,
  centreList: {},
  imagineCenterAddress: {}
};

export const getCentreList = createAsyncThunk("getCentreList", async (data, thunkAPI) => {
  const response = await fetch(`${PrefixApi}center/data/?imaging=ture&name_or_code=${data}`);
  return await response.json();
});

export const getImagineCenterAddress = createAsyncThunk("getImagineCenterAddress", async (data) => {
  const response = await fetch(`${PrefixApi}center/center-address-web/?page=${data?.page ?? 1}${data?.query?.display_name ? `&display_name=${data?.query?.display_name}` : "" }${data?.query?.name ? `&name=${data?.query?.name}` : "" }`)
  return await response.json();
});

const centreListingSlice = createSlice({
  name: "getCentreList",  
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(getCentreList.fulfilled, (state, action) => {
        state.pending = false;
        state.centreList = action.payload;
      })
      .addCase(getImagineCenterAddress.fulfilled, (state, action) => {
        state.pending = false;
        state.imagineCenterAddress = action.payload;

      });
  },
});

export default centreListingSlice.reducer;
