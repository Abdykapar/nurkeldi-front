/* eslint-disable @typescript-eslint/no-explicit-any */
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

export interface AboutResponse {
  main_text: string;
  description: string;
  intro_photos: [DocumentType];
  gallery: [DocumentType];
  statistics: [
    {
      number: string;
      label: string;
    }
  ];
  management: {
    members: [
      {
        photo: DocumentType;
        title: string;
        description: string;
      }
    ];
  };
  team: {
    text: string;
    photos: [DocumentType];
  };
  media: [
    {
      title: string;
      link: string;
    }
  ];
  documents: [DocumentType];
  awards: [DocumentType];
  licenses: [DocumentType];
  certificates: [DocumentType];
}

export interface HomeResponse {
  main_text: string;
  main_description: string;
  phones: [string];
  socials: {
    whatsapp: string;
    facebook: string;
    instagram: string;
    telegram: string;
  };
  main_image: DocumentType;
  statistics: [
    {
      number: string;
      label: string;
    }
  ];
  news_title: string;
  news_description: string;
  contacts_text_1: string;
  contacts_text_2: string;
  map_points: [
    {
      lat: number;
      lng: number;
    }
  ];
  photos: [DocumentType];
  news: [
    {
      cover: DocumentType;
      description: string;
      id: string;
      link: string;
      order: number;
      published_at: string;
      source: string;
      title: string;
    }
  ];
  reviews: [
    {
      avatar: DocumentType;
      id: string;
      name: string;
      order: number;
      text: string;
    }
  ];
  buildings: [
    {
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
  ];
  about: {
    main_text: string;
    description: string;
    intro_photos: [DocumentType];
  };
}

export async function getWebsiteAbout(): Promise<AboutResponse> {
  return apiFetch(`website/about/`);
}

export async function getWebsiteBuildings(): Promise<any> {
  return apiFetch(`website/buildings/`);
}
export async function getWebsiteBuildingById(id: string): Promise<any> {
  return apiFetch(`website/buildings/${id}/`);
}
export async function getWebsiteHome(lang?: string): Promise<HomeResponse> {
  return apiFetch(`website/home/${lang ? "lang=" + lang : ""}`);
}
export async function getWebsiteNews(): Promise<any> {
  return apiFetch(`website/news/`);
}
export async function getWebsiteNewsById(id: string): Promise<any> {
  return apiFetch(`website/news/${id}/`);
}
export async function getWebsiteVacancies(): Promise<any> {
  return apiFetch(`website/vacancies/`);
}
