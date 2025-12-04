import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import AllProducts from "./components/AllProducts";
import Header from "./components/Header";
import Modal from "./Ui/Modal";
import { inputsForm } from "./components/products/inputForm";
import Input from "./Ui/Input";
import {
  categories,
  colors,
  ICategory,
  ProductList,
} from "./components/interfaces";
import { productValidationSchema } from "./validation";
import ErrorMessage from "./components/ErrorMessage";
import CircleColor from "./components/CircleColor";
import { v4 as uuid } from "uuid";
import SelectMenu from "./Ui/SelectMenu";
import EditProduct from "./components/EditProduct";
import DeleteModal from "./components/DeleteModal";
import toast, { Toaster } from "react-hot-toast";

const App = () => {
  // ==================State===============
  const initialProduct = {
    title: "",
    description: "",
    imageURL: "",
    price: "",
    colors: [],
    category: {
      name: "",
      imageURL: "",
    },
  };
  const [productToEdit, setProductToEdit] =
    useState<ProductList>(initialProduct);
  const [isEditOpenModel, setIsEditOpenModel] = useState(false);
  // console.log(productToEdit);
  const [selectColors, setSelectColors] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<ICategory>(
    categories[0] || null
  );
  const [allProducts, setAllProducts] = useState<ProductList[]>([]);
  const [product, setProduct] = useState<ProductList>(initialProduct);
  const [errors, setErrors] = useState({
    title: "",
    description: "",
    imageURL: "",
    price: "",
  });
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenDeleteModel, setIsOpenDeleteModel] = useState(false);
  const [deleteId, setDeleteId] = useState<string>("");

  // ================
  // =======Handelers===>
  // ================
  function closeModal() {
    setIsOpen(false);
  }
  function openModal() {
    setIsOpen(true);
  }
  const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    setProduct({ ...product, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };
  const handleCancel = () => {
    setProduct(initialProduct);
    closeModal();
  };
  // ====handleSubmit to add product=====
  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const errors = productValidationSchema({
      title: product.title,
      description: product.description,
      imageURL: product.imageURL,
      price: product.price,
      // colors: product.colors,
    });
    const hasErrorMessage =
      Object.values(errors).some((val) => val === "") &&
      Object.values(errors).every((val) => val === "");
    if (!hasErrorMessage) {
      setErrors(errors);
      return;
    }
    if (selectColors.length === 0) {
      return;
    }
    const newProduct = {
      ...product,
      id: uuid(),
      colors: [...selectColors],
      category: {
        name: selectedCategory.name,
        imageURL: selectedCategory.imageURL,
      },
    };

    // update state and localStorage correctly
    setAllProducts((prev) => {
      const updated = [newProduct, ...prev];
      localStorage.setItem("products", JSON.stringify(updated));
      return updated;
    });
    toast.success("👏 Product added successfully!");

    setProduct(initialProduct);
    setSelectColors([]);
    closeModal();
  };
  // ====handle Delete product=====
  const handleDeleteProduct = (id: string) => {
    const updatedProducts = allProducts.filter((product) => product.id !== id);
    setAllProducts(updatedProducts);
    setIsOpenDeleteModel(false);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
    toast.success("Product deleted successfully!");
  };
  // ===================
  // Render Input List=====>
  // =====================
  const renderInputList = inputsForm.map((obj) => {
    return (
      <div key={obj.id} className="flex flex-col mb-5">
        <label htmlFor={obj.id} className="mb-[1px] capitalize">
          {obj.label}
        </label>
        <Input
          id={obj.id}
          name={obj.name}
          type={obj.type}
          value={product[obj.name]}
          onChange={onChangeHandler}
        />
        <ErrorMessage msg={errors[obj.name]} />
      </div>
    );
  });
  // ========== ==========
  // Load From Local Storage ===>
  //  ========== =========
  useEffect(() => {
    const storedProducts = localStorage.getItem("products");
    if (storedProducts) {
      setAllProducts(JSON.parse(storedProducts));
    }
  }, []);

  return (
    <>
      <Toaster />
      <Header openModal={openModal} />
      <AllProducts
        allProducts={allProducts}
        setProductToEdit={setProductToEdit}
        setIsEditOpenModel={setIsEditOpenModel}
        setIsOpenDeleteModel={setIsOpenDeleteModel}
        setDeleteId={setDeleteId}
      />
      {/*==============
      ======ADD PRODUCT====>
      ================ */}
      <Modal
        isOpen={isOpen}
        closeModal={closeModal}
        openModal={openModal}
        title="Add new product"
      >
        <form onSubmit={handleSubmit} className="">
          {renderInputList}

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
          {/* Submit btn && Cancel btn */}
          <div className="w-full flex items-center justify-between">
            <button className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-white rounded-md">
              Submit
            </button>
            <button
              onClick={handleCancel}
              className="bg-gray-500 hover:bg-gray-600 px-4 py-2 text-white rounded-md"
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>
      {/*============== 
      ======EDIT PRODUCT===>
      ============= */}
      <EditProduct
        setIsEditOpenModel={setIsEditOpenModel}
        isEditOpenModel={isEditOpenModel}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        setErrors={setErrors}
        setAllProducts={setAllProducts}
        productToEdit={productToEdit}
        setProductToEdit={setProductToEdit}
        errors={errors}
        allProducts={allProducts}
      />
      {isOpenDeleteModel && (
        <DeleteModal
          isOpenDeleteModel={isOpenDeleteModel}
          handleDeleteProduct={handleDeleteProduct}
          deleteId={deleteId}
          setIsOpenDeleteModel={setIsOpenDeleteModel}
        />
      )}
    </>
  );
};

export default App;
