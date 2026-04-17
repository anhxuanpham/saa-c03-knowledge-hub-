export interface Lecture {
  id: number;
  order: number;
  slug: string;
  title: string;
  description: string;
  assetType: string;
  isFree: boolean;
  isPublished: boolean;
}

export interface Chapter {
  id: number;
  order: number;
  slug: string;
  title: string;
  description: string;
  lectures: Lecture[];
}
