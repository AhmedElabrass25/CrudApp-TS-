import { ProductList } from "./interfaces";

interface IProps {
  product: ProductList;
  setProductToEdit: (product: ProductList) => void;
  setIsEditOpenModel: (val: boolean) => void;
  setIsOpenDeleteModel: (val: boolean) => void;
  setDeleteId: (val: string) => void;
}

const ProductCard = ({
  product,
  setProductToEdit,
  setIsEditOpenModel,
  setIsOpenDeleteModel,
  setDeleteId,
}: IProps) => {
  const handleEdit = (product: ProductList) => {
    setProductToEdit(product);
    setIsEditOpenModel(true);
  };
  return (
    <div className="w-full sm:w-[48%] lg:w-[30%] bg-white border border-gray-200 rounded-md shadow-sm flex flex-col mb-5 overflow-hidden">
      {/* Image */}
      <div className="w-full h-[200px]">
        <img
          className="rounded-t-md h-full w-full object-cover object-center"
          src={product?.imageURL || undefined}
          alt={product?.title}
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Title */}
        <h5 className="mb-2 text-xl font-bold text-gray-900 line-clamp-2">
          {product?.title}
        </h5>

        {/* Description */}
        <p className="mb-3 text-gray-700 text-sm line-clamp-2">
          {product?.description}
        </p>

        {/* Colors */}
        <div className="flex items-center flex-wrap gap-2 my-3">
          {product?.colors?.map((color: string) => (
            <span
              key={color}
              className="w-6 h-6 rounded-full border border-gray-300"
              style={{ backgroundColor: color }}
            ></span>
          ))}
        </div>

        {/* Price + Category */}
        <div className="flex items-center justify-between mt-auto mb-4">
          <p className="text-indigo-800 font-bold text-lg">${product?.price}</p>

          <div className="flex items-center gap-2">
            <img
              src={product?.category?.imageURL || undefined}
              className="w-9 h-9 rounded-full object-cover"
              alt={product?.category?.name}
            />
            <span className="text-sm text-gray-600">
              {product?.category?.name}
            </span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => handleEdit(product)}
            className="px-3 py-2 text-[15px] font-medium text-white bg-indigo-700 rounded-lg hover:bg-indigo-800"
          >
            Edit
          </button>

          <button
            onClick={() => {
              if (!product.id) return;
              setIsOpenDeleteModel(true);
              setDeleteId(product.id);
            }}
            className="px-3 py-2 text-[15px] font-medium text-white bg-red-600 rounded-lg hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
