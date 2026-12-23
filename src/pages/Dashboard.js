import React, { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import widgetTypes from '../components/Widgets';
import { getStats, today } from '../utils/helpers';

export default function Dashboard() {
  const items = useSelector((s) => s.inspections.items);
  const loading = useSelector((s) => s.inspections.loading);
  const widgets = useSelector((s) => s.widgets);
  const [days, setDays] = useState(30);
  const filtered = useMemo(() => items.filter((i) => i.date >= today(days - 1) && i.date <= today()), [items, days]);
  const stats = useMemo(() => getStats(filtered, days), [filtered, days]);
  const visible = widgets.filter((w) => w.visible && widgetTypes[w.type]);
  return <>
    <div className="page-heading">
      <div><div className="eyebrow">WORKSHOP OVERVIEW</div><h1>Dashboard overview</h1>
        <p>Monitor vehicle assessments and repair estimates in one place.</p></div>
      <label className="period-select"><Icon name="calendar" size={18} />
        <select aria-label="Dashboard date range" value={days} onChange={(e) => setDays(Number(e.target.value))}>
          <option value={7}>Last 7 days</option><option value={30}>Last 30 days</option><option value={90}>Last 90 days</option>
        </select><Icon name="down" size={15} /></label>
    </div>
    <section className="hero-banner">
      <div className="hero-art" aria-hidden="true"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
        <div className="art-grid" /><img src="/vehicle.svg" alt="" /></div>
      <div className="hero-copy">
        <div className="hero-tag"><Icon name="spark" size={14} /> AI ASSESSMENT STUDIO</div>
        <h2>Vehicle damage assessment</h2>
        <p>Upload a vehicle photo, simulate damage detection and create a repair estimate.</p>
        <Link className="hero-button" to="/new"><Icon name="plus" size={17} /> New assessment</Link>
      </div>
    </section>
    {loading && <p className="muted">Loading inspection data…</p>}
    <div className="widget-grid">
      {visible.map((w) => {
        const Widget = widgetTypes[w.type];
        return <div key={w.id} className={'widget-slot slot-' + w.type}>
          <Widget config={w} stats={stats} rows={filtered.slice(0, 5)} />
        </div>;
      })}
    </div>
    {!visible.length && <div className="notice">No widgets are visible. <Link to="/settings">Configure widgets</Link></div>}
  </>;
}

