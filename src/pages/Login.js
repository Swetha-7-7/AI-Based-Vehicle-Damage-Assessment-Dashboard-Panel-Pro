import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setSession } from '../redux/authSlice';
import { mockApi } from '../api/mockApi';
import Icon from '../components/Icon';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function signIn(address, pass) {
    setBusy(true); setError('');
    try {
      const user = await mockApi.signIn(address, pass);
      dispatch(setSession(user));
      if (window.location.pathname === '/login') navigate('/', { replace: true });
    } catch { setError('Email or password does not match the demo account.'); }
    finally { setBusy(false); }
  }
  return <div className="login-screen">
    <section className="login-visual">
      <div className="brand login-brand"><span className="brand-mark"><Icon name="gridmark" size={27} /></span>
        <span><strong>Panel<span>Pro</span></strong><small>WORKSPACE</small></span></div>
      <div className="login-art"><img src="/vehicle.svg" alt="" /></div>
      <div className="login-message"><div className="hero-tag"><Icon name="spark" size={14} /> AI ASSESSMENT STUDIO</div>
        <h1>Vehicle assessment workspace</h1><p>Review damage assessments, manage inspections and prepare repair estimates.</p></div>
    </section>
    <section className="login-form-area"><div className="login-form-card">
      <div className="eyebrow">WORKSPACE</div><h2>Sign in to PanelPro</h2>
      <p>Access the workshop assessment dashboard.</p>
      <form onSubmit={(e) => { e.preventDefault(); signIn(email.trim().toLowerCase(), password); }}>
        <div className="form-field"><label htmlFor="login-email">Email address</label>
          <input id="login-email" type="email" autoComplete="username" required value={email} placeholder="you@example.com" onChange={(e) => setEmail(e.target.value)} /></div>
        <div className="form-field"><label htmlFor="login-password">Password</label>
          <input id="login-password" type="password" autoComplete="current-password" required value={password} placeholder="Enter password" onChange={(e) => setPassword(e.target.value)} /></div>
        {error && <div className="notice error-notice" role="alert">{error}</div>}
        <button className="primary-button" disabled={busy} type="submit">{busy ? 'Signing in…' : 'Sign in'} <Icon name="arrow" size={17} /></button>
      </form>
      <div className="demo-login"><strong>Explore the demo</strong><small>swetha@panelpro.in · Panel@123</small>
        <button className="secondary-button" disabled={busy} onClick={() => signIn('swetha@panelpro.in', 'Panel@123')}>Continue with demo account</button></div>
      <small className="login-note">Simulated sign-in for this assessment.</small>
    </div></section>
  </div>;
}

