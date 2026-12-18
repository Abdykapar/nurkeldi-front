import { apiFetch } from "./http";

type DocumentType = {
  file: string;
  file_name: string;
  file_size: number;
  file_type: string;
  id: string;
  location: string;
  original_file_name: string;
  original_file_size: number;
};

export interface NewsItem {
  cover: DocumentType;
  description: string;
  id: string;
  link: string;
  order: number;
  published_at: string;
  source: string;
  title: string;
}

export interface BuildingListItem {
  id: string;
  order: number;
  apartments_left: number;
  discount_percent: number;
  name: string;
  city: string;
  status: string;
  handover: string;
  cover: string;
}

// Only the fields verified in use by BuildingMain.tsx/BuildingMedia.tsx are
// enumerated - the endpoint feeds several other, not-yet-typed components.
export interface BuildingDetail {
  hero: { description: string };
  data_source: string;
  media_links?: string[];
  [key: string]: unknown;
}

export interface AboutResponse {
  main_text: string;
  description: string;
  intro_photos: DocumentType[];
  gallery: DocumentType[];
  statistics: {
    number: string;
    label: string;
  }[];
  management: {
    members: {
      photo: DocumentType;
      title: string;
      description: string;
    }[];
  };
  team: {
    text: string;
    photos: DocumentType[];
  };
  media: {
    title: string;
    link: string;
  }[];
  documents: DocumentType[];
  awards: DocumentType[];
  licenses: DocumentType[];
  certificates: DocumentType[];
}

export interface HomeResponse {
  main_text: string;
  main_description: string;
  phones: string[];
  socials: {
    whatsapp: string;
    facebook: string;
    instagram: string;
    telegram: string;
  };
  main_image: DocumentType;
  statistics: {
    number: string;
    label: string;
  }[];
  news_title: string;
  news_description: string;
  contacts_text_1: string;
  contacts_text_2: string;
  map_points: {
    lat: number;
    lng: number;
  }[];
  photos: DocumentType[];
  news: NewsItem[];
  reviews: {
    avatar: DocumentType;
    id: string;
    name: string;
    order: number;
    text: string;
  }[];
  buildings: BuildingListItem[];
  about: {
    main_text: string;
    description: string;
    intro_photos: DocumentType[];
  };
}

export async function getWebsiteAbout(lang: string): Promise<AboutResponse> {
  return apiFetch(`website/about/${lang ? "?lang=" + lang : ""}`);
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export async function getWebsiteBuildings(params: {
  limit: number;
  offset: number;
  lang?: string;
}): Promise<PaginatedResponse<BuildingListItem>> {
  const query = new URLSearchParams({
    limit: String(params.limit),
    offset: String(params.offset),
  });
  if (params.lang) query.set("lang", params.lang);
  return apiFetch(`website/buildings/?${query.toString()}`);
}
export async function getWebsiteBuildingById(id: string, lang: string): Promise<BuildingDetail> {
  return apiFetch(`website/buildings/${id}/${lang ? "?lang=" + lang : ""}`);
}
export async function getWebsiteHome(lang?: string): Promise<HomeResponse> {
  return apiFetch(`website/home/${lang ? "?lang=" + lang : ""}`);
}
export async function getWebsiteNews(): Promise<NewsItem[]> {
  return apiFetch(`website/news/`);
}
export async function getWebsiteNewsById(id: string, lang?: string): Promise<NewsItem> {
  return apiFetch(`website/news/${id}/${lang ? "?lang=" + lang : ""}`);
}
export interface VacancyItem {
  id: string;
  position: string;
  requirements: string;
}

export async function getWebsiteVacancies(lang?: string): Promise<{ vacancies: VacancyItem[] }> {
  return apiFetch(`website/vacancies/${lang ? "?lang=" + lang : ""}`);
}

export async function sendWebsiteResumes(formData: FormData): Promise<unknown[]> {
  return apiFetch(`website/resumes/`, {
    method: "POST",
    body: formData
  });
}
