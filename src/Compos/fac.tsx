import { useState } from "react";
const [isVisible, setIsVisible] = useState(false);
const toggleVisibility = () => {
  setIsVisible(!isVisible);
};
const Fac = () => {
  return (
    <>
      <div
        id="capsula"
        className="flex flex-row border border-main-yellow rounded p-4"
      >
        <p className="basis-1/2 text-xl font-bold">Fac_2025_15_01</p>
        <p className="basis-1/2 text-xl">Valor de la Factura: {} </p>
        <button
          className="ml-auto bg-main-yellow font-bold py-1 px-4 rounded "
          onClick={toggleVisibility}
        >
          {isVisible ? "Esconder" : "Mostrar"}
        </button>
      </div>
    </>
  );
};

export default Fac;
