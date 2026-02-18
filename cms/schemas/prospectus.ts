import type { SchemaDef } from "./_types";

export const prospectusSchema: SchemaDef = {
  name: "prospectus",
  type: "document",
  title: "Prospectus",
  fields: [
    { name: "version", type: "string", title: "Version" },
    { name: "file", type: "file", title: "Prospectus File" },
    { name: "publishedDate", type: "date", title: "Published Date" },
    { name: "isActive", type: "boolean", title: "Active Version" }
  ]
};

