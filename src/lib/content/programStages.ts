import type { ProgramStage } from "@/lib/content/types";

export const programStages: ProgramStage[] = [
  {
    key: "early-years",
    name: "Early Years",
    ageRange: "Ages 3-5",
    focus: "Language-rich play, emotional confidence, and foundational routines.",
    outcomes: [
      "Early literacy and numeracy readiness",
      "Independent self-care and classroom behavior",
      "Social confidence through guided play"
    ],
    dayRhythm: ["Welcome Circle", "Guided Play", "Story & Phonics", "Outdoor Discovery"]
  },
  {
    key: "lower-primary",
    name: "Lower Primary",
    ageRange: "Ages 6-8",
    focus: "Core skill building in reading, writing, numeracy, and curiosity-led learning.",
    outcomes: [
      "Fluent reading progression",
      "Problem-solving basics in mathematics",
      "Respectful collaboration and responsibility"
    ],
    dayRhythm: ["Literacy Block", "Math Workshop", "Project Learning", "Reflection"]
  },
  {
    key: "upper-primary",
    name: "Upper Primary",
    ageRange: "Ages 9-12",
    focus: "Academic mastery, character formation, and leadership readiness.",
    outcomes: [
      "Strong independent study skills",
      "Higher-order reasoning in core subjects",
      "Leadership through service and teamwork"
    ],
    dayRhythm: ["Core Academics", "Applied Practice", "Clubs & Sports", "Mentorship"]
  }
];
