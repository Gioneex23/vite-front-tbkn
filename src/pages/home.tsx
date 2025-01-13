// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "../Compos/navbar";
import Footer from "../Compos/footer";
import fondo from "../assets/fondo.jpg";
import pcimg from "../assets/pc.webp";
import { Link } from "react-router-dom";

const Home = () => {

  const user = sessionStorage.getItem("user")
    ? JSON.parse(sessionStorage.getItem("user")!)
    : null;
  console.log("Usuario en sesión:", user);

  if (user) {
    console.log("Usuario en sesión:", user);
  } else {
    console.log("No hay usuario en sesión");
  }

  return (
    <>
      <div className="">
        <Navbar />
      </div>
      <div>
        <div className="flex justify-center p-10 text-[25px] font-bold">
          <h1>Descubre | Innova | Evoluciona</h1>
        </div>
        <div className="">
          <img src={fondo} className="" alt="" />
        </div>
        <div>
          <h1 className="flex justify-center p-20 text-[25px] font-bold ">
            Categorías
          </h1>
        </div>
        <div>
          <div className="flex justify justify-between lg:py-5 px-20 p-20 mb-10 ">
            <div className="ml-20 h-10vh ">
              <Link to="/list">
                <img src={pcimg} alt="" />
                <h2 className="flex justify-center">Categoria 1</h2>
              </Link>
            </div>
            <div className="h-10vh ">
              <Link to="/list">
                <img src={pcimg} alt="" />
                <h2 className="flex justify-center">Categoria 2</h2>
              </Link>
            </div>
            <div className="mr-20 h-10vh ">
              <Link to="/list">
                <img src={pcimg} alt="" />
                <h2 className="flex justify-center">Categoria 3</h2>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="sticky bottom-0">
        <Footer />
      </div>
    </>
  );
};

export default Home;
