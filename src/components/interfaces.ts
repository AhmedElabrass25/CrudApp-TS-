export interface ProductList {
  id?: string | undefined;
  title: string;
  description: string;
  imageURL: string;
  price: string;
  colors: string[];
  category: {
    name: string;
    imageURL: string;
  };
}
export interface IFormInput {
  id: string;
  label: string;
  name: "title" | "description" | "imageURL" | "price";
  type: string;
}
export interface ICategory {
  id?: string;
  name: string;
  imageURL: string;
}
export const colors = [
  "#FF5733",
  "#33A1FF",
  "#28C76F",
  "#FFE600",
  "#B534FF",
  "#FF33A8",
  "#FF8C42",
  "#1E90FF",
  "#6C63FF",
  "#20C997",
  "#FF6F91",
  "#4ECDC4",
];
import { v4 as uuid } from "uuid";

export const categories: ICategory[] = [
  {
    id: uuid(),
    name: "Electronics",
    imageURL: "https://picsum.photos/id/180/600/400.jpg",
  },
  {
    id: uuid(),
    name: "Fashion",
    imageURL: "https://picsum.photos/id/201/600/400.jpg",
  },
  {
    id: uuid(),
    name: "Home & Furniture",
    imageURL: "https://picsum.photos/id/1060/600/400.jpg",
  },
];
