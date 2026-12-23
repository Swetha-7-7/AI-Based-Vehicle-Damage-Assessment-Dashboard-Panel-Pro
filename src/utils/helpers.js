import seed from '../data/inspections';
import options from '../data/options';

export const rupees = (value = 0) => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
}).format(value);
export const today = (daysAgo = 0) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0')].join('-');
};
export const total = (rows, key = 'cost') => rows.reduce((sum, row) => sum + (row[key] || 0), 0);
const damage = (id, part, severity, partCost, paint, labour) => ({
  id, part, severity, partCost, paint, labour,
  action: severity === 'Severe' ? 'Replace' : 'Repair',
  cost: partCost + paint + labour,
});
export const getMockInspections = () => seed.map(({ daysAgo, ...item }) => {
  const paint = Math.round(item.cost * 0.25);
  const part = item.severity === 'Severe' ? Math.round(item.cost * 0.45) : 0;
  return { ...item, date: today(daysAgo),
    damages: [damage(1, 'Front bumper', item.severity, part, paint, item.cost - paint - part)] };
});

// Deterministic simulation. This does not inspect image pixels.
export const detectDamage = ({ name, size }) => {
  const parts = ['Front bumper', 'Hood', 'Left door', 'Headlight', 'Rear fender'];
  const code = [...name].reduce((sum, c) => sum + c.charCodeAt(0), size);
  const damages = Array.from({ length: 1 + (code % 3) }, (_, i) => {
    const n = code + i * 7;
    const severity = options.severities[n % 3];
    return damage(i + 1, parts[n % parts.length], severity,
      severity === 'Severe' ? 3500 : 0, 900 + (n % 500), 600 * ((n % 3) + 1));
  });
  const worst = Math.max(...damages.map((d) => options.severities.indexOf(d.severity)));
  return { damages, severity: options.severities[worst], cost: total(damages) };
};

export const getStats = (items, days) => {
  const group = (labels, key) => labels.map((label) => ({
    label, value: items.filter((i) => i[key] === label).length,
  }));
  const bucketCount = 7;
  const trend = Array.from({ length: bucketCount }, (_, index) => {
    const startAgo = Math.ceil((bucketCount - index) * days / bucketCount) - 1;
    const endAgo = Math.ceil((bucketCount - index - 1) * days / bucketCount);
    const start = today(startAgo);
    const end = today(endAgo);
    const date = new Date(start + 'T12:00:00');
    return { label: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      value: items.filter((i) => i.date >= start && i.date <= end).length };
  });
  return {
    total: items.length,
    pending: items.filter((i) => i.status === 'Pending').length,
    severe: items.filter((i) => i.severity === 'Severe').length,
    cost: total(items),
    severity: group(options.severities, 'severity'),
    status: group(options.statuses, 'status'),
    trend,
  };
};

export const downloadQuote = (item) => {
  const lines = item.damages.map((d) => d.part + ' (' + d.action + '): ' + rupees(d.cost));
  const text = ['PanelPro quote ' + item.id, item.owner + ', ' + item.vehicle + ', ' + item.vehicleNo,
    '', ...lines, '', 'Total (excl. taxes): ' + rupees(item.cost)].join('\n');
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
  Object.assign(document.createElement('a'), { href: url, download: item.id + '-quote.txt' }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

