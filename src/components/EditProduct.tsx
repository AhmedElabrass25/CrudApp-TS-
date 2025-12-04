import {
  ChangeEvent,
  Dispatch,
  FormEvent,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import Modal from "../Ui/Modal";
import SelectMenu from "../Ui/SelectMenu";
import CircleColor from "./CircleColor";
import ErrorMessage from "./ErrorMessage";
import { colors, ICategory, ProductList } from "./interfaces";
import { productValidationSchema } from "../validation";
import Input from "../Ui/Input";
import { inputsForm } from "./products/inputForm";
import toast from "react-hot-toast";

type Props = {
  isEditOpenModel: boolean;
  selectedCategory: ICategory;
  setSelectedCategory: Dispatch<
    SetStateAction<{ name: string; imageURL: string }>
  >;
  setIsEditOpenModel: Dispatch<SetStateAction<boolean>>;
  setErrors: Dispatch<
    SetStateAction<{
      title: string;
      description: string;
      imageURL: string;
      price: string;
    }>
  >;
  errors: {
    title: string;
    description: string;
    imageURL: string;
    price: string;
  };
  setAllProducts: Dispatch<SetStateAction<ProductList[]>>;
  productToEdit: ProductList;
  setProductToEdit: Dispatch<SetStateAction<ProductList>>;
  allProducts: ProductList[];
};

const EditProduct = ({
  isEditOpenModel,
  selectedCategory,
  setSelectedCategory,
  setIsEditOpenModel,
  setErrors,
  setAllProducts,
  productToEdit,
  setProductToEdit,
  allProducts,
  errors,
}: Props) => {
  const [selectColors, setSelectColors] = useState<string[]>([]);
  // ===================
  // ====Handlers=======
  // =====================
  const handleCancelEditModel = () => {
    closeEditModal();
  };
  // =========Edit Model========
  function closeEditModal() {
    setIsEditOpenModel(false);
  }
  function openEditModal() {
    setIsEditOpenModel(true);
  }
  const onChangeEditHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    setProductToEdit({ ...productToEdit, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };
  // ===================
  // ====renderEditProduct
  // =====================
  const renderEditProduct = (
    id: string,
    name: "title" | "description" | "imageURL" | "price",
    label: string
  ) => {
    return (
      <div key={id} className="flex flex-col mb-5">
        <label htmlFor={id} className="mb-[1px] capitalize">
          {label}
        </label>
        <Input
          id={id}
          name={name}
          type={"text"}
          value={productToEdit[name]}
          onChange={onChangeEditHandler}
        />
        <ErrorMessage msg={errors[name]} />
      </div>
    );
  };
  // ===================
  // ====handleEditSubmit
  // =====================
  const handleEditSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    const errors = productValidationSchema({
      title: productToEdit.title,
      description: productToEdit.description,
      imageURL: productToEdit.imageURL,
      price: productToEdit.price,
    });

    const hasErrorMessage =
      Object.values(errors).some((val) => val === "") &&
      Object.values(errors).every((val) => val === "");

    if (!hasErrorMessage) {
      setErrors(errors);
      return;
    }

    const updatedProducts = [...allProducts];

    const index = updatedProducts.findIndex(
      (pro) => pro.id === productToEdit.id
    );

    if (index !== -1) {
      updatedProducts[index] = {
        ...updatedProducts[index],
        ...productToEdit,
        colors: [...selectColors],
        category: {
          name: selectedCategory.name,
          imageURL: selectedCategory.imageURL,
        },
      };

      setAllProducts(updatedProducts);

      localStorage.setItem("products", JSON.stringify(updatedProducts));
      toast.success("Product updated successfully!");
    }

    closeEditModal();
  };

  useEffect(() => {
    if (productToEdit.category) {
      setSelectedCategory({
        name: productToEdit.category.name,
        imageURL: productToEdit.category.imageURL,
      });
    }
    if (productToEdit.colors) {
      setSelectColors([...productToEdit.colors]);
    }
  }, [productToEdit, setSelectedCategory]);

  return (
    <>
      <Modal
        isOpen={isEditOpenModel}
        closeModal={closeEditModal}
        openModal={openEditModal}
        title="Edit product"
      >
        <form onSubmit={handleEditSubmit} className="">
          {inputsForm.map((input) =>
            renderEditProduct(input.id, input.name, input.label)
          )}

          <SelectMenu
            selected={selectedCategory}
            setSelected={setSelectedCategory}
          />
          {selectColors.length > 0 && (
            <div className="w-full flex items-center flex-wrap gap-3 mb-3">
              {selectColors.map((c) => {
                return (
                  <span
                    key={c}
                    className="p-2 text-sm rounded-md text-white"
                    style={{ backgroundColor: c }}
                  >
                    {c}
                  </span>
                );
              })}
            </div>
          )}
          {/* ============colors=========== */}
          <div className="mb-5">
            <div className="w-full flex items-center gap-3">
              {colors?.map((color) => {
                return (
                  <CircleColor
                    key={color}
                    color={color}
                    setSelectColors={setSelectColors}
                    selectColors={selectColors}
                  />
                );
              })}
            </div>
            <div>
              {selectColors.length === 0 && (
                <ErrorMessage msg={"You should select colors !"} />
              )}
            </div>
          </div>

          <div className="w-full flex items-center justify-between">
            <button className="bg-yellow-600 hover:bg-yellow-700 px-4 py-2 text-black rounded-md">
              Edit
            </button>
            <button
              onClick={handleCancelEditModel}
              className="bg-gray-500 hover:bg-gray-600 px-4 py-2 text-white rounded-md"
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default EditProduct;
