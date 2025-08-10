import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { PrefixApi } from "./PrefixApi";

const initialState = {
    DoctorCunsultation: {},
};
export const openDoctorCunsultation = createAsyncThunk("DoctorCunsultation", async (data,thunkAPI) => {
    const response = await fetch(`${PrefixApi}booking/open-doctor_cunsultation/${data?.id}/${data?.add ? `?add=true`: ""}`);
    return await response.json();
  });
  const DoctorCunsultationSlice = createSlice({
    name: "newsletter",
    initialState,
  extraReducers: (builder) => {
    builder
      .addCase(openDoctorCunsultation.fulfilled, (state, action) => {
        state.DoctorCunsultation = action.payload;
      })
    }
})
export const selectError = (state) => state?.DoctorCunsultationReport?.error
export const selectPackageName = (state) => state?.DoctorCunsultationReport
export default DoctorCunsultationSlice.reducer;