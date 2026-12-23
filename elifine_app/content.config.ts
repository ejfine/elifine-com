import { defineCollection, defineContentConfig, z } from "@nuxt/content";

export default defineContentConfig({
  collections: {
    openSource: defineCollection({
      type: "data",
      source: "open-source/*.yml",
      schema: z.object({
        title: z.string().nonempty(),
        description: z.string().nonempty(),
        githubUrl: z.string().nonempty(),
        infoUrl: z.string().nonempty(),
      }),
    }),
  },
});
