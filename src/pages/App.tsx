// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "../Compos/navbar";
import fondo from "../assets/fondo.jpg";
import Categorias from "../Compos/category";

const App = () => {
  /*const toP = (page) => () => {
    setPage(page);
  };*/
  return (
    <>
      <div className="bg-main-yellow shadow-xl mb-1">
        <Navbar />
      </div>
      <div className="flex justify-center p-10 text-[25px] font-bold">
        <h1>Descubre | Innova | Evoluciona</h1>
      </div>
      <div className="">
        <img src={fondo} className="object-scale-down" alt="" />
      </div>
      <div>
        <h1 className="flex justify-center p-20 text-[25px] font-bold ">
          Categorías
        </h1>
        <Categorias />
      </div>
    </>
  );
};

export default App;
