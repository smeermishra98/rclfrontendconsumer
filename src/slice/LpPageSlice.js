import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { PrefixApi } from "./PrefixApi";

const initialState = {
  packageDetails: {},
  searchedPackage: [],
  packageParams: [],
  searchKeyword: "",
  pending: false,
  loading: false,
  error: false,
  Lpcities: [],
};

export const getLpCityData = createAsyncThunk(
  "citiesLpFetch",
  async (thunkAPI) => {
    const response = await fetch(`${PrefixApi}core/alldisplaycities/`);
    return await response.json();
  }
);

export const postLpCityForm = createAsyncThunk(
  "citiesLpFetch",
  async (data, thunkAPI) => {
    const head = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    };
    const response = await fetch(
      `${PrefixApi}lead/generate-lead-by-user/`,
      head,
      data
    );
    return await response.json();
  }
);

export const getPackParameters = createAsyncThunk(
  "getPackParameters",
  async (id, thunkAPI) => {
    const response = await fetch(`${PrefixApi}package/pack-parameter/${id}/`);
    return await response.json();
  }
);

export const fetchSearchPackageDetail = createAsyncThunk(
  "fetchSearchPackageDetail",
  async (data, thunkAPI) => {
    const response = await fetch(
      `${PrefixApi}package/data_web/?&search=${data}`
    );
    return await response.json();
  }
);

export const fetchLpPackageDetail = createAsyncThunk(
  "getPackageDetails",
  async (data, thunkAPI) => {
    const response = await fetch(
      `${PrefixApi}package/data_web/${data.packageName}`
    );
    return await response.json();
  }
);

const LpDataSlice = createSlice({
  name: "getPackageDetails",
  initialState,
  reducers: {
    rehydrate(state, action) {
      //   state.cities = action.payload.cities;
    },
    searchPackage(state, action) {
      // state.searchKeyword = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLpPackageDetail.pending, (state) => {
        state.pending = true;
      })
      .addCase(getLpCityData.fulfilled, (state, action) => {
        state.Lpcities = action.payload;
      })
      .addCase(getPackParameters.fulfilled, (state, action) => {
        state.packageParams = action.payload;
      })
      .addCase(fetchSearchPackageDetail.fulfilled, (state, action) => {
        state.searchedPackage = action.payload.results;
      })
      .addCase(fetchLpPackageDetail.fulfilled, (state, action) => {
        state.packageDetails = action.payload.results;
      })
      .addCase(fetchLpPackageDetail.rejected, (state) => {
        state.pending = false;
        state.error = true;
      });
  },
});

export const selectSearchResults = (state) =>
  state?.LpPageSlice?.searchedPackage;
export const { rehydrate, searchPackage } = LpDataSlice.actions;
export default LpDataSlice.reducer;
