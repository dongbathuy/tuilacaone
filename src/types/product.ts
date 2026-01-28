export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  sold: number;
  shopeeUrl: string;
  category?: string;
  description?: string;
  discount?: number;
}

export interface ShopInfo {
  name: string;
  logo?: string;
  description: string;
  rating: number;
  followers: number;
  responseRate: number;
  shopeeUrl: string;
}
