import React from "react";

interface ProductProps {
  image: string;
  name: string;
  price: number;
  rating: number;
  reviews: number;
}

const Product: React.FC<ProductProps> = ({
  image,
  name,
  price,
  rating,
  reviews,
}) => {
  return (
    <div className="flex items-center justify-between border-b-2 border-gray-300 p-4">
      {/* Imagen del producto */}
      <img className="w-24 h-24 object-cover" src={image} alt={name} />

      {/* Descripción del producto */}
      <div className="flex-1 px-[60vh]">
        <div className="font-bold text-xl mb-2">{name}</div>
        <p className="text-gray-700 text-base">${price.toFixed(2)}</p>
        <div className="flex items-center mt-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-4 h-4 fill-current ${
                  i < rating ? "text-yellow-500" : "text-gray-300"
                }`}
                viewBox="0 0 24 24"
              >
                <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.4 8.168L12 18.896l-7.334 3.869 1.4-8.168L.132 9.21l8.2-1.192L12 .587z" />
              </svg>
            ))}
          </div>
          <span className="ml-2 text-gray-600">({reviews})</span>
        </div>
      </div>

      {/* Botón de agregar al carrito */}
      <div>
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Agregar al carrito
        </button>
      </div>
    </div>
  );
};

export default Product;
