import { useTranslation } from '../../i18n/useTranslation';
import { useProgress } from '../../hooks/useProgress';

export default function ModuleProgress({ module, currentLesson, onSelectLesson, onQuiz }) {
  const { t } = useTranslation();
  const { getModuleProgress, allLessonsViewed } = useProgress();
  const progress = getModuleProgress(module.id);
  const quizReady = allLessonsViewed(module.id);

  return (
    <div className="module-progress">
      <div className="module-progress-title">{t('module.lessons')}</div>
      <div className="module-progress-list">
        {module.lessons.map((lesson, index) => {
          const isViewed = progress.lessonsViewed.includes(index);
          const isActive = currentLesson === index;

          return (
            <button
              key={lesson.id}
              className={`module-progress-item${isActive ? ' active' : ''}${isViewed ? ' viewed' : ''}`}
              onClick={() => onSelectLesson(index)}
            >
              <span className="module-progress-dot" />
              <span>{index + 1}. {t(`module.${module.id}.lesson.${index + 1}`) || `Lesson ${index + 1}`}</span>
            </button>
          );
        })}
      </div>
      <div className="module-progress-quiz">
        <button
          className={`module-progress-item${quizReady ? '' : ' locked'}`}
          onClick={onQuiz}
          disabled={!quizReady}
        >
          <span className="module-progress-dot" style={progress.quizPassed ? { background: 'var(--color-success)' } : {}} />
          <span>{quizReady ? t('module.quiz') : t('module.quizLocked')}</span>
        </button>
      </div>
    </div>
  );
}
