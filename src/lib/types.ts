// Tipos para a aplicação de joalharia premium

export type MaterialType = 'ouro-amarelo' | 'ouro-branco' | 'ouro-rosa';
export type AnimalTheme = 'leao' | 'aguia' | 'tubarao' | 'touro' | 'dragao' | 'jacare';

export interface Product {
  id: string;
  name: string;
  theme: AnimalTheme;
  material: MaterialType;
  hasDiamonds: boolean;
  price: number;
  description: string;
  imageUrl: string;
  isVipOnly: boolean;
}

export interface User {
  id: string;
  email: string;
  name: string;
  isVip: boolean;
  vipExpiresAt?: Date;
}

export interface ChatMessage {
  id: string;
  userId: string;
  message: string;
  isFromClient: boolean;
  createdAt: Date;
}
