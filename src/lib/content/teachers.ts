import type { TeacherProfile } from "@/lib/content/types";

export const teachers: TeacherProfile[] = [
  {
    id: "t-001",
    name: "Ms. A. Namusoke",
    role: "Head of Early Years",
    credentials: "B.Ed ECE, 11 years experience",
    summary: "Builds confident first learners through language-rich, structured play environments.",
    image:
      "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=600&q=80",
    spotlight: true
  },
  {
    id: "t-002",
    name: "Mr. D. Kato",
    role: "Upper Primary Mathematics",
    credentials: "B.Sc Mathematics, PGDE",
    summary: "Connects numeracy to practical reasoning and disciplined academic habits.",
    image:
      "https://images.unsplash.com/photo-1544717305-996b815c338c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "t-003",
    name: "Ms. R. Nabukenya",
    role: "Creative Arts Coordinator",
    credentials: "Diploma in Arts Education",
    summary: "Uses arts and performance to build expression, confidence, and collaboration.",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80"
  }
];
