import Footer from "../Compos/footer";
import Navbar from "../Compos/navbar";
import ProductCar from "../Compos/product_car";
import pcimg from "../assets/pc.webp";
import React, { useEffect, useState } from "react";
const apiUrl = import.meta.env.VITE_DOMAIN;







const Carro = () => {
  
  const user = sessionStorage.getItem("user")
			 ? JSON.parse(sessionStorage.getItem("user")!)
    : null;
  /* console.log("Usuario en sesión:", user); */

    const [carritoItems, setCarritoItems] = useState([]);
  
  useEffect(() => {
    if (user) {
      const fetchCarrito = async () => {
        try {
          const response = await fetch(`${apiUrl}/carrito/${user.id}`);
          const data = await response.json();
          setCarritoItems(data.carrito_items);
        } catch (error) {
          console.error("Error al obtener el carrito:", error);
        }
      };

      fetchCarrito();
    }
  }, [user]);
  

 const cantidadProductos = carritoItems.reduce(
   (contador, item) => contador + item.cantidad,
   0
 );

  const totalPrecio = carritoItems.reduce(
	(total, item) => total + item.producto.precio * item.cantidad,
	0
  );

  const handlePurchase = async () => {
    if (!user) {
      alert("Debes iniciar sesión para realizar una compra.");
      return;
    }
  
    try {
      const response = await fetch(`${apiUrl}/factura/${user.id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });
  
      if (response.ok) {
        const factura = await response.json();
        alert(
          `Compra realizada con éxito.\nFactura ID: ${factura.id}\nTotal: $${factura.total.toFixed(2)}`
        );
        // Opcional: podrías forzar un refetch del carrito después de la compra si es necesario.
      } else {
        const error = await response.json();
        alert(`Error al realizar la compra: ${error.error}`);
      }
    } catch (error) {
      console.error("Error al procesar la compra:", error);
      alert("Hubo un error al realizar la compra.");
    }
  };
  
  if (user) {
    return (
      <>


		<div className="">
          <Navbar />
		</div>
      <div className="">
        <div className="flex justify-between my-5">
          <div className="p-4 ml-10">Productos: {cantidadProductos}</div>
		  <div className="p-4 ml-10">Total: ${totalPrecio}</div>
          <div className="mr-10">
            <button className="bg-main-yellow rounded-md p-4"
            onClick={handlePurchase}>
              Realizar Compra
            </button>
          </div>
        </div>
		
        <div className="mx-10 border-2 border-b-0 border-main-black  rounded-md shadow-xl">

		  {carritoItems.map((item, index) => (
			<ProductCar
              image={pcimg}
              name={item.producto.nombre}
              price={item.producto.precio * item.cantidad}
              desc={item.producto.desc}
              cantidad={item.cantidad}
			  precioUnitario = {item.producto.precio}
			/>
		  ))}
          {/* <ProductCar
              image={pcimg}
              name="Producto 1"
              price={9.99}
              desc="a"
              stock={0}
			  />
			  <ProductCar
              image={pcimg}
              name="Producto 1"
              price={9.99}
              desc="a"
              stock={0}
			  /> */}
		</div>

		
      </div>
      <Footer />
      </>
    );
  } else {
    return (
      <>
        <div className="">
          <Navbar />
        </div>
        <div className="">
          <div className="flex justify-between my-5">
            Ingresa a la sesion primero
          </div>
        </div>
        <Footer />
      </>
    );
  }
};

export default Carro;
