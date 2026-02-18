import type { SchemaDef } from "./_types";

export const newsPostSchema: SchemaDef = {
  name: "newsPost",
  type: "document",
  title: "News Post",
  fields: [
    { name: "title", type: "string", title: "Title" },
    { name: "slug", type: "string", title: "Slug" },
    { name: "summary", type: "text", title: "Summary" },
    { name: "body", type: "text", title: "Body" },
    { name: "publishDate", type: "date", title: "Publish Date" },
    { name: "featuredImage", type: "image", title: "Featured Image" },
    { name: "campusRef", type: "reference", title: "Campus" }
  ]
};

