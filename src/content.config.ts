import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const profile = defineCollection({
	loader: glob({ base: './src/content', pattern: 'profile.yaml' }),
	schema: z.strictObject({
		name: z.string(),
		bio: z.strictObject({
			en: z.string(),
			'zh-tw': z.string(),
		}),
	}),
});

export const collections = { profile };
