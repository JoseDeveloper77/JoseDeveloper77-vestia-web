export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  garmentType: 'top' | 'bottom' | 'dress' | 'outerwear';
  priceEur: number;
  sizes: string[];
  colors: string[];
  occasions: string[];
  description: string;
  imageUrl: string;
}
