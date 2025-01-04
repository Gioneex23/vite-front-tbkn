import Navbar from "../Compos/navbar";
import Footer from "../Compos/footer";
import Product from "../Compos/product";
import pcimg from "../assets/pc.webp";
import Carro from "../Compos/carro";
import React, { useEffect, useState } from 'react';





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
    fetch('http://localhost:5000/api/productos') // URL del backend
      .then((response) => response.json()) // Parsear respuesta JSON
      .then((data) => setProductos(data)) // Guardar datos en el estado
      .catch((error) => console.error('Error:', error));
  }, []);
  
  console.log("Entro");

  
  return (
    <>
	  <div>
		<h1>Lista de Productos</h1>
    <ul>
      {productos.map((producto) => (
        <li key={producto.id}>{producto.nombre}</li> // Cambia según los campos de tu tabla
      ))}
    </ul>
    </div>

	
    <div className="">
      <div className="bg-main-yellow shadow-xl mb-1">
        <Navbar />
      </div>


      <div className="flex ">
		<div className=" ">
          <Carro image={pcimg} name="Producto 1" price={9.99} reviews={0} />
		</div>
		<div className=" ml-10 flex flex-wrap justify-end ">
          <Product
			image={pcimg}
				  name="Producto 1"
				  price={9.99}
				  reviews={10}
          />
          {/* <Product
			  image={pcimg}
			  name="Producto 2"
			  price={19.99}
			  reviews={5}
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
