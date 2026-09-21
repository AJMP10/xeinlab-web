export type ProductStatus = 'available' | 'soon';

export interface ProductPlatform {
  id: string;
  label: string;
}

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  status: ProductStatus;
  platforms: ProductPlatform[];
  highlights: string[];
}
