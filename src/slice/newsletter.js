import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { PrefixApi } from "./PrefixApi";

const initialState = {
    unsubscribe: {},
};
export const emailUnsubscribe = createAsyncThunk("unsubscribe", async (id,thunkAPI) => {
    const response = await fetch(`${PrefixApi}blog/news_letter/${id}`);
    return await response.json();
  });
  const newsletterSlice = createSlice({
    name: "newsletter",
    initialState,
  extraReducers: (builder) => {
    builder
      .addCase(emailUnsubscribe.fulfilled, (state, action) => {
        state.unsubscribe = action.payload;
      })
    }
})
export const selectError = (state) => state?.packageSlice?.error
export const selectPackageName = (state) => state?.packageSlice
export default newsletterSlice.reducer;
