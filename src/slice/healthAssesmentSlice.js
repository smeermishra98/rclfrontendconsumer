import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { PrefixApi } from "./PrefixApi";
const initialState = {
  data: {},
  loading: true,
  physical_details_response: {},
};

try {
  if (window) {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const userToken = userDetails && userDetails?.token;
  }
} catch {}

export const physicalDetails = createAsyncThunk(
  "physicalDetails",
  async (data, thunkAPI) => {

    const config = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${data.Token}`,
      },
      body: JSON.stringify(data.apiBody),
    };

    try {
      if (data.apiBody?.member) {
        const response = await fetch(
          `${PrefixApi}health-risk/health_assessments/?from_member=true`,
          config
        );
        return await response.json();
      } else {
        const response = await fetch(
          `${PrefixApi}health-risk/health_assessments/`,
          config
        );
        return await response.json();
      }
    } catch (error) {
      return error;
    }
  }
);

export const updateAssesment = createAsyncThunk(
  "updateAssesment",
  async (data, thunkAPI) => {

    const config = {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${data.Token}`,
      },
      body: JSON.stringify(data.apiBody),
    };

    try {
      const response = await fetch(
        `${PrefixApi}health-risk/health_assessment/${data.apiBody.AssessmentId}/`,
        config
      );
      return await response.json();
    } catch (error) {
      return error;
    }
  }
);

export const getUserAssessment = createAsyncThunk(
  "getUserAssessment",
  async (data) => {
    const config = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${data.Token}`,
      },
    };

    try {
      const response = await fetch(
        `${PrefixApi}health-risk/health_assessments/?member=${data.apiBody.member_id}`,
        config
      );
      return await response.json();
    } catch (error) {
      return error;
    }
  }
);

export const addQuestionaree = createAsyncThunk(
  "addQuestionaree",
  async (data, thunkAPI) => {

    const config = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${data.Token}`,
      },
      body: JSON.stringify(data.apiBody),
    };

    try {
      const response = await fetch(
        `${PrefixApi}health-risk/questionnaires/`,

        config
      );
      return await response.json();
    } catch (error) {
      return error;
    }
  }
);
const physicalDetailsSlice = createSlice({
  name: "physicalDetailsSlice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(physicalDetails.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(physicalDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(getUserAssessment.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(getUserAssessment.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(updateAssesment.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(updateAssesment.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      });
  },
});

export default physicalDetailsSlice.reducer;
