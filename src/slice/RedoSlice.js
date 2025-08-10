import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { PrefixApi } from "./PrefixApi";

const initialState = {
  pending: false,
  loading: false,
  error: false,
  getRedoOtp: {},
  getRedoVerifyOtp: {},
  getRedopackages: [],
  postRedoFormData: {},
  leadRedoWa: {},
};

export const getRedoOtp = createAsyncThunk(
  "getRedoOtp",
  async (data, thunkAPI) => {

    const body = {
      phone_number: data.phone_number,
    };
    const header = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    };
    const response = await fetch(
      `${PrefixApi}notification/send-whatsapp-otp/`,
      header
    );
    return await response.json();
  }
);

export const getRedoVerifyOtp = createAsyncThunk(
  "getRedoVerifyOtp",
  async (data, thunkAPI) => {

    const body = {
      phone_number: data.phone_number,
      otp: data.otp,
    };
    const header = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    };
    const response = await fetch(
      `${PrefixApi}notification/verify-whatsapp-otp/`,
      header
    );
    return await response.json();
  }
);

export const getRedopackages = createAsyncThunk("getRedopackages", async () => {
  const response = await fetch(`${PrefixApi}package/redo-package-list/`);
  return await response.json();
});

export const postRedoFormData = createAsyncThunk(
  "postRedoFormData",
  async (data, thunkAPI) => {

    const body = {
      name: data.name,
      phone_number: data.phone_number,
      city: data.city,
      email: data.email,
      age: data.age,
      package: data.package,
    };
    const header = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    };
    const response = await fetch(
      `${PrefixApi}notification/create-lead-user/`,
      header
    );
    return await response.json();
  }
);

export const leadRedoWa = createAsyncThunk(
  "leadRedoWa",
  async (data, thunkAPI) => {

    const body = {
      phone_number: data.phone_number,
    };
    const header = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    };
    const response = await fetch(
      `${PrefixApi}lead/generate-lead-by-user/`,
      header
    );
    return await response.json();
  }
);

const redoSlice = createSlice({
  name: "getRedoOtp",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(getRedoOtp.fulfilled, (state, action) => {
        state.getRedoOtp = action.payload;
      })
      .addCase(getRedoVerifyOtp.fulfilled, (state, action) => {
        state.getRedoVerifyOtp = action.payload;
      })
      .addCase(getRedopackages.fulfilled, (state, action) => {
        state.pending = false;
        state.getRedopackages = action.payload;
      })
      .addCase(postRedoFormData.fulfilled, (state, action) => {
        state.postRedoFormData = action.payload;
      })
      .addCase(leadRedoWa.fulfilled, (state, action) => {
        state.leadRedoWa = action.payload;
      });
  },
});

export const selectRedoOtpState = (state) => state?.redoSlice?.getRedoOtp;
export const selectRedoVerifyOtpState = (state) =>
  state?.redoSlice?.getRedoVerifyOtp;
export const selectPostRedoFormState = (state) =>
  state?.redoSlice?.postRedoFormData;
export const selectPostRedoWaState = (state) => state?.redoSlice?.leadRedoWa;
export default redoSlice.reducer;
