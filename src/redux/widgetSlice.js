import { createSlice } from '@reduxjs/toolkit';
import defaultWidgets from '../schema/widgets.json';

const widgetSlice = createSlice({
  name: 'widgets',
  initialState: defaultWidgets,
  reducers: {
    toggleWidget: (state, { payload }) => {
      const widget = state.find((w) => w.id === payload);
      widget.visible = !widget.visible;
    },
    moveWidget: (state, { payload: { index, step } }) => {
      [state[index], state[index + step]] = [state[index + step], state[index]];
    },
    resetWidgets: () => defaultWidgets,
  },
});

export const { toggleWidget, moveWidget, resetWidgets } = widgetSlice.actions;
export default widgetSlice.reducer;
