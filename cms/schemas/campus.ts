import type { SchemaDef } from "./_types";

export const campusSchema: SchemaDef = {
  name: "campus",
  type: "document",
  title: "Campus",
  fields: [
    { name: "name", type: "string", title: "Campus Name" },
    { name: "address", type: "string", title: "Address" },
    { name: "city", type: "string", title: "City" },
    { name: "country", type: "string", title: "Country" },
    { name: "phone", type: "string", title: "Phone Number" },
    { name: "isActive", type: "boolean", title: "Active Campus" }
  ]
};
