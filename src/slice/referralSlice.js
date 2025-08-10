import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { PrefixApi } from "./PrefixApi";
const initialState = {
  total_balance: {},
  coupons: {},
  totalEarned: {},
  loading: false,
  passbook: {},
};

export const getReferralPoints = createAsyncThunk(
  "getReferralPoints",

  async (data, thunkAPI) => {
    const config = {
      headers: {
        Authorization: `Token ${data}`,
      },
    };
    const response = await fetch(
      `${PrefixApi}coupon/referral-current-balance/`,
      config
    );

    return await response.json();
  }
);
export const getReferralPassbook = createAsyncThunk(
  "getReferralPassbook",

  async (data, thunkAPI) => {
    const config = {
      headers: {
        Authorization: `Token ${data}`,
      },
    };
    const response = await fetch(
      `${PrefixApi}coupon/referral-passbook-balance/`,
      config
    );

    return await response.json();
  }
);

export const getReferralCode = createAsyncThunk(
  "getReferralCode",

  async (data, thunkAPI) => {
    const user = JSON.parse(localStorage.getItem("user"));
    const config = {
      headers: {
        Authorization: `Token ${user.token}`,
      },
    };
    const response = await fetch(`${PrefixApi}coupon/referral-code/`, config);


    return await response.json();
  }
);
export const getReferralEarnedPoint = createAsyncThunk(
  "getReferralEarnedPoint",

  async (data, thunkAPI) => {
    const user = JSON.parse(localStorage.getItem("user"));
    const config = {
      headers: {
        Authorization: `Token ${user.token}`,
      },
    };
    const response = await fetch(
      `${PrefixApi}coupon/referral-total-earn-point/`,
      config
    );

    return await response.json();
  }
);

const ReferralSlice = createSlice({
  name: "getReferralPoints",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(getReferralPoints.fulfilled, (state, action) => {
        state.total_balance = action.payload;
      })
      .addCase(getReferralEarnedPoint.fulfilled, (state, action) => {
        state.totalEarned = action.payload;
      })
      .addCase(getReferralCode.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(getReferralCode.fulfilled, (state, action) => {
        state.coupons = action.payload;
        state.loading = false;
      })
      .addCase(getReferralCode.rejected, (state, action) => {
        state.loading = false;
      })
      .addCase(getReferralPassbook.fulfilled, (state, action) => {
        state.passbook = action.payload;
        state.loading = true;
      });
  },
});

// export const { setReferral } = ReferralSlice.actions;
export default ReferralSlice.reducer;
