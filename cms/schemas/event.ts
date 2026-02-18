import type { SchemaDef } from "./_types";

export const eventSchema: SchemaDef = {
  name: "event",
  type: "document",
  title: "Event",
  fields: [
    { name: "title", type: "string", title: "Title" },
    { name: "dateISO", type: "datetime", title: "Date and Time" },
    { name: "category", type: "string", title: "Category" },
    { name: "summary", type: "text", title: "Summary" },
    { name: "featured", type: "boolean", title: "Featured" },
    { name: "campusRef", type: "reference", title: "Campus" }
  ]
};

