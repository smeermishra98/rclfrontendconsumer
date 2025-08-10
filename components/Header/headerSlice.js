import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import Axios from "../../config/Axios";
import Prefix from "../../config/ApiPrefix";
import { FetchHeader } from '../../common/utils';
import {PrefixApiBeta} from "../../src/slice/PrefixApi"

const initialState = {
  allPackDetail: null,
  cartDetails: null,
  feedbackStatus: null,
  emptyCart: null,
  location: null,
  familyCartList: null,

  loading: false,
  error: null,
  topPacks: null,
  topTests: null
}

export const addToCart = createAsyncThunk(
  "header/addToCart",
  async (body, thunkAPI) => {
    let res = {}
    res = await Axios.post(
      `${Prefix.api}/cart/`,
      body,
      FetchHeader()
    );
    return res.data;
  }
)
export const getAllPackageList = createAsyncThunk(
  "header/getAllPackages",
  async ({ packageName = "", city = "", page="" }, thunkAPI) => {
    let res = {}
    if (packageName && city && page) {
      res = await Axios.get(
        `${Prefix.api}/package/data_web/?search=${packageName}&city=${city}&page=${page ? page : 1}`
      );
    } else {
      res = await Axios.get(
        `${Prefix.api}/package/data_web/?search=${packageName}`
      );
    }
    return res.data;
  }
)

export const getDisplayPackages = createAsyncThunk(
  "getDisplayPackages",
  async (data, thunkAPI) => {
    let res = {}
    res = await Axios.get(
      `${PrefixApiBeta}core/packages/data?beta=true&is_premium=true&page=1&city=${data?.city ?? ""}&package_or_test=package`
    );
    return res.data;
  }
)
export const getDisplayTests = createAsyncThunk(
  "getDisplayTests",
  async (data, thunkAPI) => {
    let res = {}
    res = await Axios.get(
      `${PrefixApiBeta}core/packages/data?beta=true&page=1&city=${data?.city ?? ""}&package_or_test=test`
    );
    return res.data;
  }
)

export const getCartDetails = createAsyncThunk(
  "getCartDetails",
  async (data, thunkAPI) => {
    const userDetails = JSON.parse(localStorage.getItem('user'))
    const token = userDetails && userDetails?.token
    const config = {
      'Content-Type': 'application/json',
      Authorization: `Token ${token}`,
    }
    let res = {}

    if (data.cityname && data.center) {
      res = await Axios.get(
        `${Prefix.api}/cart/?city=${data.cityname}&center_address=${data.center}`,
        config
      );
    }
    else if (data.cityname && !data.center) {
      res = await Axios.get(
        `${Prefix.api}/cart/?city=${data.cityname}`,
        config
      );
    }
    else if (!data.cityname && data.center) {
      res = await Axios.get(
        `${Prefix.api}/cart/?center_address=${data.center}`,
        config
      );
    }
    else {
      res = await Axios.get(
        `${Prefix.api}/cart/`,
        config
      );
    }
    return res.data;
  }
)

export const addFeedback = createAsyncThunk(
  "header/addFeedback",
  async (body, thunkAPI) => {
    let res = {}
    res = await Axios.post(
      `${Prefix.api}/blog/feedback/create/`,
      body
    );
    return res.data;
  }
)
export const emptyCart = createAsyncThunk(
  "header/emptyCart",
  async ({ token = "", successCd = "" }, thunkAPI) => {
    let res = undefined
    const config = {
      headers: {
        Authorization: `Token ${token}`,
      },
    };
    res = await Axios.delete(`${Prefix.api}/cart/`, config);
    return res.data;
  }
)

export const getCurrentLocation = createAsyncThunk(
  "header/getCurrentLocation",
  async (thunkAPI) => {
    let res = undefined
    res = await Axios.get(
      `https://geolocation-db.com/json/d802faa0-10bd-11ec-b2fe-47a0872c6708`
    );
    return res.data;
  }
)

export const getFamilyCartListAction = createAsyncThunk(
  "header/getFamilyCartListAction",
  async (token, thunkAPI) => {
    let res = undefined
    const config = {
      headers: {
        Authorization: `Token ${token}`,
      },
    };
    res = await Axios.get(
      `${Prefix.api}/cart/family-cart-list/`,
      config
    );
    return res.data;
  }
)

export const headerSlice = createSlice({
  name: "header",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      //  CASES FOR PACKAGE LIST
      .addCase(addToCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
        state.error = null;
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false;
        state.cart = null;
        state.error = action.payload;
      })
      //  CASES FOR PACKAGE LIST
      .addCase(getAllPackageList.pending, (state) => {
        state.loading = true;
        // state.allPackDetail = null;
        state.error = null;
      })
      .addCase(getAllPackageList.fulfilled, (state, action) => {
        state.loading = false;
        state.allPackDetail = action.payload;
        state.error = null;
      })
      .addCase(getAllPackageList.rejected, (state, action) => {
        state.loading = false;
        state.allPackDetail = null;
        state.error = action.payload;
      })
      .addCase(getDisplayPackages.fulfilled, (state, action) => {
        state.topPacks = action.payload;
      })
      .addCase(getDisplayTests.fulfilled, (state, action) => {
        state.topTests = action.payload;
      })
      // END CASES FOR PACKAGE LIST

      // CASES FOR CART DETAILS
      .addCase(getCartDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.cartDetails = null;
      })
      .addCase(getCartDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.cartDetails = action.payload;
        state.error = null;
      })
      .addCase(getCartDetails.rejected, (state, action) => {
        state.loading = false;
        state.cartDetails = null;
        state.error = action.payload;
      })
      // END CASES FOR CART DETAILS

      // CASES FOR FEEDBACK
      .addCase(addFeedback.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.feedbackStatus = null;
      })
      .addCase(addFeedback.fulfilled, (state, action) => {
        state.loading = false;
        state.feedbackStatus = action.payload;
        state.error = null;
      })
      .addCase(addFeedback.rejected, (state, action) => {
        state.loading = false;
        state.feedbackStatus = null;
        state.error = action.payload;
      })
      // END CASES FOR FEEDBACK

      // CASES FOR EMPTY CART
      .addCase(emptyCart.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.emptyCart = null;
      })
      .addCase(emptyCart.fulfilled, (state, action) => {
        state.loading = false;
        state.emptyCart = action.payload;
        state.error = null;
      })
      .addCase(emptyCart.rejected, (state, action) => {
        state.loading = false;
        state.emptyCart = null;
        state.error = action.payload;
      })
      // END CASES FOR EMPTY CART

      // CASES FOR CURRENT LOCATION
      .addCase(getCurrentLocation.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.location = null;
      })
      .addCase(getCurrentLocation.fulfilled, (state, action) => {
        state.loading = false;
        state.location = action.payload;
        state.error = null;
      })
      .addCase(getCurrentLocation.rejected, (state, action) => {
        state.loading = false;
        state.location = null;
        state.error = action.payload;
      })
      // END CASES FOR CURRENT LOCATION

      // CASES FOR FAMILY CART
      .addCase(getFamilyCartListAction.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.familyCartList = null;
      })
      .addCase(getFamilyCartListAction.fulfilled, (state, action) => {
        state.loading = false;
        state.familyCartList = action.payload;
        state.error = null;
      })
      .addCase(getFamilyCartListAction.rejected, (state, action) => {
        state.loading = false;
        state.familyCartList = null;
        state.error = action.payload;
      })
    // END CASES FOR FAMILY CART
  }
})

export default headerSlice.reducer;