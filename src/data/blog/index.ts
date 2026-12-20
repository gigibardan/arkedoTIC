import { BlogArticle, BlogCategoryId } from './types';
import { BLOG_BATCH_1 } from './batch1';
import { BLOG_BATCH_2 } from './batch2';
import { BLOG_BATCH_3 } from './batch3';
import { BLOG_BATCH_4 } from './batch4';
import { BLOG_BATCH_5 } from './batch5';
import { BLOG_BATCH_6 } from './batch6';
import { BLOG_BATCH_7 } from './batch7';
import { BLOG_BATCH_8 } from './batch8';
import { BLOG_BATCH_9 } from './batch9';
import { BLOG_BATCH_10 } from './batch10';
import { BLOG_BATCH_11 } from './batch11';
import { BLOG_BATCH_12 } from './batch12';
import { BLOG_BATCH_13 } from './batch13';
import { BLOG_BATCH_14 } from './batch14';
import { BLOG_BATCH_15 } from './batch15';
import { BLOG_BATCH_16 } from './batch16';
import { BLOG_BATCH_17 } from './batch17';
import { BLOG_BATCH_18 } from './batch18';
import { BLOG_BATCH_19 } from './batch19';
import { BLOG_BATCH_20 } from './batch20';

export type {
  BlogArticle,
  BlogCategoryId,
  BlogLangContent,
  BlogSection,
  BlogFaq,
  BlogInternalLink,
  BlogTable,
  BlogCodeBlock,
  BlogCallout,
} from './types';

export const BLOG_ARTICLES: BlogArticle[] = [
  ...BLOG_BATCH_1,
  ...BLOG_BATCH_2,
  ...BLOG_BATCH_3,
  ...BLOG_BATCH_4,
  ...BLOG_BATCH_5,
  ...BLOG_BATCH_6,
  ...BLOG_BATCH_7,
  ...BLOG_BATCH_8,
  ...BLOG_BATCH_9,
  ...BLOG_BATCH_10,
  ...BLOG_BATCH_11,
  ...BLOG_BATCH_12,
  ...BLOG_BATCH_13,
  ...BLOG_BATCH_14,
  ...BLOG_BATCH_15,
  ...BLOG_BATCH_16,
  ...BLOG_BATCH_17,
  ...BLOG_BATCH_18,
  ...BLOG_BATCH_19,
  ...BLOG_BATCH_20,
];

export const BLOG_CATEGORIES: { id: BlogCategoryId | 'all'; labelRo: string; labelEn: string }[] = [
  { id: 'all', labelRo: 'Toate ghidurile', labelEn: 'All Guides' },
  { id: 'ai-skills', labelRo: 'AI & Competențe', labelEn: 'AI & Literacy' },
  { id: 'cpp-algorithms', labelRo: 'C++ & Algoritmi', labelEn: 'C++ & Algorithms' },
  { id: 'excel-office', labelRo: 'Excel & Birotică', labelEn: 'Excel & Office' },
  { id: 'cyber-safety', labelRo: 'Siguranță Online', labelEn: 'Cyber Safety' },
  { id: 'robotics-iot', labelRo: 'Robotică & IoT', labelEn: 'Robotics & IoT' },
  { id: 'parents-teachers', labelRo: 'Părinți & Profesori', labelEn: 'Parents & Teachers' },
];

export function findBlogArticleBySlug(slug: string | null | undefined): BlogArticle | undefined {
  if (!slug) return undefined;
  const clean = slug.replace(/^\/+|\/+$/g, '').toLowerCase();
  return BLOG_ARTICLES.find(
    (a) => a.ro.slug.toLowerCase() === clean || a.en.slug.toLowerCase() === clean || a.id.toLowerCase() === clean
  );
}

export function getRelatedBlogArticles(currentId: string, limit = 3): BlogArticle[] {
  const current = BLOG_ARTICLES.find((a) => a.id === currentId);
  const others = BLOG_ARTICLES.filter((a) => a.id !== currentId);
  if (!current) return others.slice(0, limit);
  const sorted = [...others].sort((a, b) => {
    const aSame = a.category === current.category ? 1 : 0;
    const bSame = b.category === current.category ? 1 : 0;
    return bSame - aSame;
  });
  return sorted.slice(0, limit);
}

export const BLOG_CATEGORY_OG_IMAGES: Record<BlogCategoryId, string> = {
  'ai-skills': '/assets/og-cat-ai-skills.jpg',
  'cpp-algorithms': '/assets/og-cat-cpp-algorithms.jpg',
  'excel-office': '/assets/og-cat-excel-office.jpg',
  'cyber-safety': '/assets/og-cat-cyber-safety.jpg',
  'robotics-iot': '/assets/og-cat-robotics-iot.jpg',
  'parents-teachers': '/assets/og-cat-parents-teachers.jpg',
};

export function getBlogCategoryOgImage(category: BlogCategoryId | undefined, absolute = false): string {
  const relPath = (category && BLOG_CATEGORY_OG_IMAGES[category]) || '/assets/og-blog.jpg';
  return absolute ? `https://www.arkyedu.com${relPath}` : relPath;
}

