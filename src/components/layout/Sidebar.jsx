import { useNavigate, useLocation } from 'react-router-dom';
import { modules } from '../../data/modules';
import { useProgress } from '../../hooks/useProgress';
import { useTranslation } from '../../i18n/useTranslation';
import ProgressBar from '../common/ProgressBar';

export default function Sidebar({ open, onClose }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const { getModuleStatus, getOverallProgress, isModuleUnlocked } = useProgress();

  const handleNav = (moduleId) => {
    if (!isModuleUnlocked(moduleId)) return;
    navigate(`/module/${moduleId}`);
    onClose?.();
  };

  const handleDashboard = () => {
    navigate('/');
    onClose?.();
  };

  const overallProgress = getOverallProgress();

  return (
    <>
      <div className={`sidebar-overlay${open ? ' visible' : ''}`} onClick={onClose} />
      <aside className={`sidebar${open ? ' open' : ''}`}>
        <div className="sidebar-logo" onClick={handleDashboard} style={{ cursor: 'pointer' }}>
          <img src="/favicon.svg" alt="Wiil" />
          <div className="sidebar-logo-text">
            <div className="sidebar-logo-title">Wiil Academy</div>
            <div className="sidebar-logo-subtitle">Sales Onboarding</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {modules.map((mod) => {
            const status = getModuleStatus(mod.id);
            const isActive = location.pathname.startsWith(`/module/${mod.id}`);
            const isLocked = status === 'locked';

            return (
              <button
                key={mod.id}
                className={`sidebar-item${isActive ? ' active' : ''}${status === 'completed' ? ' completed' : ''}${isLocked ? ' locked' : ''}`}
                onClick={() => handleNav(mod.id)}
                disabled={isLocked}
              >
                <span className="sidebar-item-number">
                  {status === 'completed' ? '✓' : mod.id}
                </span>
                <span className="sidebar-item-label">{t(`module.${mod.id}.title`)}</span>
                {isLocked && <span className="sidebar-item-lock">🔒</span>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-progress">
          <div className="sidebar-progress-label">
            <span>{t('sidebar.progress')}</span>
            <span>{overallProgress}%</span>
          </div>
          <ProgressBar value={overallProgress} />
        </div>
      </aside>
    </>
  );
}
