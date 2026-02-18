import type { SchemaDef } from "./_types";

export const programStageSchema: SchemaDef = {
  name: "programStage",
  type: "document",
  title: "Program Stage",
  fields: [
    { name: "name", type: "string", title: "Name" },
    { name: "slug", type: "string", title: "Slug" },
    { name: "ageRange", type: "string", title: "Age Range" },
    { name: "focus", type: "text", title: "Learning Focus" },
    { name: "outcomes", type: "array", title: "Outcomes" },
    { name: "dayRhythm", type: "array", title: "Day Rhythm" },
    { name: "campusRef", type: "reference", title: "Campus" }
  ]
};

