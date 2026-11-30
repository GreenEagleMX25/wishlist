export interface GiftOption {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  store: 'Amazon' | 'Mercado Libre' | 'Farmacias del Ahorro';
  url: string;
  category: string;
  approxPrice?: string;
  tags: string[];
  features: string[];
  priority?: 'Me encanta' | 'Muy deseado' | 'Favorito';
}

