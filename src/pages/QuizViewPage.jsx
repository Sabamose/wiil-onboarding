import { useParams, useNavigate, useOutletContext } from 'react-router-dom';
import Header from '../components/layout/Header';
import QuizPage from '../components/quiz/QuizPage';
import { useTranslation } from '../i18n/useTranslation';
import { useProgress } from '../hooks/useProgress';

export default function QuizViewPage() {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const { onMenuClick } = useOutletContext();
  const { t } = useTranslation();
  const { isModuleUnlocked, allLessonsViewed } = useProgress();

  const id = parseInt(moduleId, 10);

  if (!isModuleUnlocked(id) || !allLessonsViewed(id)) {
    navigate(`/module/${id}`);
    return null;
  }

  return (
    <>
      <Header
        title={`${t('quiz.title')}`}
        breadcrumb={`Module ${id} — ${t(`module.${id}.title`)}`}
        onMenuClick={onMenuClick}
      />
      <div className="app-content">
        <QuizPage moduleId={id} />
      </div>
    </>
  );
}
