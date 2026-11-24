export default function feedbackLimit() {}

export const config = {
  path: ['/feedback', '/api/feedback'],
  rateLimit: {
    windowLimit: 30,
    windowSize: 60,
    aggregateBy: ['ip', 'domain'],
  },
};
