interface ProductFacProps {
  name: string;
  price: number;
  quantity: number;
}

const ProductFac = ({ name, price, quantity }: ProductFacProps) => {
  return (
    <div className="flex flex-row border-b border-main-black p-4">
      <p className="basis-1/3">{name}</p>
      <p className="basis-1/3">Cantidad: {quantity}</p>
      <p className="basis-1/3">Precio: ${price.toFixed(2)}</p>
    </div>
  );
};

export default ProductFac;