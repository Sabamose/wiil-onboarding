export const MODULE_COUNT = 6;

export const modules = [
  {
    id: 1,
    icon: '👋',
    lessonCount: 4,
    quizCount: 5,
    lessons: [
      { id: 'what-is-wiil' },
      { id: 'problem-we-solve' },
      { id: 'wiil-vision' },
      { id: 'who-we-serve' },
    ],
  },
  {
    id: 2,
    icon: '📱',
    lessonCount: 4,
    quizCount: 4,
    lessons: [
      { id: 'phone-assistant' },
      { id: 'web-assistant' },
      { id: 'sms-mobile' },
      { id: 'omnichannel' },
    ],
  },
  {
    id: 3,
    icon: '⚙️',
    lessonCount: 4,
    quizCount: 4,
    lessons: [
      { id: 'appointments-scheduling' },
      { id: 'products-orders' },
      { id: 'reservations-property' },
      { id: 'contacts-crm-inventory' },
    ],
  },
  {
    id: 4,
    icon: '🎯',
    lessonCount: 5,
    quizCount: 5,
    lessons: [
      { id: 'healthcare-pitch' },
      { id: 'hospitality-restaurants' },
      { id: 'retail-auto-beauty' },
      { id: 'realestate-professional' },
      { id: 'handling-objections' },
    ],
  },
  {
    id: 5,
    icon: '💰',
    lessonCount: 4,
    quizCount: 4,
    lessons: [
      { id: 'pricing-tiers' },
      { id: 'talking-pricing' },
      { id: 'competitive-landscape' },
      { id: 'closing-deal' },
    ],
  },
  {
    id: 6,
    icon: '🔧',
    lessonCount: 4,
    quizCount: 3,
    lessons: [
      { id: 'architecture' },
      { id: 'wiil-console' },
      { id: 'api-sdk' },
      { id: 'live-demo' },
    ],
  },
];

export function getModule(id) {
  return modules.find((m) => m.id === id);
}

export function getLessonCount(moduleId) {
  const m = getModule(moduleId);
  return m ? m.lessonCount : 0;
}

export function getQuizCount(moduleId) {
  const m = getModule(moduleId);
  return m ? m.quizCount : 0;
}
