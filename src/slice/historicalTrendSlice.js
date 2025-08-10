import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { PrefixApi } from "./PrefixApi";

// let PrefixApi = "http://localhost:5000/"

const initialState = {
  patientsList: [],
  testsList: [],
  testData: {},
  testDataAbnormal: {},

  loadingPatientsList: false,
  loadingTestsList: false,
  loadingTestData: false,
  error: null,
};

export const getPatientsList = createAsyncThunk(
  "historicalTrendSlice/getPatientsList",
  async (data) => {
    const head = {
      method: "GET",
      headers: {
        Authorization: `Token ${data.token}`,
      },
    };
    const response = await fetch(`${PrefixApi}lead/get-unique-customer/`, head);
    return await response.json();
  }
);

export const getTestsList = createAsyncThunk(
  "historicalTrendSlice/getTestsList",
  async (data) => {
    const head = {
      method: "GET",
      headers: {
        Authorization: `Token ${data.token}`,
      },
    };

    let fetchUrl = "";

    if(data?.apiCall === "mongo") {
      fetchUrl = `${PrefixApi}healthdata/unique-customer-tests-mongo/?${data?.patientId && `uc_id=${data?.patientId}`}${
        data?.bookingId ? `&booking_id=${data.bookingId}` : ""
      }${data?.allParams ? `&all_params=True` : ""}${data?.abnormal ? `&abnormal=True` : ""}`
    } else {
      fetchUrl = `${PrefixApi}healthdata/unique-customer-tests/?uc_id=${data?.patientId}${
        data?.bookingId ? `&booking_id=${data.bookingId}` : ""
      }${data?.allParams ? `&all_params=true` : ""}${data?.abnormal ? `&abnormal=true` : ""}`
    }

    const response = await fetch(
      fetchUrl,
      head
    );
    return await response.json();
  } 
);

export const getTestData = createAsyncThunk(
  "historicalTrendSlice/getTestData",
  async (data, thunkAPI) => {
    thunkAPI.dispatch(clearTestData());
    const head = {
      method: "GET",
      headers: {
        Authorization: `Token ${data.token}`,
      },
    };

    let fetchUrl = "";

    if(data?.apiCall === "mongo") {
      fetchUrl = `${PrefixApi}healthdata/trends-mongo/${data.testId}?booking_id=${data?.booking_id}&uc_id=${data.patientId}${data.allParams ? `&all_params=True` :  ""}${data?.abnormal ? `&abnormal=True` : ""}`
    } else {
      fetchUrl = `${PrefixApi}healthdata/trends/${data.testId}?uc_id=${data.patientId}${data.allParams ? `&all_params=true` : ""}${data?.abnormal ? `&abnormal=true` : ""}`
    }


    const response = await fetch(
      fetchUrl,
      head
    );
    // return await response.json()
    const resJSON = await response.json();
    const state = thunkAPI.getState();

    return { ...state.historicalTrendSlice.testData, [`${data.patientId}_${data.testId}`]: resJSON }
  }
);
export const getTestDataAbnormal = createAsyncThunk(
  "historicalTrendSlice/getTestDataAbnormal",
  async (data, thunkAPI) => {
    thunkAPI.dispatch(clearTestData());
    const head = {
      method: "GET",
      headers: {
        Authorization: `Token ${data.token}`,
      },
    };

    let fetchUrl = "";

    if(data?.apiCall === "mongo") {
      fetchUrl = `${PrefixApi}healthdata/trends-mongo/${data.testId}?booking_id=${data?.booking_id}&uc_id=${data.patientId}${data.allParams ? `&all_params=True` : ""}${data?.abnormal ? `&abnormal=True` : ""}`
    } else {
      fetchUrl = `${PrefixApi}healthdata/trends/${data.testId}?uc_id=${data.patientId}${data.allParams ? `&all_params=true` : ""}${data?.abnormal ? `&abnormal=true` : ""}`
    }


    const response = await fetch(
      fetchUrl,
      head
    );
    // return await response.json()
    const resJSON = await response.json();
    const state = thunkAPI.getState();

    return { ...state.historicalTrendSlice.testDataAbnormal, [`${data.patientId}_${data.testId}`]: resJSON }
  }
);

const historicalTrendSlice = createSlice({
  name: "historicalTrendSlice",
  initialState,
  reducers: {
    clearTestData: (state) => {
      state.testData = {};
      state.testDataAbnormal = {};
    },
    // other reducers
  },
  extraReducers: (builder) => {
    builder
      // --------------FOR PATIENTS LIST-----------------------
      .addCase(getPatientsList.pending, (state, action) => {
        state.loadingPatientsList = true;
        state.patientsList = [];
        state.error = null;
      })
      .addCase(getPatientsList.fulfilled, (state, action) => {
        state.loadingPatientsList = false;
        state.patientsList = action.payload;
        state.error = null;
      })
      .addCase(getPatientsList.rejected, (state, action) => {
        state.loadingPatientsList = false;
        state.patientsList = [];
        state.error = action.error || action.payload;
      })
      // ----------------------END-----------------------------

      // --------------FOR TESTS LIST--------------------------
      .addCase(getTestsList.pending, (state, action) => {
        state.loadingTestsList = true;
        state.testsList = [];
        state.error = null;
      })
      .addCase(getTestsList.fulfilled, (state, action) => {
        state.loadingTestsList = false;
        state.testsList = action.payload;
        state.error = null;
      })
      .addCase(getTestsList.rejected, (state, action) => {
        state.loadingTestsList = false;
        state.testsList = [];
        state.error = action.error || action.payload;
      })
      // ----------------------END--------------------------

      // --------------FOR TEST DATA------------------------
      .addCase(getTestData.pending, (state, action) => {
        state.loadingTestData = true;
        // state.testData = {};
        state.error = null;
      })
      .addCase(getTestData.fulfilled, (state, action) => {
        state.loadingTestData = false;
        state.testData = action.payload;
        state.error = null;
      })
      .addCase(getTestData.rejected, (state, action) => {
        state.loadingTestData = false;
        // state.testData = {};
        state.error = action.error || action.payload;
      })
    // ----------------------END-----------------------------
      .addCase(getTestDataAbnormal.pending, (state, action) => {
        state.loadingTestData = true;
        state.testDataAbnormal = {};
        state.error = null;
      })
      .addCase(getTestDataAbnormal.fulfilled, (state, action) => {
        state.loadingTestData = false;
        state.testDataAbnormal = action.payload;
        state.error = null;
      })
      .addCase(getTestDataAbnormal.rejected, (state, action) => {
        state.loadingTestData = false;
        state.testDataAbnormal = {};
        state.error = action.error || action.payload;
      });
    // ----------------------END-----------------------------
  },
});
export const { clearTestData } = historicalTrendSlice.actions;
export default historicalTrendSlice.reducer;
