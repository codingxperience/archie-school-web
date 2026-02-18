export interface FieldDef {
  name: string;
  type: string;
  title: string;
  options?: Record<string, unknown>;
  validation?: string;
}

export interface SchemaDef {
  name: string;
  type: "document";
  title: string;
  fields: FieldDef[];
}
