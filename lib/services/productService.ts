import { productRepository } from '@/lib/repositories/productRepository';
import type { Product, BlindBox, Franchise } from '@/lib/repositories/productRepository';
import { ReleaseStatus } from '@/lib/enums/ReleaseStatus';

export const productService = {
  /** Get all products */
  async getAllProducts(): Promise<Product[]> {
    return productRepository.getAllProducts();
  },

  /** Get product by ID */
  async getProductById(id: string): Promise<Product | undefined> {
    return productRepository.getProductById(id);
  },

  /** Get related products */
  async getRelatedProducts(franchise: string, excludeId: string): Promise<Product[]> {
    const products = await productRepository.getAllProducts();
    let related = products.filter(p => p.franchise === franchise && p.id !== excludeId);
    if (related.length < 4) {
      related = [...related, ...products.filter(p => p.id !== excludeId)].slice(0, 4);
    }
    return related.slice(0, 4);
  },

  /** Get newest arrivals — Both in-stock and pre-orders */
  async getNewArrivals(): Promise<Product[]> {
    const products = await productRepository.getAllProducts();
    // Include both in-stock and pre-orders in new arrivals
    const arrivals = products.filter(p => 
      p.status === ReleaseStatus.IN_STOCK || p.status === ReleaseStatus.PRE_ORDER
    );
    return [...arrivals].reverse().slice(0, 8);
  },

  /** Get open pre-orders */
  async getOpenPreOrders(): Promise<Product[]> {
    const products = await productRepository.getAllProducts();
    return products.filter(p => p.status === ReleaseStatus.PRE_ORDER);
  },

  /** Get blind boxes */
  async getBlindBoxes(): Promise<BlindBox[]> {
    return productRepository.getAllBlindBoxes();
  },

  /** Get trending franchises */
  async getTrendingFranchises(): Promise<Franchise[]> {
    return productRepository.getAllFranchises();
  }
};
