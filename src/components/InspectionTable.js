import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { updateInspection } from '../redux/inspectionSlice';
import { downloadQuote, rupees } from '../utils/helpers';
import options from '../data/options';
import Icon from './Icon';
import QuoteTable from './QuoteTable';

function DetailDialog({ row, onClose }) {
  const ref = useRef(null);
  const dispatch = useDispatch();
  const [status, setStatus] = useState(row.status);
  useEffect(() => { ref.current.showModal(); }, []);
  return <dialog ref={ref} className="detail-dialog" onClose={onClose}>
    <div className="dialog-heading"><div><div className="eyebrow">INSPECTION DETAILS</div><h2>{row.id}</h2></div>
      <button className="secondary-button" onClick={() => ref.current.close()}>Close</button></div>
    <div className="detail-grid">
      <div><small>Vehicle</small><strong>{row.vehicle}</strong></div>
      <div><small>Registration</small><strong>{row.vehicleNo}</strong></div>
      <div><small>Customer</small><strong>{row.owner}</strong></div>
      <div><small>Technician</small><strong>{row.technician}</strong></div>
      <div><small>Inspection date</small><strong>{row.date}</strong></div>
      <label><small>Status</small><select value={status} onChange={(e) => {
        setStatus(e.target.value); dispatch(updateInspection({ id: row.id, status: e.target.value }));
      }}>{options.statuses.map((s) => <option key={s}>{s}</option>)}</select></label>
    </div>
    <h3>Repair estimate</h3><QuoteTable damages={row.damages} />
    <div className="dialog-footer"><button className="primary-button" onClick={() => downloadQuote(row)}>Download quote</button></div>
  </dialog>;
}

export default function InspectionTable({ rows, compact = false }) {
  const [selected, setSelected] = useState(null);
  return <>
    <div className="table-scroll"><table className="inspection-table">
      <thead><tr><th>Vehicle</th><th>Inspection ID</th><th>Damage</th><th>Status</th><th>Estimate</th><th><span className="sr-only">Details</span></th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.id}>
        <td><div className="vehicle-cell"><span className="vehicle-icon"><Icon name="car" size={20} /></span>
          <span><strong>{r.vehicle}</strong><small>{r.vehicleNo}</small></span></div></td>
        <td><span className="record-id">{r.id}</span></td>
        <td><span className={'severity ' + r.severity.toLowerCase()}><i />{r.severity}</span></td>
        <td><span className={'status-pill ' + r.status.toLowerCase()}><i />{r.status}</span></td>
        <td className="amount">{rupees(r.cost)}</td>
        <td><button className="row-action" aria-label={'View ' + r.id} onClick={() => setSelected(r)}><Icon name="chevron" size={17} /></button></td>
      </tr>)}</tbody>
    </table></div>
    {!rows.length && <div className="empty-state">No inspections match this view.</div>}
    {selected && <DetailDialog row={selected} onClose={() => setSelected(null)} />}
  </>;
}

