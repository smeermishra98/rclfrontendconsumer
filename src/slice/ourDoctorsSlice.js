import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { PrefixApi } from "./PrefixApi";

const initialState = {
  pending: false,
  loading: false,
  error: false,
  doctorsList: {},
};

export const getDoctorsList = createAsyncThunk("getDoctorsSlice", async (data, thunkAPI) => {
    const response = await fetch(`${PrefixApi}career/our-doctors-list/?page=${data?.page ? data.page : ""}`);
    return await response.json();
});

const ourDoctorsSlice = createSlice({
  name: "gerOurDoctorsList",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(getDoctorsList.fulfilled, (state, action) => {
      state.pending = false;
      state.doctorsList = action.payload;
    });
  },
});

export default ourDoctorsSlice.reducer;
