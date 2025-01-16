import React from "react";
import { ProductProps } from "./product";

const ProductFac: React.FC<ProductProps> = ({ name, price }) => {
  return (
    <>
      <div className="border-b border-main-black  p-4">
        <div className="flex justify-between">
          <div className="font-bold text-xl mb-2 mr-5">{name}</div>
          <p className=" mt-1">${price.toFixed(2)}</p>
          <div className="flex  justify-end">
            <p>Cantidad: {}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductFac;
