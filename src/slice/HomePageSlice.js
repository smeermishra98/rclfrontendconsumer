import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { PrefixApi } from "./PrefixApi";
import { Hash256 } from "../../common/utils";
const initialState = {
  pending: false,
  loading: false,
  error: false,
  cities: [],
  topPackages: [],
  testimonials: [],
  blogs: [],
  newsLetter: "",
};

export const getCityData = createAsyncThunk("citiesFetch", async (thunkAPI) => {
  const response = await fetch(
    `${PrefixApi}core/displaycities/?is_display_web=true`
  );
  return await response.json();
});

export const getTopPackages = createAsyncThunk(
  "topPackages",
  async (city, thunkAPI) => {
    const response = await fetch(
      `${PrefixApi}package/data_web/?page=1&city=${city}`
    );
    return await response.json();
  }
);
export const getTestimonials = createAsyncThunk(
  "testimonials",
  async (thunkAPI) => {
    const response = await fetch(`${PrefixApi}blog/testimonials/`);
    return await response.json();
  }
);
export const getBlogs = createAsyncThunk("blogs", async (thunkAPI) => {
  const response = await fetch(`${PrefixApi}blog/blog_card/`);
  return await response.json();
});

export const directReport = createAsyncThunk(
  "directReport",
  async (data, thunkAPI) => {
    const response = await fetch(
      `${PrefixApi}booking/direct_report/${data.reportslug}/`
    );
    return await response.json();
  }
);

export const subscribeNewsletter = createAsyncThunk(
  "subscribeNewsletter",
  async (data, thunkAPI) => {
    const header = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data.body),
    };
    const response = await fetch(
      `${PrefixApi}blog/news_letter/create/`,
      header
    );
    return await response.json();
  }
);

export const generateLead = createAsyncThunk(
  "generateLead",
  async (data, thunkAPI) => {
    const header = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data.body),
    };

    const response = await fetch(
      `${process.env.GENERATE_LEAD}generate-lead-by-user/`,
      header
    );
    window.dataLayer = window.dataLayer || [];

    await Hash256(data?.body?.phone_no).then((hash) =>
      window.dataLayer.push({ event: "ei_form_submit", ph256: `${hash}` })
    );
    return await response.json();
  }
);

const homepageSlice = createSlice({
  name: "citiesFetch",
  initialState,
  reducers: {
    rehydrate(state, action) {
      state.cities = action.payload.cities;
    },
    setCity(state, action) {
      state.cityOnTopNav = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCityData.pending, (state) => {
        state.pending = true;
      })
      .addCase(getCityData.fulfilled, (state, action) => {
        state.cities = action.payload;
      })
      .addCase(getTopPackages.fulfilled, (state, action) => {
        state.topPackages = action.payload.results;
      })
      .addCase(getCityData.rejected, (state) => {
        state.pending = false;
        state.error = true;
      })
      .addCase(getTestimonials.fulfilled, (state, action) => {
        state.testimonials = action.payload.results;
      })
      .addCase(getBlogs.fulfilled, (state, action) => {
        state.blogs = action.payload.results;
      });
  },
});

export const selectTopPackages = (state) => state?.homepageSlice?.topPackages;
export const { rehydrate, setCity } = homepageSlice.actions;
export default homepageSlice.reducer;
