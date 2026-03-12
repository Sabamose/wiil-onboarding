import { useTranslation } from '../../i18n/useTranslation';
import Button from '../common/Button';

export default function QuizReview({ questions, answers, language, onBack }) {
  const { t } = useTranslation();

  return (
    <div className="quiz-review fade-in">
      <h2 style={{ marginBottom: 16 }}>{t('quiz.reviewAnswers')}</h2>
      {questions.map((question, index) => {
        const q = question[language] || question.en;
        const userAnswer = answers[index];
        const isCorrect = userAnswer === question.correct;

        return (
          <div key={index} className="quiz-review-item">
            <div className="quiz-review-question">
              {index + 1}. {q.question}
            </div>
            {userAnswer !== undefined && userAnswer !== question.correct && (
              <div className="quiz-review-answer quiz-review-answer--wrong">
                {t('quiz.yourAnswer')}: {q.options[userAnswer]}
              </div>
            )}
            <div className="quiz-review-answer quiz-review-answer--correct">
              {t('quiz.correctAnswer')}: {q.options[question.correct]}
            </div>
          </div>
        );
      })}
      <div style={{ marginTop: 16 }}>
        <Button variant="secondary" onClick={onBack}>← {t('quiz.backToModule')}</Button>
      </div>
    </div>
  );
}
