import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import Prefix from "../../config/ApiPrefix";
import Axios from "../../config/Axios";

const initialState = {
  members: null,
  membersHome: null,
  addedMember: null,
  memberLoading: false,
  memberLoadingHome: false,
  deleteMemberResponse: null,

  addresses: null,
  selectedAddress: null,
  // addedAddress: null,
  addressLoading: false,

  geofenceArea: null,
  // geofenceAbort: new AbortController(),
  geofenceLoading: false,

  VIP_Status: false,
  VIP_Discount: 10,
  VIP_DiscountType: "percentage",
  VIP_Bookings: 0,

  loading: false,
  error: null,

  individualMember: null,
  individualMemberLoading: true,

  addressAdded: false
};

const getCurrentCity = (city) => {
  // IN CASE CITY IS NOT PASSED
  let newCity = city;
  if (!city) {
    try {
      newCity = JSON.parse(localStorage.getItem("city"));
    } catch {
      newCity = DEFAULT_CITY.name;
    }
  }
  return newCity;
};

const getToken = () => {
  let user = "";
  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch {
    user = "";
  }
  const token = user && user.token;
  return token;
};

export const getMembers = createAsyncThunk(
  "userSlice/getMembers",
  async (_data, thunkAPI) => {
    const token = thunkAPI.getState()?.loginPageSlice?.userDetails?.user?.token;

    if (token) {
      const config = {
        headers: {
          Authorization: `Token ${token}`,
        },
      };
      try {
        const res = await Axios.get(
          `${Prefix.api}/cart/family-member/`,
          config
        );
        return res.data;
      } catch (error) {
        throw error;
      }
    }
  }
);
export const getMembersHome = createAsyncThunk(
  "userSlice/getMembersHome",
  async (_data, thunkAPI) => {
    const token = thunkAPI.getState()?.loginPageSlice?.userDetails?.user?.token;

    if (token) {
      const config = {
        headers: {
          Authorization: `Token ${token}`,
        },
      };
      try {
        const res = await Axios.get(
          `${Prefix.api}/cart/family-member/?report_in_days=180`,
          config
        );
        return res.data;
      } catch (error) {
        throw error;
      }
    }
  }
);

export const membersToMerge = createAsyncThunk(
  "userSlice/mergeMember",
  async (data, thunkAPI) => {
    const token = thunkAPI.getState()?.loginPageSlice?.userDetails?.user?.token;
    if (token) {
      const config = {
        method: "post",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        data: { ...data.body },
      };
      try {
        const res = await Axios.request(
          `${Prefix.api}/cart/add-member/`,
          config
        );

        return modifiedRes;
      } catch (error) {
        throw error;
      }
    }
  }
);

export const addMember = createAsyncThunk(
  "userSlice/addMember",
  async (data, thunkAPI) => {
    const token = thunkAPI.getState()?.loginPageSlice?.userDetails?.user?.token;
    if (token) {
      const config = {
        method: "post",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        data: { ...data.body },
      };
      try {
        const res = await Axios.request(
          `${Prefix.api}/cart/add-member/`,
          config
        );
        // thunkAPI.dispatch(getMembers());

        let modifiedRes = { ...res?.data[0] };
        // if (data.productId) {
        //   let memberId = res?.data?.length && res?.data[0]?.id
        //   if (memberId) {
        //     modifiedRes.mapMemberToPackage = {
        //       productId: data.productId,
        //       memberId: memberId,
        //     }
        //   }
        // }
        return modifiedRes;
      } catch (error) {
        throw error;
      }
    }
  }
);

export const getIndividualMember = createAsyncThunk(
  "userSlcie/getIndividualMember",
  async (info, { rejectWithValue }) => {
    try {
      const { token, memberId } = info;
      const { data } = await Axios.get(
        `${Prefix.api}/cart/family-member/${memberId}/`,
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );
      return data;
    } catch (err) {
      rejectWithValue(err?.message);
      // throw new Error(err?.response?.data?.errors ?? err?.message);
    }
  }
);

export const updateMember = createAsyncThunk(
  "userSlice/updateMember",
  async (data, _thunkAPI) => {
    const token = getToken();
    if (token && data.id) {
      const config = {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        data: { ...data.body },
      };
      try {
        const res = await Axios.request(
          `${Prefix.api}/cart/edit-member/${data.id}/`,
          config
        );
        // hitting the individual member api to update the UI with the latest information
        // thunkAPI.dispatch(getIndividualMember({ memberId: data.id, token }));
        // thunkAPI.dispatch(getMembers());
        return res.data;
      } catch (error) {
        throw error;
      }
    }
  }
);

export const deleteMember = createAsyncThunk(
  "userSlice/deleteMember",
  async (data, thunkAPI) => {
    const token = thunkAPI.getState()?.loginPageSlice?.userDetails?.user?.token;
    if (token && data?.id) {
      const config = {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        data: { ...data.body },
      };

      try {
        const res = await Axios.request(
          `${Prefix.api}/cart/delete-member/${data.id}/`,
          config
        );

        // thunkAPI.dispatch(getMembers());
        return { data: res.data, memberId: data?.id };
      } catch (error) {
        throw error;
      }
    }
  }
);

export const getAddresses = createAsyncThunk(
  "userSlice/getAddresses",
  async (_data, thunkAPI) => {
    const token = thunkAPI.getState()?.loginPageSlice?.userDetails?.user?.token;
    if (token) {
      const config = {
        headers: {
          Authorization: `Token ${token}`,
        },
      };
      try {
        const res = await Axios.get(`${Prefix.api}/auth/address/`, config);
        if (res.data?.results?.length) {
          return res.data.results;
        } else {
          return [];
        }
      } catch (error) {
        throw error;
      }
    }
  }
);

export const addAddress = createAsyncThunk(
  "userSlice/addAddress",
  async (data, thunkAPI) => {
    const token = thunkAPI.getState()?.loginPageSlice?.userDetails?.user?.token;
    if (token) {
      const config = {
        method: "post",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        data: { ...data.body },
      };
      try {
        const res = await Axios.request(`${Prefix.api}/auth/address/`, config);
        return res.data;
      } catch (error) {
        throw error;
      }
    }
  }
);

export const updateAddress = createAsyncThunk(
  "userSlice/updateAddress",
  async (data, _thunkAPI) => {
    const token = getToken();
    if (token && data?.id) {
      const config = {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        data: { ...data.body },
      };
      try {
        const res = await Axios.request(
          `${Prefix.api}/auth/address/${data.id}/`,
          config
        );
        return res.data;
      } catch (error) {
        throw error;
      }
    }
  }
);

export const deleteAddress = createAsyncThunk(
  "userSlice/deleteAddress",
  async (data, thunkAPI) => {
    const token = thunkAPI.getState()?.loginPageSlice?.userDetails?.user?.token;
    if (token && data?.addressId) {
      const config = {
        method: "put",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        data: { is_active: false },
      };
      try {
        const res = await Axios.request(
          `${Prefix.api}/auth/address/${data?.addressId}/`,
          config
        );
        return res.data;
      } catch (error) {
        throw error;
      }
    }
  }
);

export const getGeofenceArea = createAsyncThunk(
  "userSlice/getGeofenceArea",
  async (data, _thunkAPI) => {
    if (data?.eloc) {
      const config = {
        params: {
          eloc: data.eloc,
        },
        timeout: 15000,
      };
      try {
        const res = await Axios.get(
          `${Prefix.api}/booking/checking-geofence-area-mapmyindia_2/`,
          config
        );
        return res.data;
      } catch (error) {
        // console.log("error", error.name, error.message)
        throw new Error(error?.response?.data?.errors ?? error?.message);
      }
    }
  }
);

export const getGeofenceAreaLatLng = createAsyncThunk(
  "userSlice/getGeofenceAreaLatLng",
  async (data, _thunkAPI) => {
    if (data?.lat && data?.lng) {
      const config = {
        params: {
          latitude: data.lat,
          longitude: data.lng,
        },
        timeout: 15000,
      };
      try {
        const res = await Axios.get(
          `${Prefix.api}/booking/checking-geofence-area-lat-long/`,
          config
        );
        return res.data;
      } catch (error) {
        // console.log("error", error.name, error.message)
        throw new Error(error?.response?.data?.errors ?? error?.message);
      }
    }
  }
);

export const userSlice = createSlice({
  name: "userSlice",
  initialState,
  reducers: {
    resetAddedMember: (state, _action) => {
      state.addedMember = null;
    },
    resetDeleteMemberResponse: (state) => {
      state.deleteMemberResponse = null;
    },
    setSelectedAddress(state, action) {
      state.selectedAddress = action.payload;
    },
    resetGeofenceArea: (state, _action) => {
      state.geofenceArea = null;
    },
    setVIP_Status: (state, action) => {
      state.VIP_Status = action.payload;
    },
    setVIP_Discount: (state, action) => {
      state.VIP_Discount = action.payload;
    },
    setVIP_DiscountType: (state, action) => {
      state.VIP_DiscountType = action.payload;
    },
    setVIP_Bookings: (state, action) => {
      state.VIP_Bookings = action.payload;
    },
    resetVIP: (state) => {
      state.VIP_Status = false;
      state.VIP_Discount = 10;
      state.VIP_DiscountType = "percentage";
      state.VIP_Bookings = 0;
    },
    resetMembers: (state) => {
      state.members = null;
    },
    resetAddress: (state) => {
      state.addresses = null;
      state.selectedAddress = null;
    },
    resetError: (state) => {
      state.error = null;
    },
    resetAddressAdded: (state) => {
      state.addressAdded = false;
    }
  },
  extraReducers: (builder) => {
    builder
      // ---------CASES FOR GETTING MEMBERS----------------
      .addCase(getMembers.pending, (state) => {
        state.memberLoading = true;
        state.error = null;
        // state.members = [];
      })
      .addCase(getMembers.fulfilled, (state, action) => {
        state.memberLoading = false;
        state.members = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(getMembers.rejected, (state, action) => {
        state.memberLoading = false;
        state.error = action.error || action.payload;
      })
      // ----------END CASES FOR GETTING MEMBERS----------------
      // ---------CASES FOR GETTING MEMBERSHOME----------------
      .addCase(getMembersHome.pending, (state) => {
        state.memberLoadingHome = true;
        state.error = null;
        // state.members = [];
      })
      .addCase(getMembersHome.fulfilled, (state, action) => {
        state.memberLoadingHome = false;
        state.membersHome = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(getMembersHome.rejected, (state, action) => {
        state.memberLoadingHome = false;
        state.error = action.error || action.payload;
      })
      // ----------END CASES FOR GETTING MEMBERS----------------

      // ---------CASES FOR ADD MEMBER----------------
      .addCase(addMember.pending, (state) => {
        state.memberLoading = true;
        state.error = null;
        state.addedMember = null;
      })
      .addCase(addMember.fulfilled, (state, action) => {
        state.memberLoading = false;
        state.addedMember = action.payload;
        if (state.members !== null) {
          if (state.members?.some((member) => { return action.payload?.id === member?.id })) {
            state.members = state.members?.map((member) => {
              if (action.payload?.id === member?.id) {
                return { ...action.payload };
              }
              return member;
            });
            state.individualMember = { ...action.payload };
          } else {
            state.members = [{ ...action.payload }, ...state.members];
          }
        }
        else {
          state.members = [{ ...action.payload }];
        }
      })
      .addCase(addMember.rejected, (state, action) => {
        state.memberLoading = false;
        state.error = action.error || action.payload;
      })
      // ----------END CASES FOR ADD MEMBER----------------

      // ---------CASES FOR UPDATE MEMBER----------------
      .addCase(updateMember.pending, (state) => {
        state.memberLoading = true;
        state.addedMember = null;
        state.error = null;
      })
      .addCase(updateMember.fulfilled, (state, action) => {
        state.memberLoading = false;
        state.addedMember = action.payload;
        state.members = state.members?.map((member) => {
          if (action.payload?.id === member?.id) {
            return { ...action.payload };
          }
          return member;
        });
        state.individualMember = { ...action.payload };
      })
      .addCase(updateMember.rejected, (state, action) => {
        state.memberLoading = false;
        state.error = action.error || action.payload;
      })
      // ----------END CASES FOR UPDATE MEMBER----------------

      // ----------CASES FOR DELETE MEMBER---------------------

      .addCase(deleteMember.pending, (state, _action) => {
        state.memberLoading = true;
        state.error = null;
        state.deleteMemberResponse = null;
      })
      .addCase(deleteMember.fulfilled, (state, action) => {
        state.memberLoading = false;
        state.deleteMemberResponse = action.payload?.data;
        state.members = state.members?.filter(
          (member) => action.payload.memberId !== member?.id
        );
      })
      .addCase(deleteMember.rejected, (state, action) => {
        state.memberLoading = false;
        state.error = action.error || action.payload;
      })
      // ----------END CASES FOR DELETE MEMBER-----------------

      // ---------CASES FOR GETTING ADDRESSES----------------
      .addCase(getAddresses.pending, (state) => {
        state.addressLoading = true;
        state.error = null;
      })
      .addCase(getAddresses.fulfilled, (state, action) => {
        state.addressLoading = false;
        let filteredAddresses = [];
        if (Array.isArray(action.payload)) {
          filteredAddresses = action.payload.filter(
            (address) =>
              address?.latitude &&
              address?.longitude &&
              address?.city?.customer_zone
          );
        }
        state.addresses = filteredAddresses;
      })
      .addCase(getAddresses.rejected, (state, action) => {
        state.addressLoading = false;
        state.error = action.error || action.payload;
      })
      // ----------END CASES FOR GETTING ADDRESSES----------------

      // ---------CASES FOR ADD ADDRESS----------------
      .addCase(addAddress.pending, (state) => {
        state.addressLoading = true;
        state.error = null;
      })
      .addCase(addAddress.fulfilled, (state, action) => {
        state.addressLoading = false;
        if (
          action.payload?.latitude &&
          action.payload?.longitude &&
          action.payload?.city?.customer_zone
        ) {
          state.addresses = [{ ...action.payload }, ...state.addresses];
          state.selectedAddress = { ...action.payload };
          // state.addedAddress = action.payload
        }
        state.addressAdded = true;
      })
      .addCase(addAddress.rejected, (state, action) => {
        state.addressLoading = false;
        state.error = action.error || action.payload;
      })
      // ----------END CASES FOR ADD ADDRESS----------------

      // ---------CASES FOR UPDATE ADDRESS----------------
      .addCase(updateAddress.pending, (state) => {
        state.addressLoading = true;
        state.error = null;
      })
      .addCase(updateAddress.fulfilled, (state, action) => {
        state.addressLoading = false;
        state.addresses = state.addresses.map((address) => {
          if (action.payload?.id === address?.id) {
            return { ...action.payload };
          }
          return address;
        });
        state.addressAdded = true;
        state.selectedAddress = action.payload;
      })
      .addCase(updateAddress.rejected, (state, action) => {
        state.addressLoading = false;
        state.error = action.error || action.payload;
      })
      // ----------END CASES FOR UPDATE ADDRESS----------------

      // ---------CASES FOR DELETE ADDRESS----------------
      .addCase(deleteAddress.pending, (state) => {
        state.addressLoading = true;
        state.error = null;
      })
      .addCase(deleteAddress.fulfilled, (state, action) => {
        state.addressLoading = false;
        state.addresses = state.addresses.filter(
          (address) => address?.id !== action.payload?.id
        );
        if (state.selectedAddress?.id === action.payload?.id)
          state.selectedAddress = null;
      })
      .addCase(deleteAddress.rejected, (state, action) => {
        state.addressLoading = false;
        state.error = action.error || action.payload;
      })
      // ----------END CASES FOR DELETE ADDRESS----------------

      // ---------CASES FOR GEO-FENCE AREA----------------
      .addCase(getGeofenceArea.pending, (state) => {
        state.geofenceLoading = true;
        state.error = null;
        state.geofenceArea = null;
      })
      .addCase(getGeofenceArea.fulfilled, (state, action) => {
        state.geofenceLoading = false;
        state.geofenceArea = action.payload;
      })
      .addCase(getGeofenceArea.rejected, (state, action) => {
        state.geofenceLoading = false;
        state.error = action.error || action.payload;
      })
      // ----------END CASES FOR GEO-FENCE AREA----------------

      // ---------CASES FOR GEO-FENCE AREA LAT LNG----------------
      .addCase(getGeofenceAreaLatLng.pending, (state) => {
        state.geofenceLoading = true;
        state.error = null;
        state.geofenceArea = null;
      })
      .addCase(getGeofenceAreaLatLng.fulfilled, (state, action) => {
        state.geofenceLoading = false;
        state.geofenceArea = action.payload;
      })
      .addCase(getGeofenceAreaLatLng.rejected, (state, action) => {
        state.geofenceLoading = false;
        state.error = action.error || action.payload;
      })
      // ----------END CASES FOR GEO-FENCE AREA LAT LNG----------------

      // ----- GETTING INDIVIDUAL MEMBER DATA -----------
      .addCase(getIndividualMember.pending, (state) => {
        state.individualMemberLoading = true;
      })
      .addCase(getIndividualMember.fulfilled, (state, action) => {
        state.individualMemberLoading = false;
        state.individualMember = action.payload;
      })
      .addCase(getIndividualMember.rejected, (state, action) => {
        state.individualMemberLoading = false;
        state.individualMember = action.payload;
      });
  },
});

export const {
  resetAddedMember,
  resetDeleteMemberResponse,
  setSelectedAddress,
  resetGeofenceArea,
  setVIP_Status,
  setVIP_Discount,
  setVIP_DiscountType,
  setVIP_Bookings,
  resetVIP,
  resetMembers,
  resetAddress,
  resetError,
  setMembersToMerge,
  resetAddressAdded
} = userSlice.actions;
export const selectMembers = (state) => state.user.members;
export const selectAddedMember = (state) => state.user.addedMember;
export const selectMemberLoading = (state) => state.user.memberLoading;
export const selectAddresses = (state) => state.user.addresses;
export const selectSelectedAddress = (state) => state.user.selectedAddress;
export const selectAddressLoading = (state) => state.user.addressLoading;
export const selectGeofenceArea = (state) => state.user.geofenceArea;
export const selectGeofenceLoading = (state) => state.user.geofenceLoading;
export const selectUserError = (state) => state.user.error;
export const getVIP = (state) => state?.user;
export const getVIP_Status = (state) => state?.user?.VIP_Status;
export const getVIP_Discount = (state) => state?.user?.VIP_Discount;
export const getVIP_DiscountType = (state) => state?.user?.VIP_DiscountType;
export const getVIP_Bookings = (state) => state?.user?.VIP_Bookings;
export const selectDeleteMemberResponse = (state) =>
  state?.user?.deleteMemberResponse;
export default userSlice.reducer;
