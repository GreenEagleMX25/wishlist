export interface GiftOption {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  store: 'Amazon' | 'Mercado Libre';
  url: string;
  category: string;
  approxPrice?: string;
  tags: string[];
  features: string[];
  priority?: 'Me encanta' | 'Muy deseado' | 'Favorito';
}

