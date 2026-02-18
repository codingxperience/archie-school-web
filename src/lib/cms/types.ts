export interface CmsNewsPost {
  id: string;
  title: string;
  slug: string;
  summary: string;
  dateISO: string;
}

export interface CmsEvent {
  id: string;
  title: string;
  category: string;
  dateISO: string;
  summary: string;
}
