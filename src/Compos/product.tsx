import React from "react";

export interface ProductProps {
  image: string;
  name: string;
  price: number;
  reviews: number;
  stock: number;
  desc: string;
}

const Product: React.FC<ProductProps> = ({
  image,
  name,
  price,
  reviews,
  stock,
  desc,
}) => {
  return (
    <>
      <div className="flex items-center justify-center border-b-2 border-main-black  p-4">
        <div className="object-cover ">
          <img className="w-24 h-24 object-cover " src={image} alt={name} />
        </div>
        <div className=" px-[10vh] ">
          <div className="font-bold text-xl mb-2">{name}</div>
          <p className="text-gray-700 text-base">${price.toFixed(2)}</p>
          <div className="flex items-center mt-2">
            <div className="flex items-center"></div>
            <p>Opiniones</p>
            <span className=" ml-2 text-gray-600">({reviews})</span>
          </div>
        </div>
        <div className="flex-1 px-[10vh] ">
          <div className=" text-xl mb-2">{desc}</div>
        </div>
        <div className="px-[10vh] flex flex-col">
          <button className="text-black font-bold py-2 ">
            Agregar al carrito
          </button>
          <form action="post" className=" ">
            <input
              type="number"
              name="num_items"
              id="num_items"
              min="0"
			  max={stock}
              className="w-12 border rounded-md flex ml-10"
            />
          </form>
        </div>
      </div>
    </>
  );
};

export default Product;
