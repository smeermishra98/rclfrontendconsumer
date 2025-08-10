import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { PrefixApi } from './PrefixApi'

const initialState = {
  getJobList: [],
  jobs: [],
  jobSubmit: {},
}
export const getJobList = createAsyncThunk(
  'getJobList',
  async (id, thunkAPI) => {
    const response = await fetch(`${PrefixApi}career/job-posting/`)
    return await response.json()
  },
)
export const getjobprofile = createAsyncThunk(
  'getjobprofile',
  async (id, thunkAPI) => {
    const response = await fetch(`${PrefixApi}core/career/jobprofile/`)
    return await response.json()
  },
)
export const careerFormSubmit = createAsyncThunk(
  'careerFormSubmit',
  async (data, thunkAPI) => {
    const config = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    }
    const response = await fetch(`${PrefixApi}core/career/create/`, config)
    return await response.json()
  },
)
const careerSlice = createSlice({
  name: 'citiesFetch',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(getJobList.fulfilled, (state, action) => {
        state.getJobList = action.payload
      })
      .addCase(getjobprofile.fulfilled, (state, action) => {
        state.jobs = action.payload
      })
      .addCase(careerFormSubmit.fulfilled, (state, action) => {
        state.jobSubmit = action.payload
      })
  },
})
export default careerSlice.reducer