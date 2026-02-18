import type { SchemaDef } from "./_types";

export const admissionsStepSchema: SchemaDef = {
  name: "admissionsStep",
  type: "document",
  title: "Admissions Step",
  fields: [
    { name: "stepName", type: "string", title: "Step Name" },
    { name: "sequence", type: "number", title: "Sequence" },
    { name: "instructions", type: "text", title: "Instructions" },
    { name: "requiredDocuments", type: "array", title: "Required Documents" }
  ]
};

