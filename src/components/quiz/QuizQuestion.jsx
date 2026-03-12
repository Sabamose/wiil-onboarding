import { useTranslation } from '../../i18n/useTranslation';

export default function QuizQuestion({ question, language, selectedOption, isSubmitted, onSelect }) {
  const q = question[language] || question.en;

  return (
    <div className="quiz-card fade-in">
      <div className="quiz-question-text">{q.question}</div>
      <div className="quiz-options">
        {q.options.map((option, index) => {
          let className = 'quiz-option';
          if (isSubmitted) {
            className += ' quiz-option--disabled';
            if (index === question.correct) {
              className += ' quiz-option--correct';
            } else if (index === selectedOption && index !== question.correct) {
              className += ' quiz-option--incorrect';
            }
          } else if (index === selectedOption) {
            className += ' quiz-option--selected';
          }

          return (
            <button
              key={index}
              className={className}
              onClick={() => !isSubmitted && onSelect(index)}
              disabled={isSubmitted}
            >
              <span className="quiz-option-radio">
                {isSubmitted && index === question.correct && '✓'}
                {isSubmitted && index === selectedOption && index !== question.correct && '✗'}
              </span>
              <span>{option}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
