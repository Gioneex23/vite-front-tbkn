import img from "../assets/pc.webp";

const Categorias = () => {
  return (
    <>
      <div className="flex justify justify-between lg:py-5 px-20 p-20 my-10 ">
        <div className="ml-20 h-10vh ">
          <img src={img} alt="" />
          <h1 className="flex justify-center">Categoria 1</h1>
        </div>
        <div className="h-10vh ">
          <img src={img} alt="" />
          <h1 className="flex justify-center">Categoria 2</h1>
        </div>
        <div className="mr-20 h-10vh ">
          <img src={img} alt="" />
          <h1 className="flex justify-center">Categoria 3</h1>
        </div>
      </div>
    </>
  );
};
export default Categorias;
