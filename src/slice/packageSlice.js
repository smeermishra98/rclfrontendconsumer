import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { PrefixApi, PrefixApiBeta, PrefixSearch } from "./PrefixApi";

const initialState = {
  packageDetails: {},
  packageParams: [],
  pending: false,
  loading: false,
  error: false,
  cities: [],
  packageName: "",
  packageHtmData: [],
  LppackageHtmData: [],
  packageList: [],
  allTags: [],
  allbodyParts: [],
  allCategory: [],
  packageLoading: false,
  searchPackages: {},
  searchPackagesForTest: {},
  searchPackagesForPackage: {},
  searchPackagesLoading: false,
  recommendedPackages: {},
  recommendedPackagesLoading: false,
  filterPackages: [],
  filterPackagesLoading: false,
  searchSuggestions: {},
  searchSuggestionsLoading: undefined,
  citiesCore: [],
  micRecognitionStart: false,
};

export const fetchCity = createAsyncThunk("cities", async (thunkAPI) => {
  const response = await fetch(
    `${PrefixApi}core/displaycities/?is_display_web=true`
  );
  return await response.json();
});

export const getPackParameters = createAsyncThunk(
  "getPackageParams",
  async (id, thunkAPI) => {
    const response = await fetch(`${PrefixApi}package/pack-parameter/${id}/`);
    return await response?.json();
  }
);

export const getpackageHtmData = createAsyncThunk(
  "getpackageHtmData",
  async (packName, thunkAPI) => {
    const response = await fetch(
      `${PrefixApi}package/data/?packName=${packName}/`
    );
    return await response?.json();
  }
);
export const fetchCityCore = createAsyncThunk(
  "citiesCore",
  async (thunkAPI) => {
    const response = await fetch(
      `${PrefixApi}core/cities/?type=web&show_all=true`
    );
    return await response.json();
  }
);

export const fetchLocalityCore = createAsyncThunk(
  'LocalitiesCore',
  async (thunkAPI) => {
    const response = await fetch (
      `${PrefixApi}core/localities/?is_display_web=true`
    )
    return await response.json();
  }
)

export const getLppackageHtmData = createAsyncThunk(
  "getLppackageHtmData",
  async (packName, thunkAPI) => {
    const response = await fetch(
      `${PrefixApi}package/data/${packName ? packName : ""}`
    );
    return await response?.json();
  }
);

export const fetchPackageDetail = createAsyncThunk(
  "getPackageDetails",
  async (data, thunkAPI) => {
    if (data.city !== "") {
      const response = await fetch(
        `${PrefixApi}package/data_web/${data.packageName}/?city=${data.city}`
      );
      return await response.json();
    } else {
      const response = await fetch(
        `${PrefixApi}package/data_web/${data.packageName}`
      );
      return await response.json();
    }
  }
);

export const getPackageList = createAsyncThunk(
  "getPackageList",
  async (data, thunkAPI) => {
    let queryString = "";

    for (const param in data) {
      if (data[param]) queryString += param + "=" + data[param] + "&";
    }

    const response = await fetch(
      `${PrefixApi}package/data_web/?${queryString}`
    );
    return await response.json();
  }
);

export const getSearchPackages = createAsyncThunk(
  "searchPackages",
  async (data) => {
    let queryString = "";

    for (const param in data) {
      if (data[param]) queryString += param + "=" + data[param] + "&";
    }

    const response = await fetch(
      `${PrefixApiBeta}core/packages/data?gamma=true&include_crm=true&${queryString}`
    );

    let resp = await response.json();
    return { resp, type: data?.package_or_test ?? "packages_and_tests" };
  }
);

export const getFilterPackage = createAsyncThunk(
  "getFilterPackage",
  async (data) => {
    let queryString = "";
    for (const param in data) {
      if (data[param]) {
        queryString += param + "=" + data[param] + "&";
      }
    }
    const response = await fetch(
      `${PrefixApiBeta}core/packages/data?gamma=true&include_crm=true&${queryString}`
    );
    return await response.json();
  }
);

export const getRecommendedPackages = createAsyncThunk(
  "recommendedPackages",
  async (data) => {
    let queryString = "";

    for (const param in data) {
      if (data[param]) queryString += param + "=" + data[param] + "&";
    }

    const response = await fetch(
      `${PrefixApiBeta}core/packages/data?gamma=true&include_crm=true&${queryString}`
    );
    return await response.json();
  }
);

export const getTags = createAsyncThunk("getTags", async (data, thunkAPI) => {
  const response = await fetch(`${PrefixApi}package/tags/`);
  return await response.json();
});

export const getbodyParts = createAsyncThunk(
  "getbodyParts",
  async (data, thunkAPI) => {
    const response = await fetch(`${PrefixApi}package/body_part/`);
    return await response.json();
  }
);

export const getCategory = createAsyncThunk(
  "getCategory",
  async (data, thunkAPI) => {
    const response = await fetch(`${PrefixApi}package/category/`);
    return await response.json();
  }
);

export const getSearchSuggestions = createAsyncThunk(
  "searchSuggestions",
  async (data, thunkAPI) => {
    const response = await fetch(
      `${PrefixApiBeta}core/packages/autocomplete?gamma=true&include_crm=true&search=${data?.search}`
    );
    return await response.json();
  }
);

const productsSlice = createSlice({
  name: "getPackageDetails",
  initialState,
  reducers: {
    rehydrate(state, action) {
      state.cities = action.payload.cities;
    },
    updateCityfromUrl(state, action) {
      if (action.payload) {
        state.packageDetails = JSON.parse(
          JSON.stringify(state.packageDetails).replaceAll(
            /in Delhi/gi,
            `in ${action.payload.replaceAll("_", " ")}`
          )
        );
      } else {
        state.packageDetails = JSON.parse(JSON.stringify(state.packageDetails));
      }
    },
    setPackageName(state, action) {
      state.packageName = action?.payload;
    },
    resetSearchPackage(state) {
      state.searchPackages = [];
      state.searchPackagesForTest = [];
      state.searchPackagesForPackage = [];
    },
    resetSearchSuggestions(state) {
      state.searchSuggestions = [];
      state.searchSuggestionsLoading = undefined;
    },
    setMicRecognitionStart(state, action) {
      state.micRecognitionStart = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPackageDetail.pending, (state) => {
        state.pending = true;
      })
      .addCase(fetchPackageDetail.fulfilled, (state, action) => {
        state.pending = false;
        state.packageDetails = action.payload;
      })
      .addCase(fetchCity.fulfilled, (state, action) => {
        state.cities = action.payload;
      })
      .addCase(getPackParameters.pending, (state, action) => {
        state.packageParams = [];
      })
      .addCase(getPackParameters.fulfilled, (state, action) => {
        state.packageParams = action.payload?.results ?? [];
      })
      .addCase(fetchPackageDetail.rejected, (state) => {
        state.pending = false;
        state.error = true;
      })
      .addCase(getpackageHtmData.fulfilled, (state, action) => {
        state.packageHtmData = action.payload;
      })
      .addCase(getPackageList.pending, (state) => {
        state.packageLoading = true;
      })
      .addCase(getPackageList.fulfilled, (state, action) => {
        state.packageList = action.payload;
        state.packageLoading = false;
      })
      // .addCase(getPackageList.rejected, (state, action) => {
      //   state.packageList = [];
      //   state.packageLoading = false;
      //   state.error = action.error.message || action.payload
      // })

      // -----------GET SEARCH PACKAGES----------------
      .addCase(getSearchPackages.pending, (state) => {
        state.searchPackages = {};
        state.searchPackagesForTest = {};
        state.searchPackagesForPackage = {};
        state.searchPackagesLoading = true;
        state.error = false;
      })
      .addCase(getSearchPackages.fulfilled, (state, action) => {
        switch (action.payload.type) {
          case "package":
            state.searchPackagesForPackage = action.payload;
            break;
          case "test":
            state.searchPackagesForTest = action.payload;
            break;
          default:
            state.searchPackages = action.payload;
        }
        state.searchPackagesLoading = false;
      })
      .addCase(fetchCityCore.pending, (state, action) => {
        state.citiesCore = action.payload;
      })
      .addCase(fetchCityCore.fulfilled, (state, action) => {
        state.citiesCore = action.payload;
      })
      .addCase(fetchCityCore.rejected, (state, action) => {
        state.citiesCore = action.payload;
      })
      .addCase(getSearchPackages.rejected, (state, action) => {
        state.searchPackagesLoading = false;
        state.error = action.error.message || action.payload;
      })
      // -----------GET FILTER PACKAGES-----------------
      .addCase(getFilterPackage.pending, (state) => {
        state.filterPackages = [];
        state.filterPackagesLoading = true;
      })
      .addCase(getFilterPackage.fulfilled, (state, action) => {
        state.filterPackages = action.payload;
        state.filterPackagesLoading = false;
      })
      // -----------GET RECOMMENDED PACKAGES----------------
      .addCase(getRecommendedPackages.pending, (state) => {
        state.recommendedPackages = {};
        state.recommendedPackagesLoading = true;
        state.error = false;
      })
      .addCase(getRecommendedPackages.fulfilled, (state, action) => {
        state.recommendedPackages = action.payload;
        state.recommendedPackagesLoading = false;
      })
      .addCase(getRecommendedPackages.rejected, (state, action) => {
        state.recommendedPackagesLoading = false;
        state.error = action.error.message || action.payload;
      })
      // -----------END GET SEARCH PACKAGES----------------

      .addCase(getTags.fulfilled, (state, action) => {
        state.allTags = action.payload;
      })
      .addCase(getbodyParts.fulfilled, (state, action) => {
        state.allbodyParts = action.payload;
      })
      .addCase(getCategory.fulfilled, (state, action) => {
        state.allCategory = action.payload;
      })

      // -----------GET SEARCH SUGGESTIONS -----------------
      .addCase(getSearchSuggestions.pending, (state) => {
        state.searchSuggestions = {};
        state.searchSuggestionsLoading = true;
        state.error = false;
      })
      .addCase(getSearchSuggestions.fulfilled, (state, action) => {
        state.searchSuggestions = action.payload;
        state.searchSuggestionsLoading = false;
      })
      .addCase(getSearchSuggestions.rejected, (state, action) => {
        state.searchSuggestionsLoading = false;
        state.error = action.error.message || action.payload;
      });
    // -----------END SEARCH SUGGESTIONS ---------------------
  },
});

export const {
  rehydrate,
  updateCityfromUrl,
  setPackageName,
  resetSearchPackage,
  resetSearchSuggestions,
  setMicRecognitionStart,
} = productsSlice.actions;
export const selectError = (state) => state?.emailSlice?.error;
export const selectPackageName = (state) => state?.emailSlice;
export const selectMicRecognitionStart = (state) => state.packageSlice.micRecognitionStart;
export default productsSlice.reducer;
