import React from "react";
import { ProductProps } from "./product";

const ProductCar: React.FC<ProductProps> = ({ image, name, price, desc, cantidad, precioUnitario }) => {
  return (
    <>
      <div className="flex items-center justify-center border-b-2 border-main-black  p-4">
        <div className="object-cover ">
          <img className="w-24 h-24 object-cover " src={image} alt={name} />
        </div>
    <div className=" px-[10vh] ">
      <div className="font-bold text-xl mb-2">{name}</div>
      <p className="text-gray-700 text-base">${price.toFixed(2)}</p>
    </div>
    <div className="flex-1 px-[10vh] ">
      <div className=" text-xl mb-2">{desc}</div>
    </div>
    <div className="px-[10vh] flex flex-col">
      <p>Cantidad: {cantidad}</p>
	  <p>Precio unitario: ${precioUnitario}</p>
    </div>
    </div>
    </>
  );
};

export default ProductCar;
