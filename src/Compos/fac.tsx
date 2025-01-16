import { useState } from "react";
import ProductFac from "./product_fac";

interface FacturaItem {
  id: number;
  cantidad: number;
  precio: number;
  producto: {
    id: number;
    nombre: string;
    precio: number;
    // Add other product properties as needed
  };
}

interface FacturaProps {
  id: number;
  fecha: string;
  total: number;
  estado: string;
  factura_items: FacturaItem[];
}

const Factura = ({ id, fecha, total, estado, factura_items }: FacturaProps) => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  // Format date to a readable string
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <div className="mb-4">
      <div
        className="flex flex-row border border-main-yellow rounded p-4"
      >
        <p className="basis-1/3 text-xl font-bold">
          Factura #{id} - {formatDate(fecha)}
        </p>
        <p className="basis-1/3 text-xl">
          Total: ${total.toFixed(2)}
        </p>
        <p className="basis-1/6 text-xl capitalize">
          {estado}
        </p>
        <button
          className="ml-auto bg-main-yellow font-bold py-1 px-4 rounded"
          onClick={toggleVisibility}
        >
          {isVisible ? "Esconder" : "Mostrar"}
        </button>
      </div>
      <div
        className={`mx-5 border border-main-black rounded mt-2 border-b-0 transition-all duration-1000 ease-in-out transform ${
          isVisible ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        } overflow-hidden`}
      >
        {isVisible && (
          <>
            {factura_items.map((item) => (
              <ProductFac
                key={item.id}
                name={item.producto.nombre}
                price={item.precio}
                quantity={item.cantidad}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default Factura;