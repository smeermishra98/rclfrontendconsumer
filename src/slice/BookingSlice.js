import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { getFamilyCartData } from "./CartPageSlice";
import { setCart } from "./localcartSlice";
import { PrefixApi, PrefixApiBeta } from "./PrefixApi";

import { getUniqueMembers } from "./uploadPrescriptionSlice-v2";
import { getMembers as getUserMembers } from "./userSlice";

const initialState = {
  pending: false,
  loading: false,
  error: false,
  createCustomerbooking: [],
  createCustomerImagingbooking: [],
  members: [],
  addresses: [],
  customerBooking: [],
  cartLoading: true,
  reportDownload: {},
  cities: [],
  pincodeList: [],
  cartData: [],
  prescrptionData: [],
  LoadingAccessToken: [],
  giftCardDetails: [],
  questions: [],
  userStatus: [],
  userStatusLoading: true,
  displayCities: [],
  geoCoord: {},
  setpRemark: "",
  leadGen: null,

  SingleAddtocartState: "",
  deleteCartState: "",

  updateBookingStatus: null,
  updateBookingError: null,

  reports: [],
  giftCardDetailsLoading: true,

  deleteMemberPending: false,
  deleteMemberResponse: "",

  updateBookingPending: false
};

export const createCustomerbooking = createAsyncThunk(
  "createCustomerbooking",
  async (data, thunkAPI) => {
    const response = await fetch(`${PrefixApi}booking/customer/create/`);
    return await response.json();
  }
);
export const createCustomerImagingbooking = createAsyncThunk(
  "createCustomerImagingbooking",
  async (data, thunkAPI) => {
    const response = await fetch(
      `${PrefixApi}booking/customer/create/imaging/`
    );
    return await response.json();
  }
);
export const getMembers = createAsyncThunk(
  "getMembers",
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
export const getDisplayCities = createAsyncThunk(
  "getDisplayCities",
  async (data, thunkAPI) => {
    const response = await fetch(
      `https://api.redcliffelabs.com/api/v1/core/displaycities/v1/`
    );
    return await response.json();
  }
);
export const getGeolocation = createAsyncThunk(
  "getGeolocation",
  async (eloc, thunkAPI) => {
    const response = await fetch(
      `${PrefixApi}booking/checking-geofence-area-mapmyindia/?eloc=${eloc}&pincode=NA`
    );
    return await response.json();
  }
);
export const updateMyAddress = createAsyncThunk(
  "updateMyAddress",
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
      `${PrefixApi}auth/address/${data.id}/`,
      header
    );
    thunkAPI.dispatch(getAddresses(data));
    return await response.json();
  }
);

export const addMember = createAsyncThunk(
  "addMember",
  async (data, thunkAPI) => {
    const config = {
      method: "POST",
      headers: {
        Authorization: `Token ${data.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data.body),
    };

    const response = await fetch(`${PrefixApi}cart/add-member/`, config);
    thunkAPI.dispatch(getMembers(data));
    thunkAPI.dispatch(getUserMembers());
    return await response.json();
  }
);
export const generateFranchiseLead = createAsyncThunk(
  "genrateFranciseLead",
  async (data, thunkAPI) => {
    const config = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data.body),
    };
    const response = await fetch(`${PrefixApi}lead/franchise_lead/`, config);
    return await response.json();
  }
);
export const editMember = createAsyncThunk(
  "editMember",
  async (data, thunkAPI) => {
    const config = {
      method: "PUT",
      headers: {
        Authorization: `Token ${data.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data.body),
    };

    const response = await fetch(
      `${PrefixApi}cart/edit-member/${data.id}/`,
      config
    );
    thunkAPI.dispatch(getMembers(data));
    thunkAPI.dispatch(getUserMembers());
    return await response.json();
  }
);
export const getCart = createAsyncThunk("getCart", async (data, thunkAPI) => {
  const config = {
    headers: {
      Authorization: `Token ${data.token}`,
    },
  };

  const response = await fetch(
    `${PrefixApi}cart/?city=${data?.city ? data?.city : ""}`,
    config
  );
  const result = await response.json();

  let newCart = [];
  if (result?.length && result[0]?.product?.length) {
    newCart = result[0].product.map((item) => {
      return {
        product: { ...item },
        members: [],
      };
    });
  }

  thunkAPI.dispatch(setCart([...newCart]));
  return result;
});
export const addToCart = createAsyncThunk(
  "addToCart",
  async (data, thunkAPI) => {
    const config = {
      method: "POST",
      headers: {
        Authorization: `Token ${data.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data.body),
    };

    const response = await fetch(`${PrefixApi}cart/multiple/`, config);
    thunkAPI.dispatch(getCart(data));
    return await response.json();
  }
);

export const deleteCart = createAsyncThunk(
  "deleteCart",
  async (data, thunkAPI) => {
    const config = {
      method: "DELETE",
      headers: {
        Authorization: `Token ${data.token}`,
        "Content-Type": "application/json",
      },
      // body: JSON.stringify(data.body),
    };

    const response = await fetch(`${PrefixApi}cart/${data.cart_id}/`, config);
    thunkAPI.dispatch(getCart(data));
    thunkAPI.dispatch(getFamilyCartData(data));
    return await response.json();
  }
);

export const getAddresses = createAsyncThunk(
  "getAddresses",
  async (data, thunkAPI) => {
    const config = {
      headers: {
        Authorization: `Token ${data.token}`,
      },
    };
    const response = await fetch(`${PrefixApi}auth/address/`, config);
    return await response.json();
  }
);
export const getGiftCardDetails = createAsyncThunk(
  "getGiftCardDetails",
  async (data, thunkAPI) => {
    const config = {
      headers: {
        Authorization: `Token ${data?.token ? data.token : ""}`,
      },
    };
    const response = await fetch(
      `${PrefixApi}coupon/gift_card/${
        data.searchName ? `?code=${data.searchName}` : ""
      }`,
      config
    );
    return await response.json();
  }
);

export const getPrescriptionData = createAsyncThunk(
  "getPrescriptionData",
  async (data, thunkAPI) => {
    const config = {
      headers: {
        Authorization: `Token ${data.token}`,
      },
    };
    const response = await fetch(
      `${PrefixApi}booking/prescription_upload/`,
      config
    );
    return await response.json();
  }
);
export const uploadPrescription = createAsyncThunk(
  "uploadPrescription",
  async (data, thunkAPI) => {
    const config = {
      method: "POST",
      headers: {},
      body: data?.body,
    };

    if (data.token) {
      config.headers["Authorization"] = `Token ${data.token}`;
    }

    const response = await fetch(
      `${PrefixApi}booking/prescription_upload/?lead=true`,
      config
    );
    // thunkAPI.dispatch(getMembers(data));
    return await response.json();
  }
);
export const updateBooking = createAsyncThunk(
  "updateBooking",
  async (data, thunkAPI) => {
    const config = {
      method: "PUT",
      headers: {
        Authorization: `Token ${data?.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data?.body),
    };
    const response = await fetch(
      `${PrefixApi}booking/customer_booking/${data.id}/?_v=2`,
      config
    );
    thunkAPI?.dispatch(
      getcustomerBooking({ booking_type: "upcoming", token: data?.token })
    );
    return await response.json();
  }
);

export const postAddresses = createAsyncThunk(
  "postAddresses",
  async (data, thunkAPI) => {
    const config = {
      method: "POST",
      headers: {
        Authorization: `Token ${data?.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data?.newObject),
    };
    const response = await fetch(`${PrefixApi}auth/address/`, config);
    thunkAPI.dispatch(getAddresses(data));
    return await response.json();
  }
);
export const postCampaignAudioUrl = createAsyncThunk(
  "postCampaignAudioUrl",
  async (data, thunkAPI) => {
    const config = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data?.body),
    };
    const response = await fetch(`${PrefixApi}blog/create-tag-tune/`, config);
    return await response.json();
  }
);
export const editAddresses = createAsyncThunk(
  "postAddresses",
  async (data, thunkAPI) => {
    const config = {
      method: "PUT",
      headers: {
        Authorization: `Token ${data?.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data?.newObject),
    };
    const response = await fetch(
      `${PrefixApi}auth/address/${data?.id}/`,
      config
    );
    thunkAPI.dispatch(getAddresses(data));
    return await response.json();
  }
);
export const getReportDownload = createAsyncThunk(
  "getReportDownload",
  async (data, thunkAPI) => {
    const config = {
      headers: {
        Authorization: `Token ${data.token}`,
      },
    };
    const response = await fetch(
      `${PrefixApi}booking/report_status/${data?.pk}/${
        data?.additional_members ? `?additional_id=true` : ""
      }`,
      config
    );
    return await response.json();
  }
);

export const getcustomerBooking = createAsyncThunk(
  "getcustomerBooking",
  async (data, thunkAPI) => {
    const config = {
      headers: {
        Authorization: `Token ${data?.token}`,
        "Content-Type": "application/json",
      },
    };
    const response = await fetch(
      `${PrefixApiBeta}core/bookings/customer?status=${
        data?.body?.booking_type ? data?.body?.booking_type : "upcoming"
      }`,
      config
    );
    return await response.json();
  }
);

export const getUserStatus = createAsyncThunk(
  "getUserStatus",
  async (data, thunkAPI) => {
    const response = await fetch(
      `${PrefixApi}service/feedbacksubmit/?email=${data?.email}&booking=${data.booking}`
    );
    return await response.json();
  }
);
export const getMapMyIndiaAccessToken = createAsyncThunk(
  "getMapMyIndiaAccessToken",
  async (token, thunkAPI) => {
    const config = {
      headers: {
        Authorization: `Token ${token}`,
      },
    };
    const response = await fetch(
      `${PrefixApi}panel/mapmyindia-auth-token/`,
      config
    );
    return await response.json();
  }
);

export const getPincode = createAsyncThunk(
  "getPincode",
  async (data, thunkAPI) => {
    const response = await fetch(
      `${PrefixApi}phlebo/pincode/${data.code ? `?code=${data.code}` : "?"}${
        data.city_name ? `&city_name=${data.city_name}` : ""
      }`
    );
    return await response.json();
  }
);

export const getQuestions = createAsyncThunk(
  "getQuestions",
  async (url, thunkAPI) => {
    const response = await fetch(`${PrefixApi}service/questions/`);
    return await response.json();
  }
);

export const getCityData = createAsyncThunk("getCityData", async (thunkAPI) => {
  const response = await fetch(
    `${PrefixApi}core/displaycities/?is_display_web=true`
  );
  return await response.json();
});
export const addAddressData = createAsyncThunk(
  "addAddressData",
  async (data, thunkAPI) => {
    const head = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    };
    const response = await fetch(`${PrefixApi}addressFormSubmit/`, head, data);
    return await response.json();
  }
);
export const deleteFromCart = createAsyncThunk(
  "deleteFromCart",
  async (data, thunkAPI) => {
    const head = {
      method: "DELETE",
      headers: {
        Authorization: `Token ${data?.token}`,
      },
    };
    const response = await fetch(`${PrefixApi}cart/${data?.body?.id}/`, head);
    return await response.json();
  }
);

export const SingleAddtocart = createAsyncThunk(
  "SingleAddtocart",
  async (data, thunkAPI) => {
    const head = {
      method: "POST",
      headers: {
        Authorization: `Token ${data?.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data.body),
    };
    const response = await fetch(`${PrefixApi}cart/`, head);
    thunkAPI.dispatch(getCart(data));
    return await response.json();
  }
);

export const addMemberToPackage = createAsyncThunk(
  "addMemberPackage",
  async (data, thunkAPI) => {
    const config = {
      method: "POST",
      headers: {
        Authorization: `Token ${data.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data.body),
    };
    const response = await fetch(
      `${PrefixApi}cart/add-member-to-package/`,
      config
    );

    thunkAPI.dispatch(getFamilyCartData(data));
    return await response.json();
  }
);
export const submitFeedback = createAsyncThunk(
  "addMemberPackage",
  async (data, thunkAPI) => {
    const config = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data.body),
    };

    // console.log(data.body,"data addmemtopack")
    const response = await fetch(
      `${PrefixApi}service/feedbacksubmit-v1/`,
      config
    );
    return await response.json();
  }
);
export const deleteMember = createAsyncThunk(
  "deleteFromCart",
  async (data, thunkAPI) => {
    const head = {
      method: "DELETE",
      headers: {
        Authorization: `Token ${data?.token}`,
      },
    };
    const response = await fetch(
      `${PrefixApi}cart/delete-member/${data?.id}/`,
      head
    );
    thunkAPI.dispatch(getMembers());
    thunkAPI.dispatch(getUserMembers());
    thunkAPI.getState((state) => state.userStatus);

    const userNumber =
      thunkAPI.getState().loginPageSlice?.useProfile?.profile?.phonenumber;
    const userToken =
      thunkAPI.getState().loginPageSlice?.userDetails?.user?.token;

    thunkAPI.dispatch(
      getUniqueMembers({
        number: userNumber,
        token: userToken,
      })
    );
    return await response.json();
  }
);

export const getStepRemark = createAsyncThunk(
  "getStepRemark",
  async (data, thunkAPI) => {
    const head = {
      method: "GET",
      headers: {
        Authorization: `Token ${data?.token}`,
      },
    };
    const response = await fetch(
      `${PrefixApi}booking/step_remarks/?bookingid=${data?.id}`,
      head
    );
    return await response.json();
  }
);

export const getReports = createAsyncThunk(
  "getReports",
  async (data, thunkAPI) => {
    const config = {
      headers: {
        Authorization: `Token ${data.token}`,
      },
    };
    if (
      data?.member_id &&
      data?.member_id?.toString().toLowerCase() !== "null"
    ) {
      const response = await fetch(
        `${PrefixApi}booking/customer-report/${
          data?.member_id ? `?member_id=${data?.member_id}` : ""
        }`,
        config
      );
      return await response.json();
    } else {
      console.error(`Either 'token' or 'member_id' not passed`);
    }
  }
);

const bookingSlice = createSlice({
  name: "getMembers",
  initialState,
  reducers: {
    rehydrate(state, action) {
      state.cities = action.payload.cities;
      state.cityOnTopNav = action.payload;
    },
    setCity(state, action) {
      state.cityOnTopNav = action.payload;
    },
    clearCartData(state) {
      state.cartData = [];
    },
    resetGiftCard(state) {
      state.giftCardDetails = null;
    },
    resetUpdateBooking(state) {
      state.updateBookingStatus = null;
      state.updateBookingError = null;
    },
    resetDeleteMemberReponse(state) {
      state.deleteMemberResponse = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createCustomerbooking.fulfilled, (state, action) => {
        state.pending = false;
        state.createCustomerbooking = action.payload;
      })
      .addCase(createCustomerImagingbooking.fulfilled, (state, action) => {
        state.pending = false;
        state.createCustomerImagingbooking = action.payload;
      })
      .addCase(getMembers.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(getMembers.fulfilled, (state, action) => {
        state.members = action.payload;
        state.loading = false;
      })
      .addCase(getDisplayCities.fulfilled, (state, action) => {
        state.displayCities = action.payload;
      })
      .addCase(getGeolocation.fulfilled, (state, action) => {
        state.geoCoord = action.payload;
      })
      .addCase(generateFranchiseLead.fulfilled, (state, action) => {
        state.leadGen = true;
      })
      .addCase(generateFranchiseLead.rejected, (state, action) => {
        state.leadGen = false;
      })
      .addCase(getReportDownload.fulfilled, (state, action) => {
        state.pending = false;
        state.reportDownload = action.payload;
      })
      .addCase(getcustomerBooking.pending, (state) => {
        state.pending = true;
      })
      .addCase(getcustomerBooking.fulfilled, (state, action) => {
        state.pending = false;
        state.customerBooking = action.payload;
      })
      .addCase(getCityData.fulfilled, (state, action) => {
        state.cities = action.payload;
      })
      .addCase(getPincode.fulfilled, (state, action) => {
        state.pending = false;
        state.pincodeList = action.payload;
      })
      .addCase(getQuestions.fulfilled, (state, action) => {
        state.pending = false;
        state.questions = action.payload;
      })
      .addCase(getAddresses.fulfilled, (state, action) => {
        state.addresses = action.payload.results;
      })
      .addCase(getCart.pending, (state, action) => {
        state.cartLoading = true;
      })
      .addCase(getCart.fulfilled, (state, action) => {
        state.cartData = action.payload;
        state.cartLoading = false;
      })
      .addCase(getGiftCardDetails.pending, (state, action) => {
        state.giftCardDetailsLoading = true;
      })
      .addCase(getGiftCardDetails.fulfilled, (state, action) => {
        state.giftCardDetailsLoading = false;
        state.giftCardDetails = action.payload;
      })
      .addCase(getGiftCardDetails.rejected, (state, action) => {
        state.giftCardDetailsLoading = false;
      })
      .addCase(getMapMyIndiaAccessToken.fulfilled, (state, action) => {
        state.LoadingAccessToken = action.payload;
      })
      // .addCase(getPrescriptionData.pending, (state) => {
      //   state.pending = true;
      // })
      .addCase(getPrescriptionData.fulfilled, (state, action) => {
        state.prescrptionData = action.payload;
      })
      .addCase(postCampaignAudioUrl.fulfilled, (state, action) => {
        state.campaignResponse = action.payload;
      })
      .addCase(getUserStatus.fulfilled, (state, action) => {
        state.userStatus = action.payload;
        state.userStatusLoading = false;
      })
      .addCase(getUserStatus.rejected, (state, action) => {
        state.userStatusLoading = false;
      })

      // -----------------UPDATE BOOKING------------------
      .addCase(updateBooking.pending, (state, action) => {
        state.updateBookingError = null;
        state.updateBookingStatus = null;
        state.updateBookingPending = true;
      })
      .addCase(updateBooking.fulfilled, (state, action) => {
        state.updateBookingStatus = action.payload;
        state.updateBookingPending = false;
      })
      .addCase(updateBooking.rejected, (state, action) => {
        state.updateBookingError = action.error || action.payload;
        state.updateBookingPending = false;
      })
      // -----------------END UPDATE BOOKING------------------

      .addCase(getStepRemark.fulfilled, (state, action) => {
        state.setpRemark = action.payload;
      })

      // -----------CASES FOR ADDING SINGLE ITEM IN CART-------------
      .addCase(SingleAddtocart.pending, (state, action) => {
        state.SingleAddtocartState = "loading";
      })
      .addCase(SingleAddtocart.fulfilled, (state, action) => {
        state.SingleAddtocartState = action.payload;
      })
      .addCase(SingleAddtocart.rejected, (state, action) => {
        state.SingleAddtocartState = action.error || action.payload;
      })
      // -----------END CASES FOR ADDING SINGLE ITEM IN CART-------------

      // -----------CASES FOR DELETING SINGLE ITEM IN CART-------------
      .addCase(deleteCart.pending, (state, action) => {
        state.deleteCartState = "loading";
      })
      .addCase(deleteCart.fulfilled, (state, action) => {
        state.deleteCartState = action.payload;
      })
      .addCase(deleteCart.rejected, (state, action) => {
        state.deleteCartState = action.error || action.payload;
      })
      // -----------END CASES FOR DELETING SINGLE ITEM IN CART-------------

      // ------ GETTING REPORTS AS PER MEMBER -------
      .addCase(getReports.pending, (state, action) => {
        state.reports = "loading";
      })
      .addCase(getReports.fulfilled, (state, action) => {
        state.reports = action.payload;
      })
      // ---DELETE MEMBER
      .addCase(deleteMember.pending, (state, action) => {
        state.deleteMemberPending = true;
        state.deleteMemberResponse = "";
      })
      .addCase(deleteMember.fulfilled, (state, action) => {
        state.deleteMemberPending = false;
        state.deleteMemberResponse = action.payload;
      })
      .addCase(deleteMember.rejected, (state, action) => {
        state.deleteMemberPending = false;
        state.deleteMemberResponse = "";
      });
    // ------ END GETTING REPORTS AS PER MEMBER -------
  },
});
export const cartDetailsApi = (state) =>
  state?.bookingSlice?.cartData[0].product;
export const {
  rehydrate,
  setCity,
  clearCartData,
  resetGiftCard,
  resetUpdateBooking,
  resetDeleteMemberReponse,
} = bookingSlice.actions;
export default bookingSlice.reducer;
