const cmsProjectId = process.env.NEXT_PUBLIC_CMS_PROJECT_ID;
const cmsDataset = process.env.NEXT_PUBLIC_CMS_DATASET;

export const cmsEnabled = Boolean(cmsProjectId && cmsDataset);

export interface CmsQueryOptions {
  query: string;
  params?: Record<string, unknown>;
}

export async function queryCms<T>(_options: CmsQueryOptions): Promise<T | null> {
  // Deliberately conservative stub: keeps runtime stable before CMS is connected.
  return null;
}
