import Modal from "../Ui/Modal";

interface IProps {
  isOpenDeleteModel: boolean;
  handleDeleteProduct: (id: string) => void;
  deleteId: string;
  setIsOpenDeleteModel: (val: boolean) => void;
}

const DeleteModal = ({
  isOpenDeleteModel,
  handleDeleteProduct,
  deleteId,
  setIsOpenDeleteModel,
}: IProps) => {
  const openModal = () => {
    setIsOpenDeleteModel(true);
  };

  const closeModal = () => {
    setIsOpenDeleteModel(false);
  };

  return (
    <div>
      <Modal
        isOpen={isOpenDeleteModel}
        closeModal={closeModal}
        openModal={openModal}
        title="Are you sure you want to remove this product?"
      >
        <div className="space-y-4">
          {/* Description */}
          <p className="text-gray-600 text-sm">
            If you delete this product, it will be removed{" "}
            <span className="font-semibold text-red-600">permanently</span>.
          </p>

          {/* Buttons */}
          <div className="w-full flex items-center justify-between">
            <button
              onClick={() => handleDeleteProduct(deleteId)}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 text-white rounded-md"
            >
              yes,remove
            </button>
            <button
              onClick={closeModal}
              className="bg-gray-200 hover:bg-gray-300 px-4 py-2 text-gray-600 rounded-md"
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default DeleteModal;
