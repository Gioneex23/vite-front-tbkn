import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      <footer className="w-full h-auto bg-main-yellow text-black py-10 absolute  bottom-[-80vh]">
        <div className="flex justify-between text-md pb-6 ml-40">
          <div>
            <h1 className="font-bold text-xl">ElectroShop.</h1>
            <p>
              Av. Jose María Urbina, frente al parque "La Rotonda".
              <br />
              Universidad Técnica de Manabí
            </p>
          </div>

          {/* Separador Vertical */}
          <div className="border-l border-black mx-10"></div>

          {/* Sección Central - Enlaces */}
          <div className="mr-20">
            <h2 className="font-bold text-xl">Enlaces</h2>
            <ul className="">
              <Link to="/">
                <li className="py-2 hover:text-main-white cursor-pointer">
                  Principal
                </li>
              </Link>
              <Link to="/list">
                <li className="py-2 hover:text-main-white transition  cursor-pointer">
                  Productos
                </li>
              </Link>
              <Link to="/about">
                <li className="py-2 hover:text-main-white transition  cursor-pointer">
                  Quienes Somos
                </li>
              </Link>
              <Link to="/contact">
                <li className="py-2 hover:text-main-white transition cursor-pointer">
                  Contactos
                </li>
              </Link>
            </ul>
          </div>

          {/* Sección Derecha - Formulario */}
          <div className="mr-40">
            <h2 className="font-bold text-xl">Escríbenos</h2>
            <form action="">
              <input
                type="email"
                className="bg-main-yellow border-b border-black placeholder-main-black focus:outline-none py-1"
                placeholder="Escriba su correo electrónico"
                required
              />
              <button
                type="submit"
                className="ml-2 text-black  hover:text-main-white transition"
              >
                ENVIAR
              </button>
            </form>
          </div>
        </div>

        {/* Sección Inferior */}
        <div className="text-center pt-6">
          <p className="border-t border-black mx-10"></p>
          <p className="pt-4">
            2024 ElectroShop. Todos los derechos de autor reservados.
          </p>
        </div>
      </footer>
    </>
  );
};
export default Footer;
