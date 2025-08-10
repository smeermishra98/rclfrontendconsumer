import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { PrefixApi } from "./PrefixApi";

const initialState = {
  pending: false,
  loading: false,
  error: false,
  doctorsList: {},
  userAddress: {},
};

export const getAuthTokenForMapMyIndia = createAsyncThunk(
  "getDoctorsSlice",
  async (data, thunkAPI) => {
    const response = await fetch(
      `${PrefixApi}panel/open-mapmyindia-auth-token/?token=b4485893643d8fdd10577e77cff3c860`
    );
    return await response.json();
  }
);

export const getUserPreFilledAddress = createAsyncThunk(
  "getUserPreFilledAddress",
  async (data, thunkAPI) => {
    const response = await fetch(
      `${PrefixApi}auth/get-address-details/?${data?.hashid ? `hashid=${data?.hashid}` : ""
      }`
    );
    return await response.json();
  }
);

export const getAutoSuggestion = createAsyncThunk(
  "getAutoSuggestion",
  async (data, thunkAPI) => {
    let url = `https://atlas.mapmyindia.com/api/places/search/json?query=${data?.value}&access_token=${data?.token}&tokenizeAddress=true`;
    const response = await fetch(url);
    return await response.json();
  }
);

export const checkValidateAddress = createAsyncThunk(
  "getAutoSuggestion",
  async (data, thunkAPI) => {
    const response = await fetch(
      `${PrefixApi}booking/checking-geofence-area-mapmyindia_2/?eloc=${data?.eloc}`
    );
    return await response.json();
  }
);

export const getElocFromLatLng = createAsyncThunk(
  "getElocFromLatLng",
  async (data, thunkAPI) => {
    const response = await fetch(
      `${PrefixApi}booking/checking-geofence-area-lat-long/?latitude=${data?.lat}&longitude=${data?.lng}`
    );
    return await response.json();
  }
);

export const reverseGeoLocationApi = createAsyncThunk(
  "getAutoSuggestion",
  async (data, thunkAPI) => {
    const response = await fetch(
      `https://apis.mapmyindia.com/advancedmaps/v1/${data?.token}/rev_geocode?&lng=${data?.lng}&lat=${data?.lat}`
    );
    return await response.json();
  }
);

export const postFinalAddress = createAsyncThunk(
  "subscribeNewsletter",
  async (data, thunkAPI) => {
    const header = {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data?.body),
    };
    const response = await fetch(
      `${PrefixApi}communication/verify-location/?${data?.hashid ? `hashid=${data?.hashid}`: ""
      }`,
      header
    );
    return await response.json();
  }
);

// /communication/verify-location/

// /auth/get-address-details/

const openAddressSlice = createSlice({
  name: "gerOurDoctorsList",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(getAuthTokenForMapMyIndia.fulfilled, (state, action) => {
        state.pending = false;
        state.doctorsList = action.payload;
      })
      .addCase(getUserPreFilledAddress.fulfilled, (state, action) => {
        state.userAddress = action.payload;
      });
  },
});

export default openAddressSlice.reducer;
