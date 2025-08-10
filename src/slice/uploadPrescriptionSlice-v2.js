import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { PrefixApi } from "./PrefixApi";

const initialState = {
  pending: true,
  members: [],
  prescriptionId: "",
  uploadedPrescriptions: [],
  packages: [],
  allPrescriptions: [],
  prescriptionPageLoading: true,
  familyMemberPrescriptionLoading: true,
};

export const getUniqueMembers = createAsyncThunk(
  "getUniqueMembers",
  async (data, thunkAPI) => {
    const config = {
      headers: {
        Authorization: `Token ${data.token}`,
      },
    };
    const response = await fetch(
      `${PrefixApi}lead/get-unique-customer/?phonenumber=${data.number}&is_active=true&refresh=true`,
      config
    );
    return await response.json();
  }
);

export const addMember = createAsyncThunk(
  "addMember",
  async (data, thunkAPI) => {
    const config = {
      method: "POST",
      headers: {
        Authorization: `Token ${data.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data.body),
    };

    const response = await fetch(`${PrefixApi}cart/add-member/`, config);
    thunkAPI.dispatch(getUniqueMembers(data));
    return await response.json();
  }
);

export const createPrescription = createAsyncThunk(
  "Create Prescription",
  async (body, thunkAPI) => {
    const response = await axios.post(
      `${PrefixApi}booking/prescription_upload/?lead=true`,
      {
        mobile: body,
        url: window.location.href,
        source: "prescription",
      }
    );
    return response.data;
  }
);

export const getUploadedPrescriptions = createAsyncThunk(
  "getUploadedPrescriptions",
  async (data, thunkAPI) => {
    const config = {
      headers: {
        Authorization: `Token ${data.token}`,
      },
    };
    const response = await fetch(
      `${PrefixApi}booking/prescription_upload-crm/?family_member=${data.activeMemberId}`,
      config
    );
    return await response.json();
  }
);

export const getPackages = createAsyncThunk(
  "getPackages",
  async (data, thunkAPI) => {
    const config = {
      headers: {
        Authorization: `Token ${data.token}`,
      },
    };
    const response = await fetch(
      `${PrefixApi}booking/prescription_package/?prescription_id=${data.id}`,
      config
    );
    return await response.json();
  }
);

export const getAllPrescriptions = createAsyncThunk(
  "getAllPrescriptions",
  async (data, thunkAPI) => {
    const config = {
      headers: {
        Authorization: `Token ${data.token}`,
      },
    };
    const response = await fetch(
      `${PrefixApi}booking/prescription_upload-crm/?customer=true`,
      // `${PrefixApi}booking/prescription_upload-crm/`,
      config
    );
    return await response.json();
  }
);

export const deletePrescription = createAsyncThunk(
  "deletePrescription",
  async (data, thunkAPI) => {
    const config = {
      headers: {
        Authorization: `Token ${data.token}`,
      },
    };
    const response = await axios.put(
      `${PrefixApi}booking/prescription/edit/${data.id}`,
      {
        flag: "inactive",
      },
      config
    );
    const body = {
      token: data.token,
      activeMemberId: data?.activeMemberId,
    };
    thunkAPI.dispatch(getUploadedPrescriptions(body));
    return response.data;
  }
);

const uploadPrescriptionSliceNew = createSlice({
  name: "uploadPrescriptionNew",
  initialState,
  reducers: {
    clearUniqueMembers(state) {
      state.members = [];
    },
    clearPrescriptionId(state) {
      state.prescriptionId = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getUniqueMembers.pending, (state) => {
        state.pending = true;
      })
      .addCase(getUniqueMembers.fulfilled, (state, action) => {
        state.pending = false;
        state.members = action.payload;
      })
      .addCase(getUniqueMembers.rejected, (state, action) => {
        state.pending = false;
      })
      .addCase(createPrescription.pending, (state) => {
        state.pending = true;
      })
      .addCase(createPrescription.fulfilled, (state, action) => {
        state.prescriptionId = action.payload.id;
        // state.pending = false;
      })
      .addCase(getUploadedPrescriptions.pending, (state, action) => {
        state.familyMemberPrescriptionLoading = true;
      })
      .addCase(getUploadedPrescriptions.fulfilled, (state, action) => {
        state.pending = false;
        state.familyMemberPrescriptionLoading = false;
        state.uploadedPrescriptions = action.payload;
        state.prescriptionId = "";
      })
      .addCase(getUploadedPrescriptions.rejected, (state, action) => {
        state.familyMemberPrescriptionLoading = false;
        state.uploadedPrescriptions = null;
      })
      .addCase(getPackages.fulfilled, (state, action) => {
        state.pending = false;
        state.packages = action.payload;
      })
      .addCase(getAllPrescriptions.pending, (state, action) => {
        state.prescriptionPageLoading = true;
      })
      .addCase(getAllPrescriptions.fulfilled, (state, action) => {
        state.prescriptionPageLoading = false;
        state.pending = false;
        state.allPrescriptions = action.payload;
      })
      .addCase(getAllPrescriptions.rejected, (state, action) => {
        state.prescriptionPageLoading = false;
      })
      .addCase(deletePrescription.fulfilled, (state, action) => {
        state.prescriptionId = "";
      });
  },
});

export const { clearUniqueMembers, clearPrescriptionId } =
  uploadPrescriptionSliceNew.actions;
export default uploadPrescriptionSliceNew.reducer;
