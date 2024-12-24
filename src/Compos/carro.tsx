import { ProductProps } from "./product";

const Carro: React.FC<ProductProps> = ({ image, name, price }) => {
  return (
    <>
      <div className="flex flex-col">
        <div className="basis-1/4 object-cover ">
          <img className="w-24 h-24 object-cover " src={image} alt={name} />
        </div>
        <div className=" px-[10vh]">
          <div className="font-bold text-xl mb-2">{name}</div>
          <p className="text-gray-700 text-base">${price.toFixed(2)}</p>
        </div>
      </div>
    </>
  );
};

export default Carro;
