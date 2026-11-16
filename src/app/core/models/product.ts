export type ProductStatus = 'beta' | 'available' | 'soon';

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
  /** Short scope / beta notice shown on the product page. */
  notice?: string;
  platforms: ProductPlatform[];
  highlights: string[];
}
