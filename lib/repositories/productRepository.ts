import productsData from '@/lib/data/products.json';
import blindBoxesData from '@/lib/data/blindBoxes.json';
import franchisesData from '@/lib/data/franchises.json';
import { ProductCondition } from '@/lib/enums/ProductCondition';
import { ReleaseStatus } from '@/lib/enums/ReleaseStatus';
import { RarityTier } from '@/lib/enums/RarityTier';

// TypeScript interfaces for our Domain
export interface Product {
  id: string;
  name: string;
  franchise: string;
  manufacturer: string;
  scale: string | null;
  material: string | null;
  height: string | null;
  sculptor: string | null;
  releaseDate: string | null;
  condition: ProductCondition;
  status: ReleaseStatus;
  rarity: RarityTier;
  price: number;
  depositAmount: number | null;
  balanceAmount: number | null;
  imageUrl: string;
  thumbnails: string[];
  series: string;
  license: string | null;
  isBlindBox?: boolean;
  blindBoxData?: BlindBox;
}

export interface BlindBox {
  id: string;
  seriesName: string;
  franchise: string;
  price: number;
  totalFigures: number;
  hasSecret: boolean;
  probabilities: {
    tier: RarityTier;
    percentage: number;
  }[];
  boxImageUrl: string;
  possibleItems?: string[];
}

export interface Franchise {
  id: string;
  name: string;
  nameJp: string;
  itemCount: number;
  coverImageUrl: string;
  themeColor: string;
}

/** Simulate network delay - reduced to 0 for performance optimization */
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, 0));

export const productRepository = {
  async getAllProducts(): Promise<Product[]> {
    await delay(400);
    return productsData as unknown as Product[];
  },

  async getProductById(id: string): Promise<Product | undefined> {
    await delay(400);
    return (productsData as unknown as Product[]).find(p => p.id === id);
  },

  async getAllBlindBoxes(): Promise<BlindBox[]> {
    await delay(400);
    return blindBoxesData as unknown as BlindBox[];
  },

  async getAllFranchises(): Promise<Franchise[]> {
    await delay(400);
    return franchisesData as unknown as Franchise[];
  }
};
