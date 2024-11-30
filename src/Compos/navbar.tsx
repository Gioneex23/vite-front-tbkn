import { Link } from "react-scroll";
import logolargo from "../assets/LogoLargoBlanco.svg";

const Navbar = () => {
  const contenido = (
    <div>
      <ul>
        <Link to="Principal">
          <li>Principal</li>
        </Link>
        <Link to="Productos">
          <li>Lista de Productos</li>
        </Link>
        <Link to="Info">
          <li>Sobre Nosotros</li>
        </Link>
        <Link to="Contactos">
          <li>Contactos</li>
        </Link>
      </ul>
    </div>
  );
  return (
    <nav>
      <div className="h-10vh flex justify justify-between z-50 text-white lg:py-5 px-20 p-4">
        <div className="flex  flex-1">
          <img className="w-1/4" src={logolargo} alt="" />
        </div>
        <div className="lg:flex md:flex lg:flex-1 items center justify-end font-normal hidden">
          <div className="flex-10">
            <ul className="flex gap-8 mr-16 my-4 text-[18px]">
              <Link to="Principal">
                <li>Principal</li>
              </Link>
              <Link to="Productos">
                <li>Lista de Productos</li>
              </Link>
              <Link to="Info">
                <li>Sobre Nosotros</li>
              </Link>
              <Link to="Contactos">
                <li>Contactos</li>
              </Link>
            </ul>
          </div>
        </div>
        <div className="my-4">
          <button className="block  transition">icono</button>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
