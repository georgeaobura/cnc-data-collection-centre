import type { FormDefinition } from "./types";
export const demoForm: FormDefinition = {
  id: "church-visitors-monthly",
  title: "Monthly Church Visitors Report",
  description: "Record visitor statistics for every church in your district in one submission.",
  fields: [
    { id: "district", label: "District", type: "select", required: true, options: ["Kisumu Central", "Kisumu East", "Kisumu West", "Nyando", "Seme"] },
    { id: "reportingMonth", label: "Reporting month", type: "date", required: true },
    { id: "pastor", label: "Reporting pastor", type: "short", required: true }
  ],
  repeatSections: [{
    id: "churches", title: "Church entries", min: 1, max: 20,
    fields: [
      { id: "church", label: "Church name", type: "select", required: true, options: ["Kisumu Central Church", "Manyatta Church", "Nyamasaria Church", "Kondele Church", "Mamboleo Church"] },
      { id: "visitors", label: "Total visitors", type: "number", required: true },
      { id: "firstTime", label: "First-time visitors", type: "number", required: true },
      { id: "returning", label: "Returning visitors", type: "number" },
      { id: "comments", label: "Comments", type: "long" }
    ],
    children: [{
      id: "departments", title: "Department entries", min: 0, max: 15,
      fields: [
        { id: "department", label: "Department", type: "short", required: true },
        { id: "members", label: "Members", type: "number" }
      ],
      children: [{
        id: "activities", title: "Activities", min: 0, max: 30,
        fields: [
          { id: "activity", label: "Activity name", type: "short", required: true },
          { id: "participants", label: "Participants", type: "number" }
        ]
      }]
    }]
  }]
};