import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { mockApi } from '../api/mockApi';

export const loadInspections = createAsyncThunk('inspections/load', () => mockApi.listInspections());
export const createInspection = createAsyncThunk('inspections/create', (values, { getState }) =>
  mockApi.createInspection(values, getState().inspections.items));

const inspectionSlice = createSlice({
  name: 'inspections',
  initialState: { items: [], loaded: false, loading: false, error: '' },
  reducers: {
    setInspections: (state, { payload }) => { state.items = payload; state.loaded = true; },
    updateInspection: (state, { payload: { id, ...changes } }) => {
      const item = state.items.find((row) => row.id === id);
      if (item) Object.assign(item, changes);
    },
  },
  extraReducers: (builder) => builder
    .addCase(loadInspections.pending, (state) => { state.loading = true; state.error = ''; })
    .addCase(loadInspections.fulfilled, (state, { payload }) => {
      state.items = payload; state.loaded = true; state.loading = false;
    })
    .addCase(loadInspections.rejected, (state) => { state.loading = false; state.error = 'Load failed'; })
    .addCase(createInspection.fulfilled, (state, { payload }) => { state.items.unshift(payload); }),
});

export const { setInspections, updateInspection } = inspectionSlice.actions;
export default inspectionSlice.reducer;

