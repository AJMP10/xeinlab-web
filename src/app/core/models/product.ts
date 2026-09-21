export type ProductStatus = 'available' | 'soon';

export interface ProductPlatform {
  id: string;
  label: string;
  /** Short hint under the label (e.g. chip / OS detail). */
  hint?: string;
  /** Absolute or site-root download URL. */
  downloadUrl?: string;
}

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  status: ProductStatus;
  version?: string;
  platforms: ProductPlatform[];
  highlights: string[];
}
