import { Fetch } from "@/app/utils/api";

export const getPageBySlug = async (slug: string) => {
  try {
    const data = await Fetch.get(`${slug}`);

    return data;
  } catch (error) {
    console.error(`Error getting page by Slug: ${slug}`, error);
  }
};
