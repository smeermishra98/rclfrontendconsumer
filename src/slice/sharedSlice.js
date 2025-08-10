import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  showHomepageHeaderSearch: false,
  searchText: '',
}

export const sharedSlice = createSlice({
  name: "sharedSlice",
  initialState,
  reducers: {
    setShowHomepageHeaderSearch: (state, action) => {
      state.showHomepageHeaderSearch = action.payload;
    },
    setSearchText: (state, action) => {
      state.searchText = action.payload
    },
  },
})

export const { setShowHomepageHeaderSearch, setSearchText } = sharedSlice.actions;

export const selectShowHomepageHeaderSearch = (state) => state.shared.showHomepageHeaderSearch;
export const selectSearchText = (state) => state.shared.searchText;

export default sharedSlice.reducer;