import { modules, MODULE_COUNT } from '../../data/modules';
import { useProgress } from '../../hooks/useProgress';
import { useTranslation } from '../../i18n/useTranslation';
import ProgressRing from '../common/ProgressRing';
import ModuleCard from './ModuleCard';

export default function Dashboard() {
  const { t } = useTranslation();
  const { getOverallProgress, getCompletedCount } = useProgress();

  const overall = getOverallProgress();
  const completed = getCompletedCount();

  return (
    <div className="dashboard fade-in">
      <div className="dashboard-header">
        <div className="dashboard-welcome">
          <h1>{t('dashboard.welcome')}</h1>
          <p>{overall === 100 ? t('dashboard.allComplete') : t('dashboard.subtitle')}</p>
        </div>

        <div className="dashboard-stats">
          <ProgressRing value={overall} size={90} strokeWidth={7} />
          <div className="dashboard-stat">
            <div className="dashboard-stat-value">{completed}/{MODULE_COUNT}</div>
            <div className="dashboard-stat-label">{t('dashboard.completed')}</div>
          </div>
        </div>
      </div>

      <div className="module-grid">
        {modules.map((mod) => (
          <ModuleCard key={mod.id} module={mod} />
        ))}
      </div>
    </div>
  );
}
