import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string().optional(),
      // 旧文章只有日期（2026-09-23），后台新文章带时间
      // （2027-01-01T03:02:00，无时区时按 Asia/Shanghai 理解）
      pubDate: z.union([z.date(), z.string()]),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    })
    .transform((data) => {
      const raw = data.pubDate;
      let date: Date;
      let hasTime: boolean;
      if (typeof raw === 'string') {
        hasTime = /\d{2}:\d{2}/.test(raw);
        const normalized =
          hasTime && !/(Z|[+-]\d{2}:?\d{2})$/.test(raw.trim())
            ? `${raw.trim().replace(' ', 'T')}+08:00`
            : raw;
        date = new Date(normalized);
      } else {
        // YAML 把无引号日期解析成 Date：纯日期是 UTC 午夜
        hasTime = !(
          raw.getUTCHours() === 0 &&
          raw.getUTCMinutes() === 0 &&
          raw.getUTCSeconds() === 0
        );
        date = raw;
      }
      return { ...data, pubDate: date, pubDateHasTime: hasTime };
    }),
});

export const collections = { posts };
