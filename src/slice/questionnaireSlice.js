import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { PrefixApi } from "./PrefixApi";
const initialState = {
  data: {},
  questionsList: {},
  healthReport: null,
  isAnswered: false,
  updateQuestion: false,
  loading: true,
};

try {
  if (window) {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const userToken = userDetails && userDetails?.token;
  }
} catch {}

export const addQuestionaree = createAsyncThunk(
  "addQuestionaree",
  async (data, thunkAPI) => {

    const config = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${data.Token}`,
      },
      body: JSON.stringify(data.apiBody),
    };

    try {
      const response = await fetch(
        `${PrefixApi}health-risk/questionnaires/`,

        config
      );
      return await response.json();
    } catch (error) {
      return error;
    }
  }
);

export const getQuestionsList = createAsyncThunk(
  "getQuestionsList",
  async (data, thunkAPI) => {

    const config = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${data}`,
      },
    };
    const response = await fetch(
      `${PrefixApi}health-risk/questions/?ordering=order`,
      config
    );

    return await response.json();
  }
);

export const userHealthReport = createAsyncThunk(
  "userHealthReport",
  async (data, thunkAPI) => {

    const config = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${data.Token}`,
      },
    };
    const response = await fetch(
      `${PrefixApi}health-risk/calculate/${data.assessmentID}/`,
      config
    );

    return await response.json();
  }
);

export const editQuestionnare = createAsyncThunk(
  "editQuestionnare",
  async (data, thunkAPI) => {

    const config = {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${data.Token}`,
      },
      body: JSON.stringify(data.apiBody),
    };
    const response = await fetch(
      `${PrefixApi}health-risk/questionnaire/${data.updateId}/`,
      config
    );
    return await response.json();
  }
);

const questionnaireSlice = createSlice({
  name: "questionnaireSlice",
  initialState,
  reducers: {
    answered: (state) => {
      state.isAnswered = true;
    },
    resetAnswer: (state) => {
      state.isAnswered = false;
    },
    resetData: (state) => {
      (state.data = {}),
        (state.questionsList = {}),
        (state.healthReport = null),
        (state.isAnswered = false),
        (state.updateQuestion = false),
        (state.loading = true);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addQuestionaree.pending, (state, action) => {
        state.data = {};
        state.loading = true;
      })

      .addCase(addQuestionaree.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
      })

      .addCase(getQuestionsList.pending, (state) => {
        state.loading = true;
        state.error = false;
      })

      .addCase(getQuestionsList.fulfilled, (state, action) => {
        state.questionsList = action.payload;
        state.loading = false;
      })

      .addCase(userHealthReport.pending, (state, action) => {
        state.healthReport = null;
        state.loading = true;
      })

      .addCase(userHealthReport.fulfilled, (state, action) => {
        state.healthReport = action.payload;
        state.loading = false;
      })

      .addCase(editQuestionnare.pending, (state, action) => {
        state.data = {};
        state.loading = true;
        state.updateQuestion = "processing";
      })

      .addCase(editQuestionnare.fulfilled, (state, action) => {
        state.updateQuestion = "updated";
        state.loading = false;
        state.data = action.payload;
      });
  },
});
export const { answered, resetAnswer, resetData } = questionnaireSlice.actions;
export default questionnaireSlice.reducer;
