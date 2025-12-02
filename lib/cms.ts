type Article = {
  slug: string;
  title: string;
  author: string;
  category: string;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
  version: string;
  claims: string[];
  references: { title: string; url: string }[];
  html: string;
};

const MOCK_ARTICLES: Article[] = [
  {
    slug: 'mindset-intentional-living',
    title: 'Mindset: How Intentional Living Turns Momentum Into Mastery',
    author: 'Fitness Applied Editorial',
    category: 'Mindset',
    excerpt: 'A practical framework for choosing your focus and building daily traction.',
    publishedAt: '2025-10-01T12:00:00.000Z',
    updatedAt: '2025-10-02T12:00:00.000Z',
    version: 'v0.1.0',
    claims: [
      'Small, repeatable habits compound faster than sporadic intensity.',
      'Cardiovascular training improves mood via endorphin and endocannabinoid pathways.'
    ],
    references: [
      { title: 'Exercise and mental health (review)', url: 'https://example.org/mental-health-exercise' },
      { title: 'Habit formation mechanisms', url: 'https://example.org/habits' }
    ],
    html: `
      <h2>Why Intentional</h2>
      <p>Pick one focus. Track it daily. Review weekly.</p>
      <h3>Quick Start</h3>
      <ol>
        <li>Choose a single metric (minutes walked, sessions completed).</li>
        <li>Schedule it in your calendar.</li>
        <li>Reflect every Sunday for 5 minutes.</li>
      </ol>
    `
  }
];

export async function getArticleBySlug(slug: string) {
  return MOCK_ARTICLES.find(a => a.slug === slug) || null;
}
