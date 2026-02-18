import type { SchemaDef } from "./_types";

export const galleryAlbumSchema: SchemaDef = {
  name: "galleryAlbum",
  type: "document",
  title: "Gallery Album",
  fields: [
    { name: "title", type: "string", title: "Title" },
    { name: "category", type: "string", title: "Category" },
    { name: "coverImage", type: "image", title: "Cover Image" },
    { name: "photos", type: "array", title: "Photos" },
    { name: "campusRef", type: "reference", title: "Campus" }
  ]
};

