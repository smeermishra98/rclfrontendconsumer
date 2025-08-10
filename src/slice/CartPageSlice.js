import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { PrefixApi } from "./PrefixApi";
import { getMembers as getUserMembers } from "./userSlice";

try {
  if (window) {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const userToken = userDetails && userDetails?.token;
  }
} catch {}

const initialState = {
  cartLoading: true,
  pending: true,
  paramLoading: true,
  error: false,
  familyCartData: [],
  redCash: "",
  couponCode: "",
  couponLoading: true,
  removeMemberCart: {},
  removeMultiMemberCart: [],
  appointmentSlots: [],
  selectedSlot: {},
  packParam: {},
  familyMemberDetails: [],
  paymentUpadte: "",
  memberAdded: false,
  dataLoading: true
};

export const getFamilyCartData = createAsyncThunk(
  "getCartDetails",
  async (data, thunkAPI) => {
    const config = {
      headers: {
        Authorization: `Token ${data?.token}`,
      },
    };

    // IN CASE CITY IS NOT PASSED
    let city = data?.city;
    if (!city) {
      try {
        city = JSON.parse(localStorage.getItem("city"));
      } catch {
        city = localStorage.getItem("city");
      }
    }

    const response = await fetch(
      `${PrefixApi}cart/family-cart-list/?city=${city}`,
      config
    );
    if (response.status == 403) {
      const body = {
        refresh: JSON?.parse(localStorage?.getItem("user"))?.access,
      };
      thunkAPI.dispatch(getrefreshToken(body));
      localStorage?.removeItem("user");
    }
    return await response.json();
  }
);

export const getrefreshToken = createAsyncThunk(
  "getrefreshToken",
  async (data, thunkAPI) => {
    const header = {
      method: "POST",
      // headers: {
      //   "Content-Type": "application/json",
      //   Authorization: `Token ${data.token}`,
      // },
      body: JSON.stringify(data?.body),
    };
    const response = await fetch(`${PrefixApi}auth/token-refresh/`, config);

    if (response.status == 403) {
      // localStorage?.removeItem("user");

    }
    return await response.json();
  }
);

export const getRedCash = createAsyncThunk(
  "getRedCash",
  async (data, thunkAPI) => {
    const config = {
      headers: {
        Authorization: `Token ${data.token}`,
      },
    };
    const response = await fetch(`${PrefixApi}coupon/redcash/`, config);
    return await response.json();
  }
);

export const getCouponCode = createAsyncThunk(
  "getCoupon",
  async (data, thunkAPI) => {
    const config = {
      headers: {
        Authorization: `Token ${data.token}`,
      },
    };
    // const response = await fetch(
    //   `${PrefixApi}coupon/customer-data/?code=${data?.coupCode ? `${data?.coupCode}`:''}`,
    //   config
    // );

    const response = await fetch(
      `${PrefixApi}coupon/v2/customer-data/?code=${
        data?.coupCode ? `${data?.coupCode}` : ""
      }`,
      config
    );

    return await response.json();
  }
);

export const removeMemberFromCart = createAsyncThunk(
  "removeMemberFromCart",
  async (data, thunkAPI) => {
    const header = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${data.token}`,
      },
      body: JSON.stringify(data.body),
    };
    const response = await fetch(
      `${PrefixApi}cart/remove-family-cart/`,
      header
    );
    if (response.status == 403) {
      const body = {
        refresh: JSON?.parse(localStorage?.getItem("user"))?.access,
      };
      thunkAPI.dispatch(getrefreshToken(body));
      localStorage?.removeItem("user");
    }

    thunkAPI.dispatch(getFamilyCartData(data));
    return await response.json();
  }
);
export const addFamilyMember = createAsyncThunk(
  "addFamilyMember",
  async (data, thunkAPI) => {
    const header = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${data.token}`,
      },
      body: JSON.stringify(data.body),
    };
    const response = await fetch(`${PrefixApi}cart/add-member/`, header);
    if (response.status == 403) {
      const body = {
        refresh: JSON?.parse(localStorage?.getItem("user"))?.access,
      };
      thunkAPI.dispatch(getrefreshToken(body));
      thunkAPI.dispatch(getUserMembers());
      localStorage?.removeItem("user");
    } else {
      thunkAPI.dispatch(getFamilyMemberDetails(data));
      return await response.json();
    }
  }
);

export const deleteMulitItemsFromCart = createAsyncThunk(
  "deleteMulitItemsFromCart",
  async (data, thunkAPI) => {
    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${data.token}`,
      },
    };
    const response = await fetch(`${PrefixApi}cart/${data.delItemIds}`, config);
    return await response.json();
  }
);

export const getAppointmentSlot = createAsyncThunk(
  "getAppointmentSlot",
  async (data, thunkAPI) => {
    const config = {
      headers: {
        Authorization: `Token ${data.token}`,
      },
    };

    const response = await fetch(
      `${PrefixApi}booking/booking_slot_collection_date/?collection_date=${data?.body?.date}&customer_zone=${data?.body?.zoneId}`,
      config
    );
    return await response.json();
  }
);

export const getFamilyMemberDetails = createAsyncThunk(
  "getFamilyMemberDetails",
  async (data, thunkAPI) => {
    const config = {
      headers: {
        Authorization: `Token ${data.token}`,
      },
    };
    const response = await fetch(`${PrefixApi}cart/family-member/`, config);
    return await response.json();
  }
);

export const updateFamilyMemberDetails = createAsyncThunk(
  "updateFamilyMemberDetails",
  async (data, thunkAPI) => {

    const header = {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${data.token}`,
      },
      body: JSON.stringify(data?.body),
    };
    const response = await fetch(
      `${PrefixApi}cart/edit-member/${data.id}/`,
      header
    );
    thunkAPI.dispatch(getFamilyMemberDetails(data));
    thunkAPI.dispatch(getUserMembers());
    return await response.json();
  }
);

export const paymentUpadte = createAsyncThunk(
  "paymentUpadte",
  async (data, thunkAPI) => {
    const config = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Authorization: `Token ${data?.token}`,
      },
      body: JSON.stringify(data?.body),
    };
    const response = await fetch(`${PrefixApi}payment/order_payment/`, config);
    return await response.json();
  }
);

export const getPackParams = createAsyncThunk(
  "getPackParams",
  async (id, thunkAPI) => {
    const response = await fetch(`${PrefixApi}package/pack-parameter/${id}/`);
    return await response.json();
  }
);

export const postBiomarker = createAsyncThunk(
  "postBiomarker",
  async (data, thunkAPI) => {
    const config = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data.body),
    };
    const response = await fetch(
      `${PrefixApi}booking/biomarker_screening_open/?${
        data?.hashId ? `hashid=${data?.hashId}` : ""
      }`,
      config
    );
    return await response.json();
  }
);

export const putBiomarker = createAsyncThunk(
  "putBiomarker",
  async (data, thunkAPI) => {
    const config = {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data?.body),
    };
    const response = await fetch(
      `${PrefixApi}booking/biomarker_screening/${data?.id}/${
        data?.add_member_booking
          ? `?add_member_booking=${data?.add_member_booking}`
          : data?.booking_id
          ? `?booking_id=${data?.booking_id}`
          : ""
      }${data?.hashId ? `&hashid=${data?.hashId}` : ""}`,
      config
    );
    return await response.json();
  }
);

export const getBiomarkerFilledAlready = createAsyncThunk(
  "getBiomarkerFilledAlready",
  async (data, thunkAPI) => {
    const config = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    };

    const response = await fetch(
      `${PrefixApi}booking/biomarker_screening_open/${
        data?.add_member_booking
          ? `?add_member_booking_id=${data?.add_member_booking}`
          : data?.booking_id
          ? `?booking_id=${data?.booking_id}`
          : ""
      }`,
      config
    );
    return await response.json();
  }
);

export const getHivFilledAlready = createAsyncThunk(
  "getHivFilledAlready",
  async (data, thunkAPI) => {
    const config = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    };

    const response = await fetch(
      `${PrefixApi}booking/open-consumer/${data?.hashId}/?form_type=hiv${
        data?.add_member ? "&type=additional" : ""
      }`,
      config
    );
    return await response.json();
  }
);

export const getBookingDetails = createAsyncThunk(
  "getHivFilledAlready",
  async (data, thunkAPI) => {
    const config = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    };

    const response = await fetch(
      `${PrefixApi}booking/open-consumer/${data?.hashId}/${
        data?.add_member ? "?type=additional" : ""
      }`,
      config
    );
    return await response.json();
  }
);

export const putHivMarker = createAsyncThunk(
  "putHivMarker",
  async (data, thunkAPI) => {
    const config = {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data?.body),
    };
    const response = await fetch(
      `${PrefixApi}booking/open-hiv/${data?.id}/${
        data?.add_member ? "?type=additional" : ""
      }`,
      config
    );
    return await response.json();
  }
);

export const postHivmarker = createAsyncThunk(
  "postBiomarker",
  async (data, thunkAPI) => {
    const config = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data.body),
    };
    const response = await fetch(
      `${PrefixApi}booking/open-hiv/${
        data?.add_member ? "?type=additional" : ""
      }`,
      config
    );
    return await response.json();
  }
);

const CartDataSlice = createSlice({
  name: "getCartDetails",
  initialState,
  reducers: {
    rehydrate(state, action) {
      //   state.cities = action.payload.cities;
    },
    searchPackage(state, action) {
      // state.searchKeyword = action.payload;
    },
    clearFamilyCartData(state) {
      state.familyCartData = [];
    },
    refreshMemberAdded(state) {
      state.memberAdded = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getFamilyCartData.fulfilled, (state, action) => {
        state.familyCartData = action.payload;
        state.cartLoading = false;
      })
      .addCase(getRedCash.fulfilled, (state, action) => {
        state.redCash = action.payload.results;
      })
      .addCase(getCouponCode.fulfilled, (state, action) => {
        state.couponCode = action.payload;
        state.couponLoading = false;
      })
      .addCase(removeMemberFromCart.fulfilled, (state, action) => {
        state.removeMemberCart = action.payload;
      })
      .addCase(deleteMulitItemsFromCart.fulfilled, (state, action) => {
        state.removeMultiMemberCart = action.payload;
      })
      .addCase(getAppointmentSlot.fulfilled, (state, action) => {
        state.appointmentSlots = action.payload;
      })
      .addCase(getFamilyMemberDetails.pending, (state, action) => {
        state.dataLoading = true
      })
      .addCase(getFamilyMemberDetails.fulfilled, (state, action) => {
        state.dataLoading = false;
        state.familyMemberDetails = action.payload;
        state.cartLoading = false;
      })
      .addCase(getFamilyMemberDetails.rejected, (state, action) => {
        state.dataLoading = false
      })
      .addCase(getPackParams.pending, (state) => {
        state.paramLoading = true;
      })
      .addCase(getPackParams.fulfilled, (state, action) => {
        state.paramLoading = false;
        state.packParam = action.payload;
      })
      .addCase(paymentUpadte.fulfilled, (state, action) => {
        state.paymentUpadte = action.payload;
      })
      .addCase(addFamilyMember.pending, (state) => {
        state.cartLoading = true;
      })
      .addCase(addFamilyMember.fulfilled, (state, action) => {
        state.memberAdded = true;
        state.cartLoading = false;
      })
      .addCase(updateFamilyMemberDetails.pending, (state) => {
        state.cartLoading = true;
      })
      .addCase(updateFamilyMemberDetails.fulfilled, (state, action) => {
        state.memberAdded = true;
        state.cartLoading = false;
      });
  },
});

export const { rehydrate, clearFamilyCartData, refreshMemberAdded } =
  CartDataSlice.actions;

export default CartDataSlice.reducer;
