import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import Prefix from "../../config/ApiPrefix";
import Axios from "../../config/Axios";

try {
  if (window) {
    const userDetails = JSON.parse(localStorage.getItem('user'));
    const userToken = userDetails && userDetails?.token;
  }
}
catch {

}

const initialState = {
  profileDetails: {},
  loading: true,
  error: false,

}

export const getCustomerDashboard = createAsyncThunk(
  "customerDashboard",
  async (data, thunkAPI) => {
    if (data?.token) {
      let res = await Axios.get(`${Prefix.api}/auth/shortprofile/?type=customer`, {
        headers: {
          Authorization: `Token ${data?.token}`,
        },
      });
      return res.data;
    }
  }
)

const customerDashboardSlice = createSlice({
  name: "customerDashboard",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      //  CASES FOR PACKAGE LIST
      .addCase(getCustomerDashboard.pending, (state) => {
        state.loading = true;
        state.error = false;
      })
      .addCase(getCustomerDashboard.fulfilled, (state, action) => {
        state.loading = false;
        state.profileDetails = action.payload;
        state.error = false;
      })
      .addCase(getCustomerDashboard.rejected, (state, action) => {
        state.loading = false;
        state.error = true;
      })
  }
})


export const selectOtpState = (state) => state?.customerDashboard?.profileDetails?.profile;
export default customerDashboardSlice.reducer;