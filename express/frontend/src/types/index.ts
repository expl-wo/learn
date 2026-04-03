export interface Article {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
  readingTime: number;
  coverImage?: string;
}

export interface Category {
  id: number;
  name: string;
  count: number;
  slug: string;
}

export interface Tag {
  id: number;
  name: string;
  count: number;
  slug: string;
}

export interface Comment {
  id: number;
  articleId: number;
  author: string;
  content: string;
  date: string;
}

export interface Author {
  name: string;
  bio: string;
  avatar: string;
  email?: string;
  social?: {
    github?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
