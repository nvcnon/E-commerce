import axios from "axios";
import type { Product } from "../types/product";
import type { Blog } from "../types/blog";

const client = axios.create({
  baseURL: "http://localhost:8000",
});

export async function getProducts() {
  const { data } = await client("/products");
  return data;
}

export async function getProduct(id: string): Promise<Product> {
  const { data } = await client(`/products/${id}`);
  return data;
}

export async function login(username: string) {
  const { data } = await client(
    `/users?username=${encodeURIComponent(username)}`,
  );

  return data;
}

export async function getBlogs() {
  const { data } = await client("/blogs");
  return data;
}

export async function getBlog(id: string): Promise<Blog> {
  const { data } = await client(`/blogs/${id}`);
  return data;
}
