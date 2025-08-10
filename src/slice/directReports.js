import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { PrefixApi } from "./PrefixApi";

const initialState = {
    report: {},
};
export const getReports = createAsyncThunk("unsubscribe", async (id,thunkAPI) => {
    const response = await fetch(`${PrefixApi}booking/direct_report/${id}`);
    return await response.json();
  });
  const directReport = createSlice({
    name: "report",
    initialState,
  extraReducers: (builder) => {
    builder
      .addCase(getReports.fulfilled, (state, action) => {
        state.report = action.payload;
      })
    }
})
export const selectError = (state) => state?.reportSlice?.error
export const selectPackageName = (state) => state?.reportSlice
export default directReport.reducer;
