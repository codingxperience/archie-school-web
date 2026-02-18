import { loadNews } from "@/lib/cms/loaders";

export async function getManagedNewsFeed() {
  return loadNews();
}
