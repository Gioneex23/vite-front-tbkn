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
  const [user, setUser] = useState(() => {
    const storedUser = sessionStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [quantity, setQuantity] = useState<number>(0);
  const [carritoItems, setCarritoItems] = useState<any[]>([]);
  const [carritoFetched, setCarritoFetched] = useState(false); // Flag para evitar múltiples fetches.

  useEffect(() => {
    if (user && !carritoFetched) {
      const fetchCarrito = async () => {
        try {
          const response = await fetch(`${apiUrl}/carrito/${user.id}`);
          const data = await response.json();
          setCarritoItems(data.carrito_items || []);
          setCarritoFetched(true); // Evita futuras llamadas.
        } catch (error) {
          console.error("Error al obtener el carrito:", error);
        }
      };

      fetchCarrito();
    }
  }, [user, carritoFetched]); // carritoFetched asegura que el efecto no se repita innecesariamente.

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
      alert("Producto agregado al carrito con éxito!");
      setQuantity(0);
      setCarritoFetched(false); // Permite refetch si el carrito cambia.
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
              max={stockDisponible} // Usar stock disponible calculado.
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
