import type { SchemaDef } from "./_types";

export const contactSubmissionSchema: SchemaDef = {
  name: "contactSubmission",
  type: "document",
  title: "Contact Submission",
  fields: [
    { name: "fullName", type: "string", title: "Full Name" },
    { name: "phone", type: "string", title: "Phone Number" },
    { name: "email", type: "string", title: "Email Address" },
    { name: "message", type: "text", title: "Message" },
    { name: "receivedAt", type: "datetime", title: "Received At" }
  ]
};

