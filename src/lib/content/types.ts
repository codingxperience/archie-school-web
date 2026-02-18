export type ProgramKey = "early-years" | "lower-primary" | "upper-primary";

export interface ProgramStage {
  key: ProgramKey;
  name: string;
  ageRange: string;
  focus: string;
  outcomes: string[];
  dayRhythm: string[];
}

export interface TeacherProfile {
  id: string;
  name: string;
  role: string;
  credentials: string;
  summary: string;
  image: string;
  spotlight?: boolean;
}

export interface EventItem {
  id: string;
  title: string;
  dateISO: string;
  category: "Academic" | "Sports" | "Arts" | "Community";
  summary: string;
  featured?: boolean;
}

export interface NewsPost {
  id: string;
  title: string;
  slug: string;
  dateISO: string;
  summary: string;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  category: "Classroom" | "Clubs" | "Sports" | "Community";
  coverImage: string;
  photoCount: number;
}
