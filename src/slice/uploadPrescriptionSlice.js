import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { FetchHeader } from "../../common/utils";
import { PrefixApi } from "./PrefixApi";

const initialState = {
  mapToken: {},
  uploadRes: {},
  mapTokenCustomer: {},
};
export const getMapToken = createAsyncThunk(
  "getMapToken",
  async (id, thunkAPI) => {
    const response = await axios.get(
      `${PrefixApi}panel/mapmyindia-auth-token/`,
      FetchHeader()
    );
    return await response.data;
  }
);

export const getMapTokenCustomer = createAsyncThunk(
  "getMapTokenCustomer",
  async (id, thunkAPI) => {
    const response = await axios.get(
      `${PrefixApi}panel/mapmyindia-auth-token-customer/`
    );
    return await response.data;
  }
);

export const addUploadPrescription = createAsyncThunk(
  "addUploadPrescription",
  async (body, thunkAPI) => {
    const response = await axios.post(
      `${PrefixApi}booking/prescription_upload/?org_type=${body.type}`,
      body.data,
      FetchHeader()
    );
    return await response.data;
  }
);

const uploadPrescriptionSlice = createSlice({
  name: "uploadPrescription",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(getMapToken.fulfilled, (state, action) => {
        console.log(action.payload);
        state.mapToken = action.payload;
      })
      .addCase(addUploadPrescription.fulfilled, (state, action) => {
        state.uploadRes = action.payload;
      })
      .addCase(getMapTokenCustomer.fulfilled, (state, action) => {
        state.mapTokenCustomer = action.payload;
      });
  },
});
export default uploadPrescriptionSlice.reducer;
