import Navbar from "../Compos/navbar";
import Footer from "../Compos/footer";
import Product from "../Compos/product";
import pcimg from "../assets/pc.webp";
import React, { useEffect, useState } from "react";
const apiUrl = import.meta.env.VITE_DOMAIN;
import { Link } from "react-router-dom";

const Lista = () => {
  const [productos, setProductos] = useState([]);
  useEffect(() => {
    fetch(`${apiUrl}/productos`)
      .then((response) => response.json()) // Parsear respuesta JSON
      .then((data) => setProductos(data)) // Guardar datos en el estado
      .catch((error) => console.error("Error:", error));
  }, []);

  const user = sessionStorage.getItem("user")
    ? JSON.parse(sessionStorage.getItem("user")!)
    : null;
  console.log("Usuario en sesión:", user);
  

  return (
    <>
      {console.log(import.meta.env.VITE_DOMAIN)}
      <div className="">
        <div className="bg-main-yellow shadow-xl mb-1">
          <Navbar />
        </div>
<<<<<<< HEAD

    <div className="">
      <div className=" flex flex-col justify-center mx-5  ">
        {/* Formating ALL the components from the data base */}
        {productos.map((producto) => (
          <Product
            image={pcimg}
            name={producto.nombre}
            price={producto.precio}
            desc={producto.descripcion}
            reviews={10}
			stock={producto.stock}
          />
        ))}
=======
        <p className="flex justify-center mr-14 mt-5 font-bold text-2xl">
          Filtros
        </p>
        <div className="mt-10 mx-10 p-2 border-b-2 border-main-black">
          <ul className="flex justify-between text-[18px] ">
            <Link to="/">
              <li className="p-2 hover:text-main-yellow cursor-pointer">
                Principal
              </li>
            </Link>
            <Link to="/list">
              <li className="p-2 hover:text-main-yellow cursor-pointer">
                Productos
              </li>
            </Link>
            <Link to="/about">
              <li className="p-2 hover:text-main-yellow cursor-pointer">
                Quienes somos
              </li>
            </Link>
          </ul>
        </div>
        <div className="mx-10  border-2 border-b-0 rounded-sm shadow-xl border-main-black my-10">
          <div className=" flex flex-col justify-center">
            {/* Formating ALL the components from the data base */}
            {productos.map((producto) => (
              <Product
                image={pcimg}
                name={producto.nombre}
                price={producto.precio}
                desc={producto.descripcion}
              />
            ))}
          </div>
        </div>

        <Footer />
>>>>>>> origin/main
      </div>
    </div>

    <Footer />
    </div>
    </>
  );
};

export default Lista;
