import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import Prefix from "../../config/ApiPrefix";
import Axios from "../../config/Axios";

const initialState = {
  navCities: null,
  citySelect: "Delhi",
  loading: false,
  error: null,
  citySliderState: false,
  initialized: false,
};

export const getCityList = createAsyncThunk(
  "citySlice/getCityList",
  async (thunkAPI) => {
    let res = undefined;
    res = await Axios.get(
      `${Prefix.api}/core/displaycities/?is_display_web=true`
    );
    return res.data;
  }
);

export const citySlice = createSlice({
  name: "citySlice",
  initialState,
  reducers: {
    setCity: (state, action) => {
      state.citySelect = action.payload || "Delhi";
      if (typeof document !== "undefined") {
        document.cookie = `city=${action.payload || "Delhi"}`;
      }
    },
    setCitySliderState: (state, action) => {
      state.citySliderState = action.payload;
    },
    setInitialized: (state, action) => {
      state.initialized = true;
    },
  },
  extraReducers: (builder) => {
    builder
      // CASES FOR CITYLIST
      .addCase(getCityList.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.navCities = null;
      })
      .addCase(getCityList.fulfilled, (state, action) => {
        state.loading = false;
        state.navCities = action.payload;
        state.error = null;
      })
      .addCase(getCityList.rejected, (state, action) => {
        state.loading = false;
        state.navCities = null;
        state.error = action.payload;
      });
    // END CASES FOR CITYLIST
  },
});

export const { setCity, setInitialized } = citySlice.actions;
export const { setCitySliderState } = citySlice.actions;
export const getCity = (state) => state?.city?.citySelect;
export const getInitialized = (state) => state?.city?.initialized;
export default citySlice.reducer;
