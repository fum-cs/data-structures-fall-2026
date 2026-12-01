import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  output: 'static',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
  integrations: [
    starlight({
      title: 'Data Structures & Algorithms',
      description: 'A bilingual learning resource for data structures and algorithm fundamentals.',
      locales: {
        root: {
          label: 'فارسی',
          lang: 'fa',
          dir: 'rtl',
        },
        en: {
          label: 'English',
          lang: 'en',
          dir: 'ltr',
        },
      },
      sidebar: [
        {
          label: 'راهنمای درس',
          translations: { en: 'Course guide' },
          items: ['course-overview'],
        },
        {
          label: 'لکچرها',
          translations: { en: 'Lectures' },
          items: [{ autogenerate: { directory: 'lectures' } }],
        },
        {
          label: 'تمرین‌ها',
          translations: { en: 'Exercises' },
          items: [{ autogenerate: { directory: 'exercises' } }],
        },
        {
          label: 'پاسخ‌های منتخب',
          translations: { en: 'Selected solutions' },
          items: [{ autogenerate: { directory: 'solutions' } }],
        },
        {
          label: 'پروژه‌ها',
          translations: { en: 'Projects' },
          items: [{ autogenerate: { directory: 'projects' } }],
        },
        {
          label: 'آزمایشگاه الگوریتم',
          translations: { en: 'Algorithm lab' },
          items: [{ autogenerate: { directory: 'algorithm-lab' } }],
        },
        {
          label: 'واژه‌نامه',
          translations: { en: 'Glossary' },
          items: [{ autogenerate: { directory: 'glossary' } }],
        },
        {
          label: 'منابع',
          translations: { en: 'References' },
          items: [{ autogenerate: { directory: 'references' } }],
        },
      ],
      customCss: ['./src/styles/custom.css'],
    }),
  ],
});
