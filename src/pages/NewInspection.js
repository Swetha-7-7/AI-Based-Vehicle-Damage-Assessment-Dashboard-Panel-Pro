import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import DynamicForm from '../components/DynamicForm';
import QuoteTable from '../components/QuoteTable';
import Icon from '../components/Icon';
import { createInspection } from '../redux/inspectionSlice';
import { mockApi } from '../api/mockApi';
import { today } from '../utils/helpers';
import schema from '../schema/inspectionForm.json';

export default function NewInspection() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [dragging, setDragging] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (!file) { setPreview(''); return undefined; }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function choose(next) {
    if (!next) return;
    if (!next.type.startsWith('image/') || next.size > 5 * 1024 * 1024) {
      setError('Choose an image up to 5 MB.'); return;
    }
    setError(''); setResult(null); setFile(next);
  }
  async function analyze() {
    setLoading(true); setError('');
    try { setResult(await mockApi.analyzeImage(file)); }
    catch { setError('Analysis could not be completed. Please try again.'); }
    finally { setLoading(false); }
  }
  async function save(values) {
    setSaving(true); setError('');
    try {
      await dispatch(createInspection({ ...values, ...result, date: today(),
        status: 'Pending', stage: 'Estimate', touchpoint: 'Not contacted' })).unwrap();
      navigate('/inspections');
    } catch { setError('Could not save the inspection. Please try again.'); }
    finally { setSaving(false); }
  }
  return <>
    <div className="page-heading"><div><div className="eyebrow">ASSESSMENT STUDIO</div><h1>New assessment</h1>
      <p>Upload a vehicle image and prepare a simulated repair estimate.</p></div>
      <Link className="secondary-button" to="/inspections">View inspections</Link></div>
    <section className="content-card">
      <div className="section-heading"><span className="step-number">01</span><div><h3>Vehicle image</h3><p>Choose a clear photo of the damaged area.</p></div></div>
      <label className={'upload-zone' + (dragging ? ' dragging' : '')}
        onDragOver={(e) => { e.preventDefault(); if (!loading) setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); if (!loading) choose(e.dataTransfer.files[0]); }}>
        <input type="file" accept="image/*" disabled={loading} onChange={(e) => { choose(e.target.files[0]); e.target.value = ''; }} />
        <span className="upload-icon"><Icon name="image" size={25} /></span>
        <strong>Click to upload or drag an image here</strong><small>Image files up to 5 MB</small>
      </label>
      {preview && <div className="preview-area"><img src={preview} alt="Selected vehicle" /><div><strong>{file.name}</strong>
        <small>{(file.size / 1024).toFixed(0)} KB</small>
        {!result && <button className="primary-button" disabled={loading} onClick={analyze}>{loading ? 'Analyzing…' : 'Analyze damage'}</button>}
      </div></div>}
      {error && <div className="notice error-notice" role="alert">{error}</div>}
    </section>
    {result && <>
      <section className="content-card"><div className="section-heading"><span className="step-number">02</span>
        <div><h3>Simulated damage result</h3><p>Mock analysis · Overall severity {result.severity}</p></div></div>
        <QuoteTable damages={result.damages} /></section>
      <section className="content-card"><div className="section-heading"><span className="step-number">03</span>
        <div><h3>Inspection details</h3><p>Complete the required fields to save this assessment.</p></div></div>
        <DynamicForm schema={schema} onSubmit={save} submitLabel="Save inspection" busy={saving} /></section>
    </>}
  </>;
}

