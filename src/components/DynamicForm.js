import React, { useState } from 'react';
import options from '../data/options';

export default function DynamicForm({ schema, onSubmit, submitLabel, busy = false }) {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const fields = schema.filter((f) => !f.showIf || values[f.showIf.field] === f.showIf.equals);

  function validate(f) {
    const value = (values[f.name] || '').trim();
    const rules = f.rules || {};
    if (!value) return rules.required ? f.label + ' is required' : '';
    if (rules.minLength && value.length < rules.minLength) return 'Enter at least ' + rules.minLength + ' characters';
    if (rules.maxLength && value.length > rules.maxLength) return 'Use at most ' + rules.maxLength + ' characters';
    if (rules.pattern && !new RegExp(rules.pattern).test(value)) return rules.message || 'Invalid format';
    if (f.type === 'number' && (!Number.isFinite(Number(value)) || Number(value) < rules.min || Number(value) > rules.max))
      return 'Enter a value between ' + rules.min + ' and ' + rules.max;
    return '';
  }
  function submit(e) {
    e.preventDefault();
    const found = fields.map((f) => [f.name, validate(f)]).filter(([, error]) => error);
    setErrors(Object.fromEntries(found));
    if (!found.length) onSubmit(Object.fromEntries(fields.map((f) => [f.name, (values[f.name] || '').trim()])));
  }
  return <form className="dynamic-form" noValidate onSubmit={submit}>
    {fields.map((f) => {
      const props = { id: f.name, value: values[f.name] || '', 'aria-invalid': !!errors[f.name],
        'aria-describedby': errors[f.name] ? f.name + '-error' : undefined,
        onChange: (e) => {
          const value = f.uppercase ? e.target.value.toUpperCase() : e.target.value;
          setValues((old) => ({ ...old, [f.name]: value }));
          setErrors((old) => ({ ...old, [f.name]: '' }));
        } };
      return <div className={'form-field' + (f.type === 'textarea' ? ' wide' : '')} key={f.name}>
        <label htmlFor={f.name}>{f.label}{f.rules?.required && <span className="required"> *</span>}</label>
        {f.type === 'select' ? <select {...props}><option value="">Select {f.label.toLowerCase()}</option>
          {(f.options || options[f.optionsKey] || []).map((o) => <option key={o}>{o}</option>)}</select>
          : f.type === 'textarea' ? <textarea {...props} placeholder={f.placeholder} rows="3" />
          : <input {...props} type={f.type} placeholder={f.placeholder || 'Enter ' + f.label.toLowerCase()} />}
        {errors[f.name] && <small className="field-error" id={f.name + '-error'}>{errors[f.name]}</small>}
      </div>;
    })}
    <div className="form-submit"><button className="primary-button" disabled={busy} type="submit">{busy ? 'Saving…' : submitLabel}</button></div>
  </form>;
}

