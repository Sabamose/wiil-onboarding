import { useNavigate, useLocation } from 'react-router-dom';

export default function MobileNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <nav className="mobile-nav">
      <button
        className={`mobile-nav-item${isHome ? ' active' : ''}`}
        onClick={() => navigate('/')}
      >
        <span className="mobile-nav-icon">📊</span>
        Dashboard
      </button>
      <button
        className={`mobile-nav-item${!isHome ? ' active' : ''}`}
        onClick={() => navigate('/')}
      >
        <span className="mobile-nav-icon">📚</span>
        Modules
      </button>
    </nav>
  );
}
