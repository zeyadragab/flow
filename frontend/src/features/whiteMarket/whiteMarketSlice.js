import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  listings: [],
  loading: false,
  error: null,
};

const whiteMarketSlice = createSlice({
  name: 'whiteMarket',
  initialState,
  reducers: {},
});

export default whiteMarketSlice.reducer;
