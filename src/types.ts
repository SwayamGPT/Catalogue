export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  sku: string;
  retailPrice: number;
  priceMoq10: number;
  priceMoq20Plus: number;
  priceMoq50Plus: number;
}
