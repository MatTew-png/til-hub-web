---
title: "Week 1–2 Spec: til-hub-web"
date: 2026-12-19
track: fullstack
tags: [spec, astro, typescript, tailwind, mini-project]
summary: "สเปก 1 หน้าสำหรับสร้างเว็บอ่านและค้นหาโน้ต TIL ของตัวเองด้วย Astro + TypeScript + Tailwind"
---

## 1. เป้าหมาย (Goal)
สร้างเว็บ Dashboard ส่วนตัวสำหรับอ่านและค้นหาโน้ต Markdown จาก `til-knowledge-base` ให้เปิดดูความรู้ของตัวเองได้เร็ว สวย และใช้งานได้จริงทุกวัน

## 2. ขอบเขตฟีเจอร์ (Max 3 Core Features)
1. **Markdown Reader & Index**: อ่านไฟล์ `.md` พร้อม Frontmatter (`title`, `date`, `track`, `tags`) แสดงรายการเรียงตามวันล่าสุด
2. **Track Filter + Instant Search**: กรองตาม 4 Track และค้นหาคำในหัวข้อ/Tag แบบทันทีฝั่ง Client
3. **Clean Reading UX**: รองรับ Dark Mode, Syntax Highlighting และปุ่ม Copy Code

## 3. ตัวอย่าง Frontmatter Schema (Astro 5 Content Layer)
```ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const til = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/til' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    track: z.enum(['fullstack', 'ai-automation', 'enterprise-ba', 'gamedev-tools']),
    tags: z.array(z.string()).default([]),
  }),
});
```

## 4. Key Takeaway
- การจำกัด Scope ไว้ไม่เกิน 3 ฟีเจอร์หลักช่วยให้ขึ้น MVP ที่ใช้งานได้จริงภายในไม่กี่วัน และไม่ค้างคา
