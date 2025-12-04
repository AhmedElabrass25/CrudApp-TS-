import { ProductList } from "./interfaces";
import ProductCard from "./ProductCard";
interface props {
  allProducts: ProductList[];
  setProductToEdit: (product: ProductList) => void;
  setIsEditOpenModel: (val: boolean) => void;
  setIsOpenDeleteModel: (val: boolean) => void;
  setDeleteId: (val: string) => void;
}
const AllProducts = ({
  allProducts,
  setProductToEdit,
  setIsEditOpenModel,
  setIsOpenDeleteModel,
  setDeleteId,
}: props) => {
  return (
    <>
      <section className="w-full py-10">
        <div className="container">
          {allProducts.length === 0 ? (
            <div className="w-full text-center py-20">
              <h2 className="text-2xl font-semibold text-gray-700">
                No products found
              </h2>
              <p className="text-gray-500 mt-2">
                Start by adding your first product.
              </p>
            </div>
          ) : (
            <div className="flex items-center justify-between flex-wrap gap-5">
              {allProducts.map((product) => (
                <ProductCard
                  key={product?.id}
                  product={product}
                  setProductToEdit={setProductToEdit}
                  setIsEditOpenModel={setIsEditOpenModel}
                  setIsOpenDeleteModel={setIsOpenDeleteModel}
                  setDeleteId={setDeleteId}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default AllProducts;
