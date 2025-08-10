import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
    questionInfo: {},
    feedbackSubmit: {},
    loading: true,
}

export const getQuestion = createAsyncThunk("getQuestion", async (data, thunkApi) => {
    const response = await fetch(`${process.env.API_URL}/api/beta1/booking/questions/${data.questionId}/${data.userId}/?booking_id=${data.booking}`)
    return await response.json()
})

export const submitFeedback = createAsyncThunk("submitFeedback", async (data, thunkAPI) => {
    const config = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body : JSON.stringify(data)
    }
    const response = await fetch(`${process.env.API_URL}/api/beta1/booking/answer/`, config)
    return await response.json()
})

export const submitFeedbackPut = createAsyncThunk("submitFeedbackPut", async (data, thunkAPI) => {
    const config = {
        method: "PUT",
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data.bodyContent)
    }
    const response = await fetch(`${process.env.API_URL}/api/beta1/booking/answer/${data.id}/`, config)
    return await response.json()
})


const customerFeedbackSlice = createSlice({
    name: "customerFeedback",
    initialState,
    extraReducers: (builder) => {
        builder
            .addCase(getQuestion.pending, (state, action) => {
                state.loading = true;
            })
            .addCase(getQuestion.fulfilled, (state, action) => {
                state.questionInfo = action.payload
                state.loading = false;
            })
            .addCase(submitFeedback.fulfilled, (state, action) => {
                state.feedbackSubmit = action.payload
            })
    },
})

export default customerFeedbackSlice.reducer;