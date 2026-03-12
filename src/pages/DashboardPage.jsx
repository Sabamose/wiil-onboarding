import { useOutletContext } from 'react-router-dom';
import Header from '../components/layout/Header';
import Dashboard from '../components/dashboard/Dashboard';
import { useTranslation } from '../i18n/useTranslation';

export default function DashboardPage() {
  const { onMenuClick } = useOutletContext();
  const { t } = useTranslation();

  return (
    <>
      <Header title="Wiil Academy" onMenuClick={onMenuClick} />
      <div className="app-content">
        <Dashboard />
      </div>
    </>
  );
}
