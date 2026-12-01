import type { MetadataRoute } from 'next';
import { verses } from '../lib/gita';

const baseUrl = 'https://getuttar.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [ '/questions', '/questions/how-to-stop-overthinking', '/questions/overthinking-in-hindi', '/questions/how-to-find-peace-of-mind', '/questions/how-to-control-anger', '/questions/relationship-problems', '/questions/toxic-relationship', '/questions/toxic-marriage', '/questions/how-to-move-on-after-breakup', '/questions/how-to-find-purpose-in-life', '/questions/what-is-karma', '/questions/what-is-nishkam-karma', '/questions/karmic-relationships', '/', '/gita', '/gita/library', '/gita/hindi', '/gita/chapters', '/gita/saar/hindi', '/gita/chapter/1', '/gita/chapter/4', '/gita/chapter/6', '/gita/chapter/10', '/gita/chapter/11', '/gita/chapter/15', '/gita/chapter/16', '/ram-shalaka', '/ram-shalaka/how-to-use', '/ram-shalaka/prashnavali-hindi', '/gita/shlok', '/gita/karma-yoga', '/gita/nishkama-karma', '/gita/updesh/hindi', '/guidance', '/guidance/bhagavad-gita-for-anxiety', '/guidance/bhagavad-gita-for-stress', '/guidance/bhagavad-gita-for-money-problems', '/guidance/bhagavad-gita-for-career-confusion', '/guidance/bhagavad-gita-for-anger'];
  return [
    ...pages.map((path) => ({
      url: `${baseUrl}${path}`,
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : 0.8,
    })),
    ...verses.map((verse) => ({
      url: `${baseUrl}/gita/verse/${verse.chapter}/${verse.verse}`,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ];
}
