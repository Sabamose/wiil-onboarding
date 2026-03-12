import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getModule } from '../../data/modules';
import { useProgress } from '../../hooks/useProgress';
import { useTranslation } from '../../i18n/useTranslation';
import ModuleProgress from './ModuleProgress';
import LessonContent from './LessonContent';
import LessonNav from './LessonNav';

export default function ModulePage({ moduleId }) {
  const [currentLesson, setCurrentLesson] = useState(0);
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { viewLesson, allLessonsViewed } = useProgress();
  const module = getModule(moduleId);

  useEffect(() => {
    setCurrentLesson(0);
  }, [moduleId]);

  useEffect(() => {
    if (module) {
      viewLesson(moduleId, currentLesson);
    }
  }, [moduleId, currentLesson, module]);

  if (!module) {
    return <div>Module not found.</div>;
  }

  const quizReady = allLessonsViewed(moduleId);

  const goToLesson = (index) => {
    setCurrentLesson(index);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToQuiz = () => {
    if (quizReady) {
      navigate(`/module/${moduleId}/quiz`);
    }
  };

  return (
    <div className="module-page fade-in">
      <div className="module-page-header">
        <h1>{module.icon} {t(`module.${moduleId}.title`)}</h1>
        <button className="btn btn--ghost" onClick={() => navigate('/')}>
          ← {t('module.back')}
        </button>
      </div>
      <div className="module-page-body">
        <ModuleProgress
          module={module}
          currentLesson={currentLesson}
          onSelectLesson={goToLesson}
          onQuiz={goToQuiz}
        />
        <div>
          <LessonContent moduleId={moduleId} lessonIndex={currentLesson} />
          <LessonNav
            hasPrev={currentLesson > 0}
            hasNext={currentLesson < module.lessonCount - 1}
            onPrev={() => goToLesson(currentLesson - 1)}
            onNext={() => goToLesson(currentLesson + 1)}
            onQuiz={goToQuiz}
            quizReady={quizReady}
          />
        </div>
      </div>
    </div>
  );
}
