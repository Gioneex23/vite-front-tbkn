import Navbar from "../Compos/navbar";
import Footer from "../Compos/footer";
import Product from "../Compos/product";
import pcimg from "../assets/pc.webp";
import Carro from "../pages/carro";
import React, { useEffect, useState } from "react";

const Lista = () => {
  /* const [data, setData] = useState(null);

   *  useEffect(() => {
   *    fetch('http://localhost:5000/api/data') // URL del backend
   *      .then((response) => response.json()) // Parsear respuesta JSON
   *      .then((data) => setData(data)) // Guardar datos en el estado
   *      .catch((error) => console.error('Error:', error));
   *  }, []); */
  const [productos, setProductos] = useState([]);
  useEffect(() => {
    fetch("http://localhost:5000/api/productos") // URL del backend
      .then((response) => response.json()) // Parsear respuesta JSON
      .then((data) => setProductos(data)) // Guardar datos en el estado
      .catch((error) => console.error("Error:", error));
  }, []);

  return (
    <>
      <div className="">
        <div className="bg-main-yellow shadow-xl mb-1">
          <Navbar />
        </div>

        <div className="flex ">
          <div className=" ">
            <Product
              image={pcimg}
              name="Producto 1"
              price={9.99}
              reviews={0}
              desc="a"
            />
          </div>
          <div className=" ml-10 flex flex-wrap justify-end ">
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
            {/* <Product
			  image={pcimg}
			  name="Producto 2"
			  price={19.99}
			  reviews={5}s

			  />
			  <Product
			  image={pcimg}
			  name="Producto 3"
			  price={29.99}
			  reviews={15}
			  /> */}
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default Lista;
