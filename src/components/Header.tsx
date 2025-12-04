interface Iprops {
  openModal: (val: boolean) => void;
}
const Header = ({ openModal }: Iprops) => {
  return (
    <header className="bg-white/90 py-4 sticky top-0 left-0 right-0 z-50 shadow mb-10">
      <div className="container">
        <div className="w-full flex items-center justify-between ">
          <h1 className="text-3xl capitalize font-bold">
            latest <span className="text-indigo-600">products</span>{" "}
          </h1>
          <button
            onClick={() => openModal(true)}
            className="bg-indigo-600 hover:bg-indigo-700 capitalize text-white text-xl rounded-md py-2 px-4"
          >
            Build now
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
