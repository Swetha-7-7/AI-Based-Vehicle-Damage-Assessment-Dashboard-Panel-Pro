import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { toggleWidget, moveWidget, resetWidgets } from '../redux/widgetSlice';

export default function Settings() {
  const widgets = useSelector((s) => s.widgets);
  const dispatch = useDispatch();
  return <>
    <div className="page-heading"><div><div className="eyebrow">WORKSPACE PREFERENCES</div><h1>Widget settings</h1>
      <p>Choose which dashboard widgets appear and arrange their order.</p></div>
      <Link className="secondary-button" to="/">Back to dashboard</Link></div>
    <section className="content-card"><div className="section-heading"><div><h3>Dashboard widgets</h3>
      <p>Changes are saved in this browser.</p></div></div>
      {widgets.map((w, index) => <div className="setting-row" key={w.id}>
        <label><input type="checkbox" checked={w.visible} onChange={() => dispatch(toggleWidget(w.id))} /> {w.title}</label>
        <div><button className="secondary-button" disabled={!index} onClick={() => dispatch(moveWidget({ index, step: -1 }))}>Up</button>
          <button className="secondary-button" disabled={index === widgets.length - 1} onClick={() => dispatch(moveWidget({ index, step: 1 }))}>Down</button></div>
      </div>)}
      <button className="primary-button reset-button" onClick={() => dispatch(resetWidgets())}>Reset layout</button>
    </section>
  </>;
}

