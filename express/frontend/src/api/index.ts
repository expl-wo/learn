import axios from "axios";
import type {
  ApiResponse,
  Article,
  Category,
  Tag,
  Comment,
  Author,
} from "@/types";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    // 可以在这里添加token等认证信息
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    console.error("API Error:", error);
    return Promise.reject(error);
  },
);

export const articleApi = {
  // 获取所有文章
  getAll: (): Promise<ApiResponse<Article[]>> => {
    return api.get("/articles");
  },

  // 获取单篇文章
  getById: (id: number): Promise<ApiResponse<Article>> => {
    return api.get(`/articles/${id}`);
  },

  // 按分类获取文章
  getByCategory: (category: string): Promise<ApiResponse<Article[]>> => {
    return api.get(`/articles?category=${category}`);
  },

  // 按标签获取文章
  getByTag: (tag: string): Promise<ApiResponse<Article[]>> => {
    return api.get(`/articles?tag=${tag}`);
  },
};

export const categoryApi = {
  // 获取所有分类
  getAll: (): Promise<ApiResponse<Category[]>> => {
    return api.get("/categories");
  },
};

export const tagApi = {
  // 获取所有标签
  getAll: (): Promise<ApiResponse<Tag[]>> => {
    return api.get("/tags");
  },
};

export const commentApi = {
  // 获取文章评论
  getByArticleId: (articleId: number): Promise<ApiResponse<Comment[]>> => {
    return api.get(`/comments?articleId=${articleId}`);
  },

  // 添加评论
  create: (
    comment: Omit<Comment, "id" | "date">,
  ): Promise<ApiResponse<Comment>> => {
    return api.post("/comments", comment);
  },
};

export const authorApi = {
  // 获取作者信息
  getProfile: (): Promise<ApiResponse<Author>> => {
    return api.get("/author/profile");
  },
};

export default api;
