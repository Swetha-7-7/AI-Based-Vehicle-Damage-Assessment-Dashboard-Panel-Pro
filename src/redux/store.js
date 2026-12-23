import { configureStore } from '@reduxjs/toolkit';
import auth from './authSlice';
import inspections from './inspectionSlice';
import widgets from './widgetSlice';

const KEY = 'panelpro.workspace.v2';
let saved;
try { saved = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { saved = null; }
const store = configureStore({
  reducer: { auth, inspections, widgets },
  preloadedState: saved ? {
    auth: { user: saved.user || null },
    inspections: { items: saved.items || [], loaded: Boolean(saved.items?.length), loading: false, error: '' },
    widgets: saved.widgets,
  } : undefined,
});

let lastUser = store.getState().auth.user;
let lastItems = store.getState().inspections.items;
let lastWidgets = store.getState().widgets;
store.subscribe(() => {
  const { auth: session, inspections: current, widgets: layout } = store.getState();
  if (session.user === lastUser && current.items === lastItems && layout === lastWidgets) return;
  lastUser = session.user;
  lastItems = current.items;
  lastWidgets = layout;
  try { localStorage.setItem(KEY, JSON.stringify({ user: lastUser, items: lastItems, widgets: lastWidgets })); }
  catch { /* Storage may be unavailable. */ }
});
export default store;

