import { useTranslation } from '../../i18n/useTranslation';
import Button from '../common/Button';

export default function QuizResults({ score, passed, onRetry, onReview, onBack, onNext, hasNext }) {
  const { t } = useTranslation();

  return (
    <div className="quiz-results fade-in">
      <div className="quiz-results-icon">{passed ? '🎉' : '📚'}</div>
      <h2>{passed ? t('quiz.passed') : t('quiz.failed')}</h2>
      <div className={`quiz-results-score ${passed ? 'pass' : 'fail'}`}>
        {score.percentage}%
      </div>
      <p>
        {score.correct}/{score.total} — {passed ? t('quiz.passMessage') : t('quiz.failMessage')}
      </p>
      <div className="quiz-results-actions">
        {passed ? (
          <>
            <Button variant="secondary" onClick={onReview}>{t('quiz.reviewAnswers')}</Button>
            {hasNext ? (
              <Button variant="primary" onClick={onNext}>{t('module.nextModule')} →</Button>
            ) : (
              <Button variant="primary" onClick={onBack}>{t('quiz.backToDashboard')}</Button>
            )}
          </>
        ) : (
          <>
            <Button variant="secondary" onClick={onReview}>{t('quiz.reviewAnswers')}</Button>
            <Button variant="primary" onClick={onRetry}>{t('quiz.retry')}</Button>
          </>
        )}
      </div>
    </div>
  );
}
