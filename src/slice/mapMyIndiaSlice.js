import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import Axios from "../../config/Axios";
import Prefix from "../../config/ApiPrefix";

const initialState = {
  MMIToken: "",
  MMISuggestedLocations: [],
  scriptsLoaded: { map: false, plugins: false },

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

export const getMMIToken = createAsyncThunk(
  "mapMyIndiaSlice/getMMIToken",
  async (data, thunkAPI) => {
    const token = thunkAPI.getState()?.loginPageSlice?.userDetails?.user?.token;
    if (token) {
      const config = {
        headers: {
          Authorization: `Token ${token}`,
        },
      };
      try {
        let res = await Axios.get(`${Prefix.api}/panel/mapmyindia-auth-token/`, config)
        return res?.data?.accesstoken;
      } catch (error) {
        throw error
      }
    }
  }
);

export const getMMITokenNoAuth = createAsyncThunk(
  "mapMyIndiaSlice/getMMITokenNoAuth",
  async (data, thunkAPI) => {
    try {
      let res = await Axios.get(`${Prefix.api}/panel/open-mapmyindia-auth-token/?token=b4485893643d8fdd10577e77cff3c860`)
      return res?.data?.accesstoken;
    } catch (error) {
      throw error
    }
  }
);


export const getMMISuggestedLocations = createAsyncThunk(
  "mapMyIndiaSlice/getMMISuggestedLocations",
  async (data) => {
    if (data?.searchText && data?.MMIToken) {
      try {
        let res = await Axios.get(`https://atlas.mapmyindia.com/api/places/search/json?query=${data.searchText}&access_token=${data.MMIToken}${data?.location ? "&location=" + data.location : ""}&tokenizeAddress=true`) //&pod=VLG,SSLC,SLC,LC,CITY
        return res?.data?.suggestedLocations;
      } catch (error) {
        throw error
      }
    }
  }
);

export const mapMyIndiaSlice = createSlice({
  name: "mapMyIndiaSlice",
  initialState,
  reducers: {
    setScriptsLoaded: (state, action) => {
      state.scriptsLoaded = { ...state.scriptsLoaded, ...action.payload }
    },
    resetMMISuggestedLocations: (state, action) => {
      state.MMISuggestedLocations = []
    }
  },
  extraReducers: (builder) => {
    builder
      // ---------------CASES FOR GET MMI TOKEN-----------------
      .addCase(getMMIToken.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.MMIToken = "";
      })
      .addCase(getMMIToken.fulfilled, (state, action) => {
        state.loading = false;
        state.MMIToken = action.payload
      })
      .addCase(getMMIToken.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error || action.payload;
      })
      // ---------------END CASES FOR GET MMI TOKEN-----------------


      // ---------------CASES FOR GET MMI TOKEN-----------------
      .addCase(getMMITokenNoAuth.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.MMIToken = "";
      })
      .addCase(getMMITokenNoAuth.fulfilled, (state, action) => {
        state.loading = false;
        state.MMIToken = action.payload
      })
      .addCase(getMMITokenNoAuth.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error || action.payload;
      })
      // ---------------END CASES FOR GET MMI TOKEN-----------------

      .addCase(getMMISuggestedLocations.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.MMISuggestedLocations = [];
      })
      .addCase(getMMISuggestedLocations.fulfilled, (state, action) => {
        state.loading = false;
        state.MMISuggestedLocations = Array.isArray(action.payload) ? action.payload : []
      })
      .addCase(getMMISuggestedLocations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error || action.payload;
      })
  }
})

export const { setScriptsLoaded, resetMMISuggestedLocations } = mapMyIndiaSlice.actions;
export const selectMMIToken = (state) => state.mapMyIndia.MMIToken;
export const selectMMISuggestedLocations = (state) => state.mapMyIndia.MMISuggestedLocations;
export const selectScriptsLoaded = (state) => state.mapMyIndia.scriptsLoaded;
export const selectMMILoading = (state) => state.mapMyIndia.loading;

export default mapMyIndiaSlice.reducer;