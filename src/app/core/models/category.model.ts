export interface Category {
  id: string;
  name: string;
  /** English name, shown when the site language is English. */
  nameEn?: string;
  slug: string;
  order: number;
  icon?: string;
  image?: string;
}