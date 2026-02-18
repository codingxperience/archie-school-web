import type { SchemaDef } from "./_types";

export const siteSettingsSchema: SchemaDef = {
  name: "siteSettings",
  type: "document",
  title: "Site Settings",
  fields: [
    { name: "schoolName", type: "string", title: "School Name" },
    { name: "descriptor", type: "string", title: "Descriptor" },
    { name: "phone", type: "string", title: "Phone Number" },
    { name: "whatsapp", type: "string", title: "WhatsApp URL" },
    { name: "address", type: "string", title: "Address" },
    { name: "postal", type: "string", title: "Postal Box" }
  ]
};
