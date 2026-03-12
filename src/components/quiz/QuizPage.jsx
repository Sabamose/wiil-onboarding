import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuiz } from '../../hooks/useQuiz';
import { useProgress } from '../../hooks/useProgress';
import { useTranslation } from '../../i18n/useTranslation';
import { MODULE_COUNT } from '../../data/modules';
import ProgressBar from '../common/ProgressBar';
import Button from '../common/Button';
import QuizQuestion from './QuizQuestion';
import QuizResults from './QuizResults';
import QuizReview from './QuizReview';

export default function QuizPage({ moduleId }) {
  const navigate = useNavigate();
  const { t, language } = useTranslation();
  const { completeQuiz } = useProgress();
  const [showReview, setShowReview] = useState(false);
  const {
    currentQuestion,
    currentIndex,
    totalQuestions,
    selectedOption,
    isSubmitted,
    isComplete,
    answers,
    selectOption,
    submitAnswer,
    nextQuestion,
    getScore,
    isPassed,
    retry,
    questions,
  } = useQuiz(moduleId);

  const handleNext = () => {
    if (currentIndex === totalQuestions - 1) {
      // Last question — complete the quiz
      const score = getScore();
      const passed = isPassed();
      completeQuiz(moduleId, score.percentage, passed);
    }
    nextQuestion();
  };

  if (showReview) {
    return (
      <div className="quiz-page fade-in">
        <QuizReview
          questions={questions}
          answers={answers}
          language={language}
          onBack={() => setShowReview(false)}
        />
      </div>
    );
  }

  if (isComplete) {
    const score = getScore();
    const passed = isPassed();
    const hasNext = moduleId < MODULE_COUNT;

    return (
      <div className="quiz-page fade-in">
        <QuizResults
          score={score}
          passed={passed}
          onRetry={retry}
          onReview={() => setShowReview(true)}
          onBack={() => navigate('/')}
          onNext={() => navigate(`/module/${moduleId + 1}`)}
          hasNext={hasNext}
        />
      </div>
    );
  }

  return (
    <div className="quiz-page fade-in">
      <div className="quiz-header">
        <h1>{t('quiz.title')}: {t(`module.${moduleId}.title`)}</h1>
        <p>{t('quiz.question')} {currentIndex + 1} {t('quiz.of')} {totalQuestions}</p>
      </div>

      <div className="quiz-progress">
        <ProgressBar value={((currentIndex + 1) / totalQuestions) * 100} light />
      </div>

      <QuizQuestion
        question={currentQuestion}
        language={language}
        selectedOption={selectedOption}
        isSubmitted={isSubmitted}
        onSelect={selectOption}
      />

      <div className="quiz-actions">
        <Button variant="ghost" onClick={() => navigate(`/module/${moduleId}`)}>
          ← {t('quiz.backToModule')}
        </Button>
        {!isSubmitted ? (
          <Button
            variant="primary"
            onClick={submitAnswer}
            disabled={selectedOption === null}
          >
            {t('quiz.submit')}
          </Button>
        ) : (
          <Button variant="primary" onClick={handleNext}>
            {currentIndex < totalQuestions - 1 ? t('quiz.next') + ' →' : t('quiz.results') + ' →'}
          </Button>
        )}
      </div>
    </div>
  );
}
