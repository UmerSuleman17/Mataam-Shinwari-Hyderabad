export default function adminLimit() {}

export const config = {
  path: '/admin/*',
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
