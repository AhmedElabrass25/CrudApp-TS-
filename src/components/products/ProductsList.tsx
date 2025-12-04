import { ProductList } from "../interfaces";
import { v4 as uuid } from "uuid";

export const products: ProductList[] = [
  {
    id: uuid(),
    title: "cxc technology acquisitions 1",
    description:
      " Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.",
    imageURL:
      "https://images.pexels.com/photos/2059466/pexels-photo-2059466.jpeg?cs=srgb&dl=-2059466.jpg",
    price: "100",
    colors: ["#FF5733", "#33A1FF", "#28C76F"], // Fixed colors
    category: {
      name: "car",
      imageURL:
        "https://images.pexels.com/photos/2059466/pexels-photo-2059466.jpeg?cs=srgb&dl=-2059466.jpg",
    },
  },
  {
    id: uuid(),
    title: "Noteworthy technology acquisitions 2",
    description:
      " Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.",
    imageURL:
      "https://images.pexels.com/photos/2059466/pexels-photo-2059466.jpeg?cs=srgb&dl=-2059466.jpg",
    price: "100",
    colors: ["#FF5733", "#33A1FF", "#28C76F"], // Fixed colors
    category: {
      name: "car",
      imageURL:
        "https://images.pexels.com/photos/2059466/pexels-photo-2059466.jpeg?cs=srgb&dl=-2059466.jpg",
    },
  },
  {
    id: uuid(),
    title: "Noteworthy technology acquisitions 3",
    description:
      " Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.",
    imageURL:
      "https://images.pexels.com/photos/2059466/pexels-photo-2059466.jpeg?cs=srgb&dl=-2059466.jpg",
    price: "100",
    colors: ["#FF5733", "#33A1FF", "#28C76F"], // Fixed colors
    category: {
      name: "car",
      imageURL:
        "https://images.pexels.com/photos/2059466/pexels-photo-2059466.jpeg?cs=srgb&dl=-2059466.jpg",
    },
  },
];
