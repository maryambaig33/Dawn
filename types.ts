export interface Message {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface Product {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
}

export interface Trend {
  id: number;
  title: string;
  excerpt: string;
  imageUrl: string;
  date: string;
}
