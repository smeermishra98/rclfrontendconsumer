import { createAsyncThunk } from "@reduxjs/toolkit";
import { PrefixApi } from "./PrefixApi";

export const getLpdata = createAsyncThunk( 
    "getPackagelpPackage",
    async (data, thunkAPI) => {
      const response = await fetch(
        `${PrefixApi}package/data/?lpslug=${data.slug}`
      );
      return await response.json();
    }
  );