import { defineCollection, defineContentConfig, z } from "@nuxt/content";

export default defineContentConfig({
  collections: {
    index: defineCollection({
      type: "page",
      source: "index.yml",
      schema: z.object({
        title: z.string().nonempty(),
        description: z.string().nonempty(),
        credentials: z.string().nonempty(),
        experience: z.object({
          title: z.string().nonempty(),
          items: z.array(
            z.object({
              date: z.string().nonempty(),
              position: z.string().nonempty(),
              company: z.object({
                name: z.string().nonempty(),
                url: z.string().nonempty().optional(),
                logo: z.object({
                  light: z.string().nonempty(),
                  dark: z.string().nonempty(),
                }),
              }),
            }),
          ),
        }),
        testimonials: z.array(
          z.object({
            quote: z.string().nonempty(),
            author: z.object({
              name: z.string().nonempty(),
              description: z.string().nonempty(),
              avatar: z.object({ src: z.string().nonempty() }),
            }),
          }),
        ),
      }),
    }),
    services: defineCollection({
      type: "data",
      source: "services.yml",
      schema: z.object({
        categories: z.array(
          z.object({
            id: z.string().nonempty(),
            title: z.string().nonempty(),
            services: z.array(z.object({ title: z.string().nonempty(), description: z.string().nonempty() })),
          }),
        ),
      }),
    }),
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
    projects: defineCollection({
      type: "data",
      source: "projects/*.yml",
      schema: z.object({
        title: z.string().nonempty(),
        description: z.string().nonempty(),
        highlights: z.array(z.string().nonempty()),
        year: z.number().int(),
        image: z.object({ src: z.string().nonempty(), alt: z.string().nonempty() }),
        url: z.string().nonempty(),
      }),
    }),
  },
});
