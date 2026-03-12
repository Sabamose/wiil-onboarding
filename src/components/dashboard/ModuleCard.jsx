import { useNavigate } from 'react-router-dom';
import { useProgress } from '../../hooks/useProgress';
import { useTranslation } from '../../i18n/useTranslation';
import Badge from '../common/Badge';
import ProgressBar from '../common/ProgressBar';

export default function ModuleCard({ module }) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { getModuleStatus, getModuleProgress, isModuleUnlocked } = useProgress();

  const status = getModuleStatus(module.id);
  const progress = getModuleProgress(module.id);
  const unlocked = isModuleUnlocked(module.id);

  const statusLabels = {
    locked: t('dashboard.locked'),
    available: t('dashboard.available'),
    'in-progress': t('dashboard.inProgress'),
    completed: t('dashboard.completedBadge'),
  };

  const lessonProgress = Math.round((progress.lessonsViewed.length / module.lessonCount) * 100);

  const handleClick = () => {
    if (!unlocked) return;
    navigate(`/module/${module.id}`);
  };

  return (
    <div
      className={`module-card fade-in${status === 'locked' ? ' module-card--locked' : ''}${status === 'completed' ? ' module-card--completed' : ''}`}
      onClick={handleClick}
      role="button"
      tabIndex={unlocked ? 0 : -1}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
    >
      <div className="module-card-header">
        <span className="module-card-number">{module.icon}</span>
        <Badge status={status} label={statusLabels[status]} />
      </div>

      <div className="module-card-title">{t(`module.${module.id}.title`)}</div>
      <div className="module-card-desc">{t(`module.${module.id}.desc`)}</div>

      <div className="module-card-meta">
        <span>{module.lessonCount} {t('dashboard.lessons')}</span>
        <span>•</span>
        <span>{module.quizCount} {t('dashboard.questions')}</span>
        <span>•</span>
        <span>{t('dashboard.passRequired')}</span>
      </div>

      <div className="module-card-footer">
        <div className="module-card-progress-label">
          <span>{t('module.lessons')}</span>
          <span>{progress.lessonsViewed.length}/{module.lessonCount}</span>
        </div>
        <ProgressBar
          value={lessonProgress}
          light
          success={status === 'completed'}
        />
      </div>
    </div>
  );
}
