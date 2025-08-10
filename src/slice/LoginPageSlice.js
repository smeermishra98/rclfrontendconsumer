import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { getcustomerBooking } from "../slice/BookingSlice";
import { PrefixApi } from "./PrefixApi";

const initialState = {
  pending: false,
  loading: false,
  error: false,
  getOtp: {},
  userDetails: {},
  useProfile: {},
  userProfileError: null,
  userAddress: {},
  token: "",
  redCashDetails: [],
  loginSlider: false,
  docToggle: "",
  verifyOtpSlider: false,
  diableLoginSliderOnClose: false,
  verifyDoctor: "",
  redcashBalance: {},
  loginSuccessAction: null,
};
export const getRedCashDetails = createAsyncThunk(
  "getRedCashDetails",
  async (data, thunkAPI) => {
    const config = {
      headers: {
        Authorization: `Token ${data?.token}`,
      },
    };
    const response = await fetch(`${PrefixApi}coupon/redcashdetails/`, config);
    return await response.json();
  }
);
export const getUserProfile = createAsyncThunk(
  "getUserProfile",
  async (data, { rejectWithValue }) => {
    try {
      const config = {
        headers: {
          Authorization: `Token ${data?.token}`,
        },
      };
      const response = await fetch(
        `${PrefixApi}auth/shortprofile/?type=customer`,
        config
      );
      if (response.status !== 200 && response.status !== 201) {
        return rejectWithValue(response);
      }
      return await response.json();
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);
export const getUserAddress = createAsyncThunk(
  "getUserAddress",
  async (data, thunkAPI) => {
    const config = {
      headers: {
        Authorization: `Token ${data?.token}`,
      },
    };
    const response = await fetch(`${PrefixApi}auth/address/`, config);
    return await response.json();
  }
);

export const updateProfile = createAsyncThunk(
  "updateProfile",
  async (data, thunkAPI) => {
    const token = data.token;
    const header = {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
      body: JSON.stringify(data?.body),
    };
    const response = await fetch(
      `${PrefixApi}auth/users/${data?.num ? `${data?.num}/` : ""}`,
      header
    );
    thunkAPI.dispatch(getUserProfile(data));

    return await response.json();
  }
);

export const getOtp = createAsyncThunk("getOtp", async (data, thunkAPI) => {
  const body = {
    phone_number: data.phoneNumber,
    // otp_type: "login",
    // from: "website",
    short: true,
  };
  const header = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  };
  const response = await fetch(
    `${PrefixApi}notification/send_otp/?from=website&is_resend=${data.resend}`,
    header
  );
  return await response.json();
});

export const verifyDoctor = createAsyncThunk(
  "verifyDoctor",
  async (data, thunkAPI) => {
    const response = await fetch(
      `${PrefixApi}auth/already/${data}/?doctor_customer=true`
    );
    return await response.json();
  }
);

export const getOtpLP = createAsyncThunk("getOtp", async (data, thunkAPI) => {
  const header = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  };
  const response = await fetch(`${PrefixApi}notification/send_otp/`, header);
  return await response.json();
});

export const loginSuccessLp = createAsyncThunk(
  "loginSuccessLp",
  async (data, thunkAPI) => {
    const body = {
      user: {
        email: data.phoneNumber,
        password: data.otp,
      },
    };
    const header = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    };
    const response = await fetch(`${PrefixApi}auth/users/otplogin/`, header);
    return await response.json();
  }
);
export const loginSuccess = createAsyncThunk(
  "loginSuccess",
  async (data, thunkAPI) => {
    const body = {
      user: {
        email: data.phoneNumber,
        password: data.otp,
      },
    };
    const header = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    };
    const response = await fetch(`${PrefixApi}auth/users/otplogin/?from=website`, header);
    return await response.json();
  }
);
export const alreadyExist = createAsyncThunk(
  "alreadyExist",
  async (data, thunkAPI) => {
    const response = await fetch(`${PrefixApi}auth/already/${data}/`);
    return await response.json();
  }
);
export const paymentUpdate = createAsyncThunk(
  "paymentUpdate",
  async (data, thunkAPI) => {
    const header = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Authorization: `Token ${data?.token}`,
      },
      body: JSON.stringify(data?.body),
    };
    const response = await fetch(`${PrefixApi}payment/order_payment/`, header);
    thunkAPI.dispatch(getcustomerBooking(data?.token));
    return await response.json();
  }
);

export const getRedcashBalance = createAsyncThunk(
  "getRedcashBalance",
  async (token, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(`${PrefixApi}coupon/redcash-summary/`, {
        headers: {
          Authorization: `Token ${token.token}`,
        },
      });
      return data;
    } catch (err) {
      return rejectWithValue("Something went wrong!");
    }
  }
);

const loginPageSlice = createSlice({
  name: "loginSuccess",
  initialState,
  reducers: {
    rehydrate(state, action) {
      state.token = action.payload;
    },
    setloginSliderstate(state, action) {
      state.loginSlider = action.payload;
    },
    setOnLoginSuccess(state, action) {
      state.loginSuccessAction = action.payload;
    },
    setDocToggle(state, action) {
      state.docToggle = action.payload;
    },
    setVerifyOtpSliderstate(state, action) {
      state.verifyOtpSlider = action.payload;
    },
    setUserDetails(state, action) {
      state.userDetails = { user: action.payload };
    },
    clearUserDetails(state) {
      state.userDetails = {};
    },
    clearUserProfile(state) {
      state.useProfile = {};
      state.userProfileError = null;
    },
    setOnCloseEventLoginSlider(state, action) {
      state.diableLoginSliderOnClose = action.payload;
    },
    resetOtp(state) {
      state.getOtp = {};
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getOtp.pending, (state) => {
        state.pending = true;
        state.getOtp = { otpRequestDispatched: true };
      })
      .addCase(loginSuccess.fulfilled, (state, action) => {
        state.userDetails = action.payload;
      })
      .addCase(getOtp.fulfilled, (state, action) => {
        state.getOtp = action.payload;
      })
      .addCase(verifyDoctor.pending, (state) => {
        state.pending = true;
        state.verifyDoctor = "";
      })
      .addCase(verifyDoctor.fulfilled, (state, action) => {
        state.verifyDoctor = action.payload;
      })

      // -------------CASES FOR GET USER PROFILE----------------
      .addCase(getUserProfile.pending, (state, action) => {
        state.pending = true;
        state.userProfileError = null;
        state.useProfile = {};
      })
      .addCase(getUserProfile.fulfilled, (state, action) => {
        state.pending = false;
        if (
          action.payload?.profile?.fullname ||
          action.payload?.profile?.uuid
        ) {
          state.useProfile = action.payload;
        }
      })
      .addCase(getUserProfile.rejected, (state, action) => {
        state.pending = false;
        if (action.payload?.status) {
          state.userProfileError = action.error || action.payload;
        }
      })
      // -------------END CASES FOR GET USER PROFILE----------------

      .addCase(getUserAddress.fulfilled, (state, action) => {
        state.pending = false;
        state.userAddress = action.payload;
      })
      .addCase(getRedCashDetails.fulfilled, (state, action) => {
        state.pending = false;
        state.redCashDetails = action.payload;
      })
      .addCase(loginSuccess.rejected, (state) => {
        state.pending = false;
        state.error = true;
      })
      // ------------ GETTING REDCASH EARNED AND SPENT BALANCES --------------
      .addCase(getRedcashBalance.fulfilled, (state, action) => {
        state.redcashBalance = action.payload;
      });
  },
});

export const selectOnCloseDisableLoginSlider = (state) =>
  state?.loginPageSlice?.diableLoginSliderOnClose;
export const selectOtpState = (state) => state?.loginPageSlice?.getOtp;
export const selectVerifyDoc = (state) => state?.loginPageSlice?.verifyDoctor;
export const selecttoken = (state) => state?.loginPageSlice?.token;
export const selectloginSlider = (state) => state?.loginPageSlice?.loginSlider;
export const selectLoginSuccessAction = (state) =>
  state?.loginPageSlice?.loginSuccessAction;
export const selectVerifySlider = (state) =>
  state?.loginPageSlice?.verifyOtpSlider;
export const selectUserDetails = (state) => state?.loginPageSlice?.userDetails;
export const selectUserProfile = (state) => state?.loginPageSlice?.useProfile;
export const selectDoctor = (state) => state?.loginPageSlice?.docToggle;
export const {
  rehydrate,
  setloginSliderstate,
  setOnLoginSuccess,
  setVerifyOtpSliderstate,
  setUserDetails,
  clearUserDetails,
  clearUserProfile,
  setDocToggle,
  setOnCloseEventLoginSlider,
  resetOtp,
} = loginPageSlice.actions;
export default loginPageSlice.reducer;
