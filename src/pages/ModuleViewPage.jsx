import { useParams, useNavigate, useOutletContext } from 'react-router-dom';
import Header from '../components/layout/Header';
import ModulePage from '../components/module/ModulePage';
import { useTranslation } from '../i18n/useTranslation';
import { useProgress } from '../hooks/useProgress';

export default function ModuleViewPage() {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const { onMenuClick } = useOutletContext();
  const { t } = useTranslation();
  const { isModuleUnlocked } = useProgress();

  const id = parseInt(moduleId, 10);

  if (!isModuleUnlocked(id)) {
    navigate('/');
    return null;
  }

  return (
    <>
      <Header
        title={t(`module.${id}.title`)}
        breadcrumb={`Module ${id}`}
        onMenuClick={onMenuClick}
      />
      <div className="app-content">
        <ModulePage moduleId={id} />
      </div>
    </>
  );
}
