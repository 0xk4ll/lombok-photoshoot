
export type Category = 'Prewedding' | 'Couple' | 'Travel' | 'Family' | 'Drone';

export interface PortfolioItem {
  id: string;
  url: string;
  category: Category;
  title: string;
  description: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  duration: string;
  features: string[];
  isPopular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  location: string;
}

export interface Service {
  id: string;
  title: Category;
  description: string;
  imageUrl: string;
}

export interface Inquiry {
  id: string;
  clientName: string;
  email: string;
  service: Category;
  date: string;
  status: 'pending' | 'responded' | 'archived';
  message: string;
}
