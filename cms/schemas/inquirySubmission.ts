import type { SchemaDef } from "./_types";

export const inquirySubmissionSchema: SchemaDef = {
  name: "inquirySubmission",
  type: "document",
  title: "Inquiry Submission",
  fields: [
    { name: "guardianName", type: "string", title: "Guardian Name" },
    { name: "phone", type: "string", title: "Phone Number" },
    { name: "email", type: "string", title: "Email Address" },
    { name: "childName", type: "string", title: "Child Name" },
    { name: "childAge", type: "number", title: "Child Age" },
    { name: "desiredStage", type: "string", title: "Desired Stage" },
    { name: "message", type: "text", title: "Message" },
    { name: "status", type: "string", title: "Pipeline Status" }
  ]
};

