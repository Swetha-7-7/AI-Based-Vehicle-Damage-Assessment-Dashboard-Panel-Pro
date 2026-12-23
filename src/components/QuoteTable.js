import React from 'react';
import { rupees, total } from '../utils/helpers';

export default function QuoteTable({ damages }) {
  return <div className="table-scroll"><table className="inspection-table quote-table">
    <thead><tr><th>Panel</th><th>Severity</th><th>Action</th><th>Parts</th><th>Paint</th><th>Labour</th><th>Total</th></tr></thead>
    <tbody>{damages.map((d) => <tr key={d.id}><td>{d.part}</td><td>{d.severity}</td><td>{d.action}</td>
      <td>{rupees(d.partCost)}</td><td>{rupees(d.paint)}</td><td>{rupees(d.labour)}</td><td>{rupees(d.cost)}</td></tr>)}</tbody>
    <tfoot><tr><th colSpan="6">Total excluding taxes</th><th>{rupees(total(damages))}</th></tr></tfoot>
  </table></div>;
}

