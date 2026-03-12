import { createContext, useReducer, useEffect } from 'react';
import { loadProgress, saveProgress } from '../utils/storage';
import { MODULE_COUNT, getLessonCount, getQuizCount } from '../data/modules';

const initialState = {
  // { [moduleId]: { lessonsViewed: [0, 1, ...], quizScore: null, quizPassed: false } }
  modules: {},
};

function createModuleState() {
  return { lessonsViewed: [], quizScore: null, quizPassed: false };
}

function reducer(state, action) {
  switch (action.type) {
    case 'VIEW_LESSON': {
      const { moduleId, lessonIndex } = action;
      const mod = state.modules[moduleId] || createModuleState();
      const viewed = mod.lessonsViewed.includes(lessonIndex)
        ? mod.lessonsViewed
        : [...mod.lessonsViewed, lessonIndex];
      return {
        ...state,
        modules: { ...state.modules, [moduleId]: { ...mod, lessonsViewed: viewed } },
      };
    }
    case 'COMPLETE_QUIZ': {
      const { moduleId, score, passed } = action;
      const mod = state.modules[moduleId] || createModuleState();
      return {
        ...state,
        modules: { ...state.modules, [moduleId]: { ...mod, quizScore: score, quizPassed: passed } },
      };
    }
    case 'RESET':
      return initialState;
    case 'LOAD':
      return action.state;
    default:
      return state;
  }
}

export const ProgressContext = createContext();

export function ProgressProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState, () => {
    const saved = loadProgress();
    return saved || initialState;
  });

  useEffect(() => {
    saveProgress(state);
  }, [state]);

  const viewLesson = (moduleId, lessonIndex) => {
    dispatch({ type: 'VIEW_LESSON', moduleId, lessonIndex });
  };

  const completeQuiz = (moduleId, score, passed) => {
    dispatch({ type: 'COMPLETE_QUIZ', moduleId, score, passed });
  };

  const resetProgress = () => {
    dispatch({ type: 'RESET' });
  };

  const getModuleProgress = (moduleId) => {
    return state.modules[moduleId] || createModuleState();
  };

  const isModuleUnlocked = (moduleId) => {
    if (moduleId === 1) return true;
    const prev = state.modules[moduleId - 1];
    return prev?.quizPassed === true;
  };

  const isModuleCompleted = (moduleId) => {
    const mod = state.modules[moduleId];
    return mod?.quizPassed === true;
  };

  const getModuleStatus = (moduleId) => {
    if (!isModuleUnlocked(moduleId)) return 'locked';
    const mod = state.modules[moduleId];
    if (!mod) return 'available';
    if (mod.quizPassed) return 'completed';
    if (mod.lessonsViewed.length > 0 || mod.quizScore !== null) return 'in-progress';
    return 'available';
  };

  const allLessonsViewed = (moduleId) => {
    const mod = state.modules[moduleId];
    if (!mod) return false;
    return mod.lessonsViewed.length >= getLessonCount(moduleId);
  };

  const getOverallProgress = () => {
    let completed = 0;
    for (let i = 1; i <= MODULE_COUNT; i++) {
      if (isModuleCompleted(i)) completed++;
    }
    return Math.round((completed / MODULE_COUNT) * 100);
  };

  const getCompletedCount = () => {
    let count = 0;
    for (let i = 1; i <= MODULE_COUNT; i++) {
      if (isModuleCompleted(i)) count++;
    }
    return count;
  };

  return (
    <ProgressContext.Provider value={{
      state,
      viewLesson,
      completeQuiz,
      resetProgress,
      getModuleProgress,
      isModuleUnlocked,
      isModuleCompleted,
      getModuleStatus,
      allLessonsViewed,
      getOverallProgress,
      getCompletedCount,
    }}>
      {children}
    </ProgressContext.Provider>
  );
}
