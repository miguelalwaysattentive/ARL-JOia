import { Product } from './types';

// Dados iniciais do catálogo
export const products: Product[] = [
  {
    id: '1',
    name: 'Leão Imperial',
    theme: 'leao',
    material: 'ouro-amarelo',
    hasDiamonds: true,
    price: 2500,
    description: 'Peça exclusiva com escultura detalhada de leão em ouro amarelo 18k, com aplicação de diamantes nos olhos.',
    imageUrl: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=600&h=600&fit=crop',
    isVipOnly: false,
  },
  {
    id: '2',
    name: 'Águia Majestosa',
    theme: 'aguia',
    material: 'ouro-branco',
    hasDiamonds: true,
    price: 2800,
    description: 'Águia em ouro branco 18k com asas detalhadas e diamantes incrustados.',
    imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop',
    isVipOnly: false,
  },
  {
    id: '3',
    name: 'Tubarão Predador',
    theme: 'tubarao',
    material: 'ouro-branco',
    hasDiamonds: false,
    price: 1900,
    description: 'Design agressivo e elegante em ouro branco 18k, representando força e determinação.',
    imageUrl: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600&h=600&fit=crop',
    isVipOnly: false,
  },
  {
    id: '4',
    name: 'Touro Invencível',
    theme: 'touro',
    material: 'ouro-amarelo',
    hasDiamonds: true,
    price: 3200,
    description: 'Símbolo de poder e resistência em ouro amarelo 18k com chifres detalhados e diamantes.',
    imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop',
    isVipOnly: false,
  },
  {
    id: '5',
    name: 'Dragão Místico',
    theme: 'dragao',
    material: 'ouro-rosa',
    hasDiamonds: true,
    price: 3500,
    description: 'Peça rara em ouro rosa 18k com escamas trabalhadas e diamantes nas garras.',
    imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=600&fit=crop',
    isVipOnly: false,
  },
  {
    id: '6',
    name: 'Jacaré Selvagem',
    theme: 'jacare',
    material: 'ouro-branco',
    hasDiamonds: false,
    price: 2100,
    description: 'Textura realista em ouro branco 18k, representando a força da natureza.',
    imageUrl: 'https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?w=600&h=600&fit=crop',
    isVipOnly: false,
  },
];

export const getMaterialLabel = (material: string): string => {
  const labels: Record<string, string> = {
    'ouro-amarelo': 'Ouro Amarelo 18k',
    'ouro-branco': 'Ouro Branco 18k',
    'ouro-rosa': 'Ouro Rosa 18k',
  };
  return labels[material] || material;
};

export const getThemeLabel = (theme: string): string => {
  const labels: Record<string, string> = {
    'leao': 'Leão',
    'aguia': 'Águia',
    'tubarao': 'Tubarão',
    'touro': 'Touro',
    'dragao': 'Dragão',
    'jacare': 'Jacaré',
  };
  return labels[theme] || theme;
};
