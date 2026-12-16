export interface Variant {
  id: string;
  label: string;
  price: number;
}

export const VARIANT_GROUP_SIZE = {
  id: 'size',
  label: 'الحجم',
} as const;

export const VARIANT_GROUP_BREAD_SHAMI_BALADI = {
  id: 'bread-shami-baladi',
  label: 'نوع العيش',
} as const;

export const VARIANT_GROUP_BREAD_SHAMI_FARANSAWY = {
  id: 'bread-shami-faransawy',
  label: 'النوع',
} as const;

export const VARIANT_GROUP_STYLE_SAJ_FARANSAWY = {
  id: 'style-saj-faransawy',
  label: 'النوع',
} as const;