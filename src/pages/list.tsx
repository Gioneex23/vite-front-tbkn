import Navbar from "../Compos/navbar";
import Footer from "../Compos/footer";
import Product from "../Compos/product";
import pcimg from "../assets/pc.webp";
import Carro from "../pages/carro";
import React, { useEffect, useState } from "react";
const apiUrl = import.meta.env.VITE_DOMAIN;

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
              />
            ))}
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default Lista;
