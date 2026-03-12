import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { ProgressProvider } from './context/ProgressContext';
import AppLayout from './components/layout/AppLayout';
import DashboardPage from './pages/DashboardPage';
import ModuleViewPage from './pages/ModuleViewPage';
import QuizViewPage from './pages/QuizViewPage';

export default function App() {
  return (
    <LanguageProvider>
      <ProgressProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/module/:moduleId" element={<ModuleViewPage />} />
              <Route path="/module/:moduleId/quiz" element={<QuizViewPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ProgressProvider>
    </LanguageProvider>
  );
}
