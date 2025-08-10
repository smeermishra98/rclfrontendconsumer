import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { PrefixApi } from "./PrefixApi";

const initialState = {
  pending: false,
  loading: false,
  error: false,
  centerDetail:[],
  subCenters: [],
  cheapestPackages: [],
  nearbyCenters: []
};

export const getCenterDetail = createAsyncThunk(
  "getCenterDetail",
  async (data,thunkAPI) => {
    const response = await fetch(`${PrefixApi}center/center-address/?slug=${data?.slug}`);
    return await response?.json();
  }
);

export const getSubCenters = createAsyncThunk(
  "getSubCenters",
  async (data,thunkAPI) => {
    const response = await fetch(`${PrefixApi}center/center-address/?center=${data.id}`);
    return await response?.json();
  }
);

export const getCheapestPackages = createAsyncThunk(
  "getCheapestPackages",
  async (data,thunkAPI) => {
    const response = await fetch(`${PrefixApi}package/cheapest_package/${data.id}`);
    return await response?.json();
  }
);

export const getNearbyCenters = createAsyncThunk(
  "getNearbyCenters",
  async (data,thunkAPI) => {
    const response = await fetch(`${PrefixApi}center/center-address/?cityname=${data.city}`);
    return await response?.json();
  }
);

const dlDetailSlice = createSlice({
  name: "getPackageDetails",
  initialState,
  reducers: {
    setPackageName(state, action){
    
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCenterDetail.pending, (state) => {
        state.pending = true;
      })
      .addCase(getCenterDetail.fulfilled, (state, action) => {
        state.pending = false;
        state.centerDetail = action.payload;
      })
      .addCase(getCenterDetail.rejected, (state) => {
        state.pending = false;
        state.error = true;
      })
      .addCase(getSubCenters.fulfilled, (state, action) => {
        state.pending = false;
        state.subCenters = action.payload;
      })
      .addCase(getCheapestPackages.fulfilled, (state, action) => {
        state.pending = false;
        state.cheapestPackages = action.payload;
      })
      .addCase(getNearbyCenters.fulfilled, (state, action) => {
        state.pending = false;
        state.nearbyCenters = action.payload;
      })
  },
});

export const { setPackageName } = dlDetailSlice.actions;
export const selectCenterdetail = (state) => state?.dlDetailSlice?.centerDetail && state?.dlDetailSlice?.centerDetail[0]
export const selectsubCenters = (state) => state?.dlDetailSlice?.subCenters && state?.dlDetailSlice?.subCenters
export const selectcheapestPackages = (state) => state?.dlDetailSlice && state?.dlDetailSlice?.cheapestPackages
export const selectnearbyCenters = (state) => state?.dlDetailSlice?.nearbyCenters && state?.dlDetailSlice?.nearbyCenters
export default dlDetailSlice.reducer;
