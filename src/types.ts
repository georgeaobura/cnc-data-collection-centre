export type FieldType = "short" | "long" | "number" | "date" | "select" | "multi" | "checkbox" | "file";
export interface Field {
  id: string; label: string; type: FieldType; required?: boolean; options?: string[];
}
export interface RepeatSection {
  id: string; title: string; min: number; max: number; fields: Field[];
  children?: RepeatSection[];
}
export interface FormDefinition {
  id: string; title: string; description: string; fields: Field[]; repeatSections: RepeatSection[];
}
export interface Entry { id: string; values: Record<string, string | string[]>; children: Record<string, Entry[]>; }
export interface Submission {
  id: string; formId: string; formTitle: string; submittedAt: string;
  respondent: string; district: string; period: string; values: Record<string, string | string[]>;
  entries: Record<string, Entry[]>; syncStatus: "pending" | "synced";
}