import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { Link, useSearchParams } from 'react-router-dom';
import InspectionTable from '../components/InspectionTable';
import options from '../data/options';
import Icon from '../components/Icon';

const SIZE = 8;
export default function Inspections() {
  const items = useSelector((s) => s.inspections.items);
  const [params, setParams] = useSearchParams();
  const [q, status, severity] = ['q', 'status', 'severity'].map((key) => params.get(key) || '');
  const found = useMemo(() => items.filter((i) => (!status || i.status === status)
    && (!severity || i.severity === severity)
    && [i.id, i.owner, i.vehicle, i.vehicleNo, i.technician].join(' ').toLowerCase().includes(q.toLowerCase())), [items, q, status, severity]);
  const pages = Math.max(1, Math.ceil(found.length / SIZE));
  const page = Math.max(1, Math.min(Math.floor(Number(params.get('page'))) || 1, pages));
  function update(key, value) {
    const next = new URLSearchParams(params);
    if (key !== 'page') next.delete('page');
    if (value) next.set(key, value); else next.delete(key);
    setParams(next, { replace: true });
  }
  const filter = (key, value, label, list) => <select aria-label={label} value={value} onChange={(e) => update(key, e.target.value)}>
    <option value="">{label}</option>{list.map((o) => <option key={o}>{o}</option>)}</select>;
  return <>
    <div className="page-heading"><div><div className="eyebrow">WORKSHOP RECORDS</div><h1>Inspections</h1>
      <p>Search, review and manage vehicle assessments.</p></div>
      <Link className="primary-button" to="/new"><Icon name="plus" size={17} /> New assessment</Link></div>
    <section className="content-card records-card">
      <div className="records-toolbar"><h3>{found.length} inspections</h3>
        <div className="record-filters">
          <input aria-label="Filter inspections" placeholder="Search records" value={q} onChange={(e) => update('q', e.target.value)} />
          {filter('status', status, 'All statuses', options.statuses)}
          {filter('severity', severity, 'All severities', options.severities)}
        </div>
      </div>
      <InspectionTable rows={found.slice((page - 1) * SIZE, page * SIZE)} />
      <div className="pagination-line"><span>Page {page} of {pages}</span><div>
        <button className="secondary-button" disabled={page === 1} onClick={() => update('page', page - 1)}>Previous</button>
        <button className="secondary-button" disabled={page === pages} onClick={() => update('page', page + 1)}>Next</button>
      </div></div>
    </section>
  </>;
}

