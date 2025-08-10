import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import Prefix from "../../config/ApiPrefix";
import Axios from "../../config/Axios";
import { DEFAULT_CITY } from '../../shared/variables';

const initialState = {
  cumulativeCart: [],
  familyCartV2: [],

  loading: false,
  error: null,
}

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
}

const getToken = () => {
  let user = "";
  try {
    user = JSON.parse(localStorage.getItem("user"))
  } catch {
    user = ""
  }
  const token = user && user.token;
  return token
}

const cumulativeCartSetter = (state, action) => {
  let packDetails = action?.payload?.package ?? {}
  let type = action?.payload?.type ?? "add"
  if (type === "add") {
    let newPackageObj = {
      product: {
        id: packDetails.id,
        package: {
          id: packDetails.id,
          name: packDetails.name,
          package_price: packDetails.package_price,
          offer_price: 399.0,
          package_city_prices: { ...packDetails.package_city_prices },
          parameter: packDetails.parameter,
          description: packDetails.description,
          is_addon: packDetails.is_addon,
          addon_price: packDetails.addon_price,
          // "org_type": "homedx",
          // "package_center_prices": null,
          // package_center_address_prices: packDetails.package_center_address_prices,
          // available: true,
          min_booking_amount_for_phlebo: packDetails.min_booking_amount_for_phlebo,
          phlebo_cost: packDetails.phlebo_cost,
          slug: packDetails.slug,
          lpslug: packDetails.lpslug,
          no_patients: packDetails.no_patients
        }
      },
      member: [],
    }
    state.cumulativeCart = [newPackageObj, ...state.cumulativeCart]
  }
  else if (type === "remove") {
    let filteredCumulativeCart = state.cumulativeCart.filter((item) => item.product.id !== action?.payload?.cartId)
    setCumulativeCart([...filteredCumulativeCart]);
  }
}

// -------------ADD SINGLE PACKAGE TO CART-----------------
export const addPackageToCart = createAsyncThunk(
  "cartSlice/addPackageToCart",
  async (data, thunkAPI) => {
    // ----------IF LOGGED IN----------
    const token = getToken()

    if (token) {
      const config = {
        headers: {
          method: "POST",
          headers: {
            Authorization: `Token ${token}`,
            "Content-Type": "application/json",
          },
        },
        data: { package: data?.package?.id },
      }
      try {
        const res = await Axios.get(`${Prefix.api}/cart/`, config)
        thunkAPI.dispatch(getFamilyCartV2({ token: token, city: getCurrentCity() }))
        return res.data;
      } catch (error) {
        return error
      }
    }
    //---------END IF LOGGED IN--------------
    else {
      thunkAPI.dispatch(setCumulativeCart(data))
    }
  }
);
// -------------END ADD SINGLE PACKAGE TO CART-----------------


// -------------ADD MULTIPLE PACKAGES TO CART-----------------
export const addPackagesToCart = createAsyncThunk(
  "cartSlice/addPackagesToCart",
  async (data, thunkAPI) => {

    const token = getToken()

    const config = {
      method: "POST",
      headers: {
        Authorization: `Token ${token}`,
        "Content-Type": "application/json",
      },
      data: {
        packages: data.packageIds
      }
    };

    try {
      const res = await Axios.get(`${Prefix.api}/cart/multiple/`, config)
      thunkAPI.dispatch(getFamilyCartV2({ token: token, city: getCurrentCity() }))
      return res.data;
    } catch (error) {
      return error
    }
  }
);
// -------------END ADD MULTIPLE PACKAGE TO CART-----------------

export const removePackageFromCart = createAsyncThunk(
  "cartSlice/removePackageFromCart",
  async (data, thunkAPI) => {

    const token = getToken()

    if (token) {
      const config = {
        method: "DELETE",
        headers: {
          Authorization: `Token ${token}`,
          "Content-Type": "application/json",
        },
      };

      try {
        const res = await Axios.get(`${Prefix.api}/cart/${data.cartId}/`, config)
        thunkAPI.dispatch(getFamilyCartV2({ token: token, city: getCurrentCity() }))
        return res.data;
      } catch (error) {
        return error
      }
    } else {
      thunkAPI.dispatch(setCumulativeCart({ type: "remove", cartId: data.cartId }))
    }
  }
);

export const addMemberToPackage = createAsyncThunk(
  "cartSlice/addMemberToPackage",
  async (data, thunkAPI) => {

  }
);

export const removeMemberFromPackage = createAsyncThunk(
  "cartSlice/removeMemberFromPackage",
  async (data, thunkAPI) => {

  }
);

export const getFamilyCartV2 = createAsyncThunk(
  "cartSlice/getFamilyCartV2",
  async (data, thunkAPI) => {
    const config = {
      headers: {
        Authorization: `Token ${data?.token}`,
      },
      params: {
        city: getCurrentCity(data.city)
      }
    };

    try {
      const res = await Axios.get(`${Prefix.api}/cart/family-cart-list-v2/`, config)
      return res.data;
    } catch (error) {
      return error
    }
  }
);

export const getCollectionSlots = createAsyncThunk(
  "cartSlice/getCollectionSlots",
  async (data, thunkAPI) => {

  }
);

export const userSlice = createSlice({
  name: "cartSlice",
  initialState,
  reducers: {
    setCumulativeCart: cumulativeCartSetter
  },
  extraReducers: (builder) => {
    builder
      // CASES FOR CITYLIST
      .addCase(getFamilyCartV2.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.familyCartV2 = [];
      })
      .addCase(getFamilyCartV2.fulfilled, (state, action) => {
        state.loading = false;
        state.familyCartV2 = action.payload;
        state.cumulativeCart = action.payload;
      })
      .addCase(getFamilyCartV2.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error || action.payload;
      })
    // END CASES FOR CITYLIST
  }
})
export const { setCumulativeCart } = action.reducers
export const selectFamilyCartV2 = (state) => state.cart.familyCartV2;
export const selectCumulativeCart = (state) => state.cart.cumulativeCart;
export default userSlice.reducer;