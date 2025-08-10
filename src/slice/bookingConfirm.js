import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { PrefixApi } from './PrefixApi';

const initialState = {
  bookingConfirm: {},
}
export const Smsconfirmbooking = createAsyncThunk(
  'confirmbook',
  async (data, thunkAPI) => {
    const urlAPI = `${PrefixApi}communication/bookingverification/${data?.id}/${data?.type}/`;

    if (!urlAPI.includes("undefined")) {
      const response = await fetch(
        `${PrefixApi}communication/bookingverification/${data?.id}/${data?.type}/`,
      )
      return await response.json()
    } 
  },
)
const bookingList = createSlice({
  name: 'bookingFetch',
  initialState,
  extraReducers: (builder) => {
    builder.addCase(Smsconfirmbooking.fulfilled, (state, action) => {
      state.bookingConfirm = action.payload
    })
  },
})
export const selectError = (state) => state?.bookingConfirmList?.error
export const selectPackageName = (state) => state?.bookingConfirmList
export default bookingList.reducer
