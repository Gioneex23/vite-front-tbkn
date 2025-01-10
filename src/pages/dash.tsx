import React, { useState } from "react";
import Navbar from "../Compos/navbar";
import Footer from "../Compos/footer";

const Dash: React.FC = () => {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  const [imagen, setImagen] = useState("");
  const [categoria, setCategoria] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí puedes agregar la lógica para manejar la subida de archivos a la base de datos
    console.log("Nombre:", nombre);
    console.log("Descripción:", descripcion);
    console.log("Precio:", precio);
    console.log("Stock:", stock);
    console.log("Imagen:", imagen);
    console.log("Categoría:", categoria);
  };

  return (
    <>
      <Navbar />
      <div className="flex items-center justify-center min-h-screen bg-gray-100 ">
        <div className="w-full max-w-lg border border-1 border-main-yellow rounded-md shadow-lg ">
          <form
            onSubmit={handleSubmit}
            className="bg-white shadow-md rounded px-8 pt-6 pb-6 mb-4"
          >
            <h2 className="text-2xl font-bold mb-6 text-center">
              Subir Producto
            </h2>
            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="nombre"
              >
                Nombre
              </label>
              <input
                type="text"
                id="nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className="shadow  border rounded w-full py-2 px-3 "
                placeholder="Nombre del producto"
              />
            </div>
            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="descripcion"
              >
                Descripción
              </label>
              <textarea
                id="descripcion"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                className="shadow  border rounded w-full py-2 px-3 "
                placeholder="Descripción del producto"
              />
            </div>
            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="precio"
              >
                Precio
              </label>
              <input
                type="number"
                id="precio"
                step={0.01}
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
                className="shadow  border rounded w-full py-2 px-3 "
                placeholder="Precio del producto"
              />
            </div>
            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="stock"
              >
                Stock
              </label>
              <input
                type="number"
                id="stock"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="shadow  border rounded w-full py-2 px-3 "
                placeholder="Stock del producto"
              />
            </div>
            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="imagen"
              >
                Imagen
              </label>
              <input
                type="text"
                id="imagen"
                value={imagen}
                onChange={(e) => setImagen(e.target.value)}
                className="shadow  border rounded w-full py-2 px-3 "
                placeholder="URL de la imagen del producto"
              />
            </div>
            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="categoria"
              >
                Categoría
              </label>
              <input
                type="text"
                id="categoria"
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
                className="shadow  border rounded w-full py-2 px-3 "
                placeholder="Categoría del producto"
              />
            </div>
            <div className="flex items-center justify-between">
              <button type="submit" className="font-bold rounded ">
                Subir Producto
              </button>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Dash;
