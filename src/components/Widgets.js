import React from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import InspectionTable from './InspectionTable';
import { rupees } from '../utils/helpers';

const colors = ['#a68bef', '#4720B8', '#f1a34b'];

function Kpi({ config, stats }) {
  const value = stats[config.metric];
  return <section className="metric-card">
    <div className="metric-top"><span className={'metric-icon ' + config.tone}><Icon name={config.icon} size={21} /></span>
      <span className="metric-label">{config.title}</span></div>
    <div className="metric-value">{config.format === 'currency' ? rupees(value) : value}</div>
    <div className="metric-hint">{config.hint}</div>
  </section>;
}

function Donut({ config, stats }) {
  const data = stats[config.metric] || [];
  const total = data.reduce((sum, d) => sum + d.value, 0);
  let cursor = 0;
  const slices = data.map((d, i) => {
    const start = cursor;
    cursor += total ? d.value / total * 100 : 0;
    return colors[i % colors.length] + ' ' + start + '% ' + cursor + '%';
  });
  return <section className="chart-card distribution">
    <div className="card-heading"><div><h3>{config.title}</h3><p>Breakdown of recorded assessments</p></div>
      <span className="heading-icon"><Icon name="chart" size={18} /></span></div>
    <div className="donut-content">
      <div className="donut-ring" style={{ background: total ? 'conic-gradient(' + slices.join(',') + ')' : '#eeeaf7' }}>
        <div><strong>{total}</strong><small>Total</small></div>
      </div>
      <div className="legend">{data.map((d, i) => <div key={d.label}>
        <i style={{ background: colors[i % colors.length] }} /><span>{d.label}</span>
        <strong>{d.value}</strong>
      </div>)}</div>
    </div>
  </section>;
}

function Bars({ config, stats }) {
  const data = stats[config.metric] || [];
  const max = Math.max(4, ...data.map((d) => d.value));
  const top = Math.ceil(max / 4) * 4;
  return <section className="chart-card activity">
    <div className="card-heading"><div><h3>{config.title}</h3><p>Assessments over the selected period</p></div>
      <span className="heading-icon"><Icon name="pulse" size={18} /></span></div>
    <div className="bar-chart">
      <div className="axis-labels">{[4,3,2,1,0].map((n) => <span key={n}>{top * n / 4}</span>)}</div>
      <div className="plot">
        <div className="grid-lines">{[0,1,2,3,4].map((n) => <i key={n} />)}</div>
        <div className="bar-columns">{data.map((d, i) => <div className="bar-column" key={d.label}>
          <div className="bar-track"><div className={'bar-fill' + (i === data.length - 1 ? ' latest' : '')}
            style={{ height: (d.value / top * 100) + '%' }} title={d.label + ': ' + d.value + ' inspections'} /></div>
          <span>{d.label}</span>
        </div>)}</div>
      </div>
    </div>
  </section>;
}

function Recent({ config, rows }) {
  return <section className="recent-card">
    <div className="recent-heading"><div><h3>{config.title}</h3><p>Latest vehicle assessments in this period</p></div>
      <Link className="text-link" to="/inspections">View all <Icon name="arrow" size={16} /></Link></div>
    <InspectionTable rows={rows} compact />
  </section>;
}

export default { kpi: Kpi, donut: Donut, bars: Bars, recent: Recent };

