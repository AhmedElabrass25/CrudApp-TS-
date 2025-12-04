// import { colors } from "../components/interfaces";

// =========productValidationSchema=============
export const productValidationSchema = (product: {
  title: string;
  description: string;
  imageURL: string;
  price: string;
  // colors: string[];
}) => {
  const errors = {
    title: "",
    description: "",
    imageURL: "",
    price: "",
    // colors: "",
  };
  const regexUrl = /(https?:\/\/.*\.(?:png|jpg|jpeg|gif|svg|webp|avif))$/i;
  if (
    !product.title.trim() ||
    product.title.length < 10 ||
    product.title.length > 80
  ) {
    errors.title = "Product title must be between 10 and 80 characters! ";
  }
  if (
    !product.description.trim() ||
    product.description.length < 10 ||
    product.description.length > 900
  ) {
    errors.description =
      "Product description must be between 10 and 900 characters! ";
  }
  if (!product.imageURL.trim() || !regexUrl.test(product.imageURL)) {
    errors.imageURL =
      "the url of image is not valid(ex : https://images.pexels.com/photos/2059466/pexels-photo-2059466.jpeg?cs=srgb&dl=-2059466.jpg)";
  }
  if (!product.price.trim() || isNaN(Number(product.price))) {
    errors.price = "price should be number !";
  }

  return errors;
};
