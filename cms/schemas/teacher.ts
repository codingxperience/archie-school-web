import type { SchemaDef } from "./_types";

export const teacherSchema: SchemaDef = {
  name: "teacher",
  type: "document",
  title: "Teacher",
  fields: [
    { name: "fullName", type: "string", title: "Full Name" },
    { name: "role", type: "string", title: "Role" },
    { name: "credentials", type: "string", title: "Credentials" },
    { name: "summary", type: "text", title: "Profile Summary" },
    { name: "photo", type: "image", title: "Photo" },
    { name: "spotlight", type: "boolean", title: "Spotlight" },
    { name: "campusRef", type: "reference", title: "Campus" }
  ]
};

