import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  whychooseData: "",
};

export const getWhyChooseData = createAsyncThunk(
  "getWhyChooseData",
  async (thunkAPI) => {
    const options = {
      method: "GET",
      headers: {
        Authorization: `bearer ${process.env.CMS_TOKEN_BC}`,
        "Content-Type": "application/json",
      },
    };
    const response = await fetch(
      `${process.env.CMS_URL}/api/usp-datas`,
      options
    );
    return await response.json();
  }
);

const cmsDataSlice = createSlice({
  name: "cmsData",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getWhyChooseData.fulfilled, (state, action) => {
      state.whychooseData = action.payload;
    });
  },
});

export default cmsDataSlice.reducer;
