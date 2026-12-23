import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null },
  reducers: {
    setSession: (state, { payload }) => { state.user = payload; },
    signOut: (state) => { state.user = null; },
  },
});
export const { setSession, signOut } = authSlice.actions;
export default authSlice.reducer;

