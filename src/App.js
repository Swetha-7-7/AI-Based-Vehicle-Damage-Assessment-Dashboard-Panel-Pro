import React, { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Routes, Route, NavLink, Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Icon from './components/Icon';
import { loadInspections } from './redux/inspectionSlice';
import { signOut } from './redux/authSlice';
import Login from './pages/Login';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Inspections = lazy(() => import('./pages/Inspections'));
const NewInspection = lazy(() => import('./pages/NewInspection'));
const Settings = lazy(() => import('./pages/Settings'));

const navigation = [
  { path: '/', label: 'Dashboard', icon: 'grid' },
  { path: '/inspections', label: 'Inspections', icon: 'list' },
  { path: '/new', label: 'New assessment', icon: 'scan' },
  { path: '/settings', label: 'Widget settings', icon: 'settings' },
];

export default function App() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const { items, loaded, loading, error } = useSelector((s) => s.inspections);
  const user = useSelector((s) => s.auth.user);
  const [query, setQuery] = useState('');
  const [panel, setPanel] = useState('');
  const [menu, setMenu] = useState(false);
  const pending = useMemo(() => items.filter((i) => i.status === 'Pending'), [items]);
  const current = navigation.find((p) => p.path === pathname);

  useEffect(() => {
    if (user && !loaded && !loading && !error) dispatch(loadInspections());
  }, [dispatch, user, loaded, loading, error]);
  useEffect(() => {
    setPanel('');
    setMenu(false);
    setQuery(pathname === '/inspections' ? new URLSearchParams(search).get('q') || '' : '');
  }, [pathname, search]);

  const submitSearch = (e) => {
    e.preventDefault();
    navigate('/inspections?q=' + encodeURIComponent(query.trim()));
  };

  if (!user) return <Login />;

  return <div className="app-shell">
    <aside className={'sidebar' + (menu ? ' sidebar-open' : '')}>
      <Link className="brand" to="/">
        <span className="brand-mark"><Icon name="gridmark" size={27} /></span>
        <span><strong>Panel<span>Pro</span></strong><small>WORKSPACE</small></span>
      </Link>
      <div className="nav-label">WORKSPACE</div>
      <nav className="side-nav" aria-label="Workspace navigation">
        {navigation.slice(0, 3).map((p) => <NavLink key={p.path} to={p.path} end>
          <Icon name={p.icon} /><span>{p.label}</span>
        </NavLink>)}
      </nav>
      <div className="nav-label manage-label">PREFERENCES</div>
      <nav className="side-nav" aria-label="Preferences">
        <NavLink to="/settings"><Icon name="settings" /><span>Widget settings</span></NavLink>
      </nav>
      <div className="side-bottom">
        <div className="engine-card">
          <span className="engine-icon"><Icon name="spark" size={19} /></span>
          <strong>AI assessment</strong>
          <span className="engine-status"><i /> Simulation ready</span>
        </div>
        <div className="side-footer">PanelPro <span>·</span> Workspace v1.0</div>
      </div>
    </aside>
    <div className="workspace">
      <div className="topbar">
        <button className="icon-button mobile-menu" aria-label="Toggle navigation" onClick={() => setMenu(!menu)}><Icon name="list" /></button>
        <div className="breadcrumb-line"><span>Workspace</span><Icon name="chevron" size={15} /><strong>{current?.label || 'Dashboard'}</strong></div>
        <div className="top-actions">
          <form className="global-search" onSubmit={submitSearch}>
            <Icon name="search" size={18} />
            <input aria-label="Search inspections" placeholder="Search inspections..." value={query} onChange={(e) => setQuery(e.target.value)} />
            <button type="submit" className="search-key" aria-label="Submit search">↵</button>
          </form>
          <div className="popover-wrap">
            <button className="icon-button notification" aria-label="Pending notifications" aria-expanded={panel === 'notifications'} onClick={() => setPanel(panel === 'notifications' ? '' : 'notifications')}>
              <Icon name="bell" />{pending.length > 0 && <i />}
            </button>
            {panel === 'notifications' && <div className="floating-panel">
              <strong>Pending inspections</strong>
              {pending.slice(0, 4).map((i) => <Link key={i.id} to={'/inspections?q=' + i.id}>{i.vehicle} <small>{i.id}</small></Link>)}
              <Link to="/inspections?status=Pending">View all pending →</Link>
            </div>}
          </div>
          <div className="popover-wrap">
            <button className="profile" aria-label="Account menu" aria-expanded={panel === 'account'}
              onClick={() => setPanel(panel === 'account' ? '' : 'account')}>
              <span className="avatar">{user.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</span>
              <span><strong>{user.name}</strong><small>{user.role}</small></span>
            </button>
            {panel === 'account' && <div className="floating-panel">
              <strong>{user.email}</strong>
              <button className="signout-button" onClick={() => { setPanel(''); dispatch(signOut()); }}>Sign out</button>
            </div>}
          </div>
        </div>
      </div>
      <main className="main-content">
        {error && <div className="notice">Could not load inspections. <button onClick={() => dispatch(loadInspections())}>Retry</button></div>}
        <Suspense fallback={<p>Loading workspace…</p>}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/inspections" element={<Inspections />} />
            <Route path="/new" element={<NewInspection />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  </div>;
}
