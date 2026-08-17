import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  language: 'en',
  currency: 'INR',
  theme: 'light',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setLanguage: (state, action) => {
      state.language = action.payload;
    },
    setCurrency: (state, action) => {
      state.currency = action.payload;
    },
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
  },
});

export const { setLanguage, setCurrency, setTheme } = uiSlice.actions;
export default uiSlice.reducer;
