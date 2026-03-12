import { useTranslation } from '../../i18n/useTranslation';
import Button from '../common/Button';

export default function LessonNav({ onPrev, onNext, hasPrev, hasNext, onQuiz, quizReady }) {
  const { t } = useTranslation();

  return (
    <div className="lesson-nav">
      <div>
        {hasPrev && (
          <Button variant="ghost" onClick={onPrev}>
            ← {t('module.prev')}
          </Button>
        )}
      </div>
      <div>
        {hasNext ? (
          <Button variant="primary" onClick={onNext}>
            {t('module.next')} →
          </Button>
        ) : quizReady ? (
          <Button variant="primary" onClick={onQuiz}>
            {t('module.completeQuiz')} →
          </Button>
        ) : null}
      </div>
    </div>
  );
}
