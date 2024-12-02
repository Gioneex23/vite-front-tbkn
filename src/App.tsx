import Contact from "./Compos/contact";
import Navbar from "./Compos/navbar";
import fondo from "./assets/fondo.jpg";
import Categorias from "./Compos/category";

const App = () => {
  return (
    <>
      <div className="bg-main-yellow">
        <Navbar />
      </div>
      <div>
        <img src={fondo} className="object-scale-down" alt="" />
      </div>
      <div className="flex justify-center p-10 text-[25px]">
        <h1>Descubre | Innova | Evoluciona</h1>
      </div>
      <div>
        <Categorias />
      </div>
    </>
  );
};

export default App;
