import { galleryAlbums } from "@/lib/content/gallery";
import { newsPosts } from "@/lib/content/news";
import { programStages } from "@/lib/content/programStages";
import { teachers } from "@/lib/content/teachers";
import { events } from "@/lib/content/events";
import type { EventItem, GalleryAlbum, NewsPost, ProgramStage, TeacherProfile } from "@/lib/content/types";

export async function loadProgramStages(): Promise<ProgramStage[]> {
  return programStages;
}

export async function loadTeachers(): Promise<TeacherProfile[]> {
  return teachers;
}

export async function loadEvents(): Promise<EventItem[]> {
  return events;
}

export async function loadNews(): Promise<NewsPost[]> {
  return newsPosts;
}

export async function loadGallery(): Promise<GalleryAlbum[]> {
  return galleryAlbums;
}
