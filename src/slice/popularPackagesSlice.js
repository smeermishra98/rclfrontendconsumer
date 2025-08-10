import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import Prefix from "../../config/ApiPrefix";
import Axios from "../../config/Axios";

const initialState = {
  packagesDetails: {},
  loading: false,
  error: null,

}

export const getPackagesDetails = createAsyncThunk(
  "popularPackages/getPackagesDetails",
  async ({ packageNameArr, city }, thunkAPI) => {
    let res = {}
    if (packageNameArr?.length && city) {
      const results = await Promise.allSettled(packageNameArr.map(async (packName) => {
        const { data } = await Axios.get(`${Prefix.api}/package/data_web/${packName}/?city=${city}`)
        return (
          data
        )
      }))
      // .then((results) => {

      //   results.forEach((result, index) => {
      //     res[packageNameArr[index]] = {};
      //     res[packageNameArr[index]].package_price = result?.value?.data?.package_price;
      //     res[packageNameArr[index]].offer_price = result?.value?.data?.offer_price;
      //     res[packageNameArr[index]].package_city_prices = result?.value?.data?.package_city_prices;
      //   })
      // })
      results.forEach((result, index) => {
        res[packageNameArr[index]] = {};
        res[packageNameArr[index]].package_price = result?.value?.package_price;
        res[packageNameArr[index]].offer_price = result?.value?.offer_price;
        res[packageNameArr[index]].package_city_prices = result?.value?.package_city_prices;
      })
    }
    return { res: res, packageNameArr: packageNameArr, city: city };
  }
)





export const popularPackages = createSlice({
  name: "popularPackages",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      //  CASES FOR PACKAGE LIST
      // .addCase(getPackagesDetails.pending, (state) => {
      //   state.loading = true;
      //   // state.packagesDetails =  {...state.packagesDetails};
      //   state.error = null;
      // })
      .addCase(getPackagesDetails.fulfilled, (state, action) => {
        state.loading = false;

        let packageNameArr = action.payload.packageNameArr;
        let city = action.payload.city
        const results = action.payload.res;
        let newPackagesDetails = { ...state.packagesDetails }
        packageNameArr.forEach((packName, index) => {
          const resNew = { ...results }
          if (!newPackagesDetails[packName]) {
            newPackagesDetails[packName] = {};
          }
          newPackagesDetails[packName][city] = results[packName]
        })
        state.packagesDetails = newPackagesDetails;
        state.error = null;
      })
      .addCase(getPackagesDetails.rejected, (state, action) => {
        state.loading = false;
        // state.packagesDetails = {...state.packagesDetails};
        state.error = action?.error || action.payload.data;
      })
  }
})

export default popularPackages.reducer;