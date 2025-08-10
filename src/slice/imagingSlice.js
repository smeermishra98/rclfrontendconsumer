import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import Prefix from "../../config/ApiPrefix";
import Axios from "../../config/Axios";

const initialState = {
  ImgPackagesAddress: [],
  ImgPackagesAll: {},

  loading: false,
  error: null,
}

export const getAddressImagingPackageList = createAsyncThunk(
  "imaging/getAddressImagingPackageList",
  async ({ packageName, city = "", center = "" }, thunkAPI) => {
    let { data } = await Axios.get(
      `${Prefix.api}/package/v2/data_web/imaging/${packageName}/?city=${city}&center=${center}`
    )
    return data;
  }
)

export const getAllImagingPackageList = createAsyncThunk(
  "imaging/getAllImagingPackageList",
  async ({ searchValue,packageName='', city = "", page = "", type = "" }, thunkAPI) => {
    let { data } = await Axios.get(
      `${Prefix.api}/package/${packageName?'v2/':''}data_web/imaging/${packageName?packageName+'/':''}?${searchValue ? "search=" + searchValue  : ""}${type ? "&type=" + type  : ""}${"&city=" + city}${page ? "&page=" + page : ""}`
    )
    return data;
  }
)

export const imagingSlice = createSlice({
  name: "imaging",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // CASES FOR IMAGING PACKAGE ADDRESSES
      .addCase(getAddressImagingPackageList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAddressImagingPackageList.fulfilled, (state, action) => {
        state.loading = false;
        state.ImgPackagesAddress = action.payload;
        state.error = null;
      })
      .addCase(getAddressImagingPackageList.rejected, (state, action) => {
        state.loading = false;
        state.ImgPackagesAddress = [];
        state.error = action.payload;
      })
      // END CASES FOR IMAGING PACKAGE ADDRESSES

      // CASES FOR IMAGING PACKAGES
      .addCase(getAllImagingPackageList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllImagingPackageList.fulfilled, (state, action) => {
        state.loading = false;
        state.ImgPackagesAll = action.payload;
        state.error = null;
      })
      .addCase(getAllImagingPackageList.rejected, (state, action) => {
        state.loading = false;
        state.ImgPackagesAll = {};
        state.error = action.payload;
      })
      // END CASES FOR IMAGING PACKAGES
  }
})

export default imagingSlice.reducer;