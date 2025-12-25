
import { PortfolioItem, PricingPackage, Testimonial, Service, Inquiry } from './types';

export const INITIAL_PORTFOLIO: PortfolioItem[] = [
  { id: '1', url: 'https://picsum.photos/seed/lombok1/800/1200', category: 'Prewedding', title: 'Golden Hour Cliff', description: 'Sun-drenched cliffs of South Lombok.' },
  { id: '2', url: 'https://picsum.photos/seed/lombok2/1200/800', category: 'Travel', title: 'Pink Beach Serenity', description: 'Crystal clear waters and unique sand hues.' },
  { id: '3', url: 'https://picsum.photos/seed/lombok3/800/1000', category: 'Couple', title: 'Gili Romance', description: 'Sunset swings in Gili Trawangan.' },
  { id: '4', url: 'https://picsum.photos/seed/lombok4/800/1400', category: 'Drone', title: 'Bukit Selong Aerial', description: 'The patchwork of fields from above.' },
  { id: '5', url: 'https://picsum.photos/seed/lombok5/1200/900', category: 'Family', title: 'Senggigi Shores', description: 'Making memories at low tide.' },
  { id: '6', url: 'https://picsum.photos/seed/lombok6/900/1200', category: 'Prewedding', title: 'Traditional Sasak Village', description: 'Cultural roots meet eternal love.' },
];

export const INITIAL_PRICING: PricingPackage[] = [
  {
    id: 'p1',
    name: 'Essence',
    price: '$250',
    duration: '2 Hours',
    features: ['1 Location', '50 Edited Photos', 'All Raw Files', '1 Social Media Teaser'],
  },
  {
    id: 'p2',
    name: 'Storyteller',
    price: '$450',
    duration: '4 Hours',
    features: ['2 Locations', '100 Edited Photos', 'All Raw Files', 'Drone Highlights', 'Express Delivery'],
    isPopular: true,
  },
  {
    id: 'p3',
    name: 'Cinematic',
    price: '$850',
    duration: 'Full Day',
    features: ['Unlimited Locations', '200 Edited Photos', 'Photo Album', '4K Video Highlight', 'Same Day Edit'],
  },
];

export const SERVICES: Service[] = [
  { id: 's1', title: 'Prewedding', description: 'Breathtaking backdrops for your eternal journey.', imageUrl: 'https://picsum.photos/seed/prewed/600/400' },
  { id: 's2', title: 'Travel', description: 'Capture your adventure through the lens of a local.', imageUrl: 'https://picsum.photos/seed/travel/600/400' },
  { id: 's3', title: 'Drone', description: 'Unique perspectives from the island skies.', imageUrl: 'https://picsum.photos/seed/drone/600/400' },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 't1', name: 'Sarah & Mark', rating: 5, text: "The most incredible experience. They knew all the secret spots in Lombok!", location: "London, UK" },
  { id: 't2', name: 'John Doe', rating: 5, text: "Professional, punctual, and the photos are absolute art.", location: "Sydney, AU" },
];

export const MOCK_INQUIRIES: Inquiry[] = [
  { id: 'i1', clientName: 'Alice Green', email: 'alice@example.com', service: 'Prewedding', date: '2024-10-15', status: 'pending', message: 'Interested in a cliffside shoot.' },
];
