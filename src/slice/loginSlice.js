import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { clearCartData } from "../slice/BookingSlice";
import { clearFamilyCartData } from "./CartPageSlice";
import { clearUserDetails, clearUserProfile } from "./LoginPageSlice";
import { clearUniqueMembers } from "./uploadPrescriptionSlice-v2";
import { resetAddress, resetMembers, resetVIP, setSelectedAddress } from "./userSlice";

const initialState = {
  loading: false,
  error: null,
};

// export const getRefreshToken = createAsyncThunk(
//   "loginSlice/getRefreshToken",
//   async (data, thunkAPI) => {
//     const header = {
//       method: "POST",
//        headers: {
//          "Content-Type": "application/json",
//          Authorization: `Token ${data.refreshToken}`,
//        },
//       body: JSON.stringify(data?.body),
//     };
//     const response = await fetch(
//       `${PrefixApi}auth/token-refresh/`,
//       headers
//     );
//     console.log("response", response)
//     if (response.status == 403) {
//        thunkAPI.dispatch(logout())
//     }
//     return await response.json();
//   }
// );

export const logout = createAsyncThunk(
  "loginSlice/logout",
  async (data, thunkAPI) => {
    localStorage.removeItem("user");
    localStorage.removeItem("localCart");
    if (window.Moengage) {
      Moengage.destroy_session();
    }

    thunkAPI.dispatch(clearUserDetails());
    thunkAPI.dispatch(clearUserProfile());
    thunkAPI.dispatch(clearFamilyCartData());
    thunkAPI.dispatch(clearCartData());
    // thunkAPI.dispatch(setCart([]));
    thunkAPI.dispatch(resetVIP());
    thunkAPI.dispatch(resetMembers());
    thunkAPI.dispatch(setSelectedAddress(null));
    thunkAPI.dispatch(resetAddress());
    thunkAPI.dispatch(clearUniqueMembers());
  }
)

const loginSlice = createSlice({
  name: "loginSlice",
  initialState,
  reducers: {

  },
  extraReducers: (builder) => {
    builder
      .addCase(logout.fulfilled, (state, action) => {

      })
  }
});

export default loginSlice.reducer;