import React, { useState, useEffect } from "react";

const apiUrl = import.meta.env.VITE_DOMAIN;

export interface ProductProps {
  image: string;
  name: string;
  price: number;
  desc: string;
  stock: number;
  productId: number;
}

const Product: React.FC<ProductProps> = ({
  image,
  name,
  price,
  desc,
  stock,
  productId,
}) => {
  const user = sessionStorage.getItem("user")
    ? JSON.parse(sessionStorage.getItem("user")!)
    : null;

  const [quantity, setQuantity] = useState<number>(0);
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

  // Calcula el stock disponible para el producto actual
  const stockDisponible =
    carritoItems.find((item: any) => item.productoId === productId)?.stockDisponible ??
    stock;

  const handleAddToCart = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      console.error("No hay un usuario en sesión.");
      alert("Debes iniciar sesión para agregar productos al carrito.");
      return;
    }

    const userId = user.id;
    const url = `${apiUrl}/carrito/${userId}`;

    const body = {
      productos: [
        {
          productoId: productId,
          cantidad: quantity,
        },
      ],
    };

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const error = await response.json();
        console.error("Error al agregar al carrito:", error.error);
        alert(error.error);

        return;
      }

      const carritoActualizado = await response.json();
      console.log("Carrito actualizado:", carritoActualizado);
      alert("Producto agregado al carrito con éxito!");
      setQuantity(0);
    } catch (error) {
      console.error("Error de red:", error);
      alert("Hubo un error al agregar al carrito.");
    }
  };

  return (
    <div className="flex items-center justify-center border-b-2 border-main-black  p-4">
      <div className="object-cover">
        <img className="w-24 h-24 object-cover" src={image} alt={name} />
      </div>
      <div className="px-[10vh]">
        <div className="font-bold text-xl mb-2">{name}</div>
        <p className="text-gray-700 text-base">${price.toFixed(2)}</p>
      </div>
      <div className="flex-1 px-[10vh]">
        <div className="text-xl mb-2">{desc}</div>
      </div>
      <div className="px-[10vh] flex flex-col">
        {user ? (
          <form onSubmit={handleAddToCart} action="post" className="">
            <button type="submit" className="text-black font-bold py-2">
              Agregar al carrito
            </button>
            <input
              type="number"
              name="num_items"
              id={`${productId}`}
              min="0"
              max={stockDisponible}
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value))}
              className="w-12 border rounded-md flex ml-10 text-center"
            />
          </form>
        ) : (
          <p>Inicia sesión para agregar productos al carrito.</p>
        )}
      </div>
    </div>
  );
};

export default Product;
