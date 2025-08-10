import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { PrefixApi } from "./PrefixApi";

const initialState = {
  pending: false,
  loading: false,
  error: false,
  redCashDetails : {},
  bookingDetails: {}
};


export const getbookingDetails = createAsyncThunk(
    "getbookingDetails",
    async (data, thunkAPI) => {
      const header = {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "authorization": `Token ${data.token}`
        }
      };
      const response = await fetch(`${PrefixApi}booking/customer_booking/`, header);
  
      return await response.json();
    }
  );

  export const getRedCashDetail = createAsyncThunk(
    "getredcash",
    async (data, thunkAPI) => {
      const header = {
        method: "GET",
        headers: {
          "Authorization": `Token ${data.token}`
        }
      };
      const response = await fetch(`${PrefixApi}coupon/redcash/`, header);
  
      return await response.json();
    }
  );

// export const getTopPackages = createAsyncThunk(
//   "topPackages",
//   async (thunkAPI) => {
//     const response = await fetch(
//       "https://apidev.redcliffelabs.com/api/v1/package/data_web/?page=1&city=Noida"
//     );
//     return await response.json();
//   }
// );
// export const getTestimonials = createAsyncThunk(
//   "testimonials",
//   async (thunkAPI) => {
//     const response = await fetch(
//       "https://apidev.redcliffelabs.com/api/v1/blog/testimonials/"
//     );
//     return await response.json();
//   }
// );
// export const getBlogs = createAsyncThunk("blogs", async (thunkAPI) => {
//   const response = await fetch(
//     "https://apidev.redcliffelabs.com/api/v1/blog/blog_card/"
//   );
//   return await response.json();
// });

// export const directReport = createAsyncThunk("directReport", async (data,thunkAPI) => {
//   const response = await fetch(
//     `${PrefixApi}booking/direct_report/${data.reportslug}/`
//   );
//   return await response.json();
// });

const DashboardSlice = createSlice({
  name: "citiesFetch",
  initialState,
  reducers: {
    rehydrate(state, action) {
    //   state.cities = action.payload.cities;
    //   state.cityOnTopNav = action.payload;
    },
    setCity(state, action) {
    //   state.cityOnTopNav = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getbookingDetails.pending, (state) => {
        state.pending = true;
      })
      .addCase(getbookingDetails.fulfilled, (state, action) => {
        state.bookingDetails = action.payload.results;
      })
      .addCase(getbookingDetails.rejected, (state) => {
        state.pending = false;
        state.error = true;
      }).addCase(getRedCashDetail.fulfilled, (state, action) => {
        state.redCashDetails = action?.payload?.results;
      })
  },
});


export const { rehydrate, setCity } = DashboardSlice.actions;
export const selectRedcashDetails = (state) => state?.DashboardSlice?.redCashDetails;
export default DashboardSlice.reducer;
