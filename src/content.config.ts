import { defineCollection, z } from "astro:content"
import { glob } from "astro/loaders"
import { toolCategories } from "./lib/tool-categories"

/**
 * Events
 * - Drupal の /eventlist に出てくる「イベント」だけを格納
 * - ファイル名 = node id (例: 1038.md)
 * - URL: /events/1038/
 */
export const events = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/events" }),
    schema: z.object({
        title: z.string(),

        // 開催日時(ISO 8601 形式)
        start: z.string(),
        end: z.string().optional(),

        // 表示用テキスト(Drupalの「場所」「主催者」)
        venue_text: z.string().optional(),
        organizer: z.string().optional(),

        // Drupalの taxonomy / project 相当
        project: z.string().optional(),

        // 地図用(/events/map)
        latitude: z.number().optional(),
        longitude: z.number().optional(),

        // アイキャッチ画像 (Drupal の 「フィーチャーイメージ」)
        featured_image: z.string().optional(),

        // 元URL(検証・トレース用)
        source_url: z.string().url().optional(),

        // 画像
        hero_image: z.string().optional(),
        attachments: z.array(z.string()).optional(),

        // 下書き・非公開制御(将来用)
        draft: z.boolean().optional().default(false),
    }),
})

/**
 * Pages
 * - ガイド、固定ページ用
 * - 旧 /node/xxx を /guide/... や /about/... に集約
 */
export const pages = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
    schema: z.object({
        title: z.string(),

        // 明示的にURLを切りたい場合に使用
        slug: z.string().optional(),

        // 旧 Drupal の /node/xxx を受けるためのID
        legacy_node_id: z.string().optional(),

        // お知らせ一覧用。未指定の旧ページはタイトルをもとに分類する。
        category: z.string().trim().min(1).optional(),

        // ナビ表示順など (任意)
        order: z.number().optional(),

        // 画像
        hero_image: z.string().optional(),
        attachments: z.array(z.string()).optional(),

        updated: z.string().optional(),
        date: z.string().optional(),

        // 下書き・非公開制御(将来用)
        draft: z.boolean().optional().default(false),
    }),
})

/** External articles, managed separately from events and site notices. */
export const articles = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
    schema: z.object({
        title: z.string(),
        url: z.string().url().refine((value) => /^https?:\/\//.test(value), "HTTP(S) URL required"),
        summary: z.string(),
        added_date: z.string().date(),
        published_date: z.string().date().optional(),
        author: z.string().optional(),
        site: z.string().optional(),
        category: z.string().optional(),
        thumbnail: z.string().optional(),
        draft: z.boolean().optional().default(false),
    }),
})

/** OSM tools, independent of article introductions and events. */
export const tools = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/tools" }),
    schema: z.object({
        title: z.string().trim().min(1),
        url: z.string().url().refine((value) => /^https?:\/\//.test(value), "HTTP(S) URL required"),
        summary: z.string().trim().min(1),
        added_date: z.string().date().optional(),
        published_date: z.string().date().optional(),
        author: z.string().optional(),
        category: z.array(z.enum(toolCategories)).default(["その他"]),
        platforms: z.array(z.string().trim().min(1)).default([]),
        draft: z.boolean().optional().default(false),
    }),
})

export const collections = { events, pages, articles, tools }
