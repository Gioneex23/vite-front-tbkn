import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import logolargo from "../assets/LogoLargoBlanco.svg";
import { IoSearchOutline } from "react-icons/io5";
import { HiOutlineShoppingCart } from "react-icons/hi";
import { IoPersonCircleOutline } from "react-icons/io5";
import { IoIosMenu } from "react-icons/io";
import { FaTimes } from "react-icons/fa";

/*import { BrowserRouter, Router, Routes, Route } from "react-router-dom";
import Productos from "../pages/list";*/

// import { PiLineVertical } from "react-icons/pi";

const Navbar: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [click, setClick] = useState(false);
  const searchRef = useRef<HTMLFormElement>(null);

  const handleSearchClick = () => {
    setIsExpanded(!isExpanded);
  };

  const handleClick = () => setClick(!click);

  const handleClickOutside = (event: MouseEvent) => {
    if (
      searchRef.current &&
      !searchRef.current.contains(event.target as Node)
    ) {
      setIsExpanded(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  let diruser = "";
  const user = sessionStorage.getItem("user")
    ? JSON.parse(sessionStorage.getItem("user")!)
    : null;
  console.log("Usuario en sesión:", user);

  if (user) {
    console.log("Usuario en sesión:", user);
    diruser = "/info";
  }else {
    console.log("No hay usuario en sesión");
    diruser = "/login";
  }

  const contenido = (
    <div className="lg:hidden block absolute top-16 w-full left-0 right-0 bg-main-yellow transition">
      <ul className="text-center text-x1 p-20">
        <Link to="/">
          <li className="my-4 py-4 hover:text-main-white transition border-b hover:border-main-white cursor-pointer">
            Principal
          </li>
        </Link>
        <Link to="/list">
          <li className="my-4 py-4 hover:text-main-white transition border-b hover:border-main-white cursor-pointer">
            Productos
          </li>
        </Link>
        <Link to="/about">
          <li className="my-4 py-4 hover:text-main-white transition border-b hover:border-main-white cursor-pointer">
            Quienes Somos
          </li>
        </Link>
        <Link to="/contact">
          <li className="my-4 py-4 hover:text-main-white transition border-b hover:border-main-white cursor-pointer">
            Contactos
          </li>
        </Link>
      </ul>
    </div>
  );

  return (
    <>
      <nav>
        <div className="h-10vh flex justify-between z-50 text-white lg:py-5 px-20 p-4 bg-main-yellow shadow-xl mb-1">
          <div className="flex w-[35vh] mr-5 mt-1">
            <Link to="/">
              <a href="Principal"></a>
              <img className="fit" src={logolargo} alt="" />
              <a />
            </Link>
          </div>
          <div className="lg:flex md:flex lg:flex-1 items mt-2 center justify-end hidden">
            <div className="flex-10">
              <ul className="flex gap-6 mr-24 my-3 text-[18px]">
                <Link to="/">
                  <li className="hover:text-main-white transition hover:border-main-white cursor-pointer">
                    Principal
                  </li>
                </Link>
                <Link to="/list">
                  <li className="hover:text-main-white ml-2 transition hover:border-main-white cursor-pointer">
                    Productos
                  </li>
                </Link>
                <Link to="/about">
                  <li className="hover:text-main-white transition hover:border-main-white cursor-pointer">
                    Quienes somos
                  </li>
                </Link>
                <Link to="/contact">
                  <li className="hover:text-main-white transition hover:border-main-white cursor-pointer">
                    Contactos
                  </li>
                </Link>
              </ul>
            </div>
          </div>
          <div>{click && contenido}</div>

          <button className="md:hidden mx-24 transition" onClick={handleClick}>
            {click ? <FaTimes size={40} /> : <IoIosMenu size={40} />}
          </button>
          <div className="my-4  flex justify-between relative">
            <IoSearchOutline
              size={28}
              className="mr-5 mt-1 text-gray-500 cursor-pointer transition ease-in-out delay-20 bg-main-yellow hover:-translate-y-1 hover:scale-110 duration-100"
              onClick={handleSearchClick}
            />
            {isExpanded && (
              <form
                action=""
                className=" absolute top-10 right-5 w-64"
                ref={searchRef}
              >
                <input
                  type="search"
                  className="pl-3 pr-3 py-2 border rounded w-full transition-opacity duration-300 ease-in-out opacity-100 transform scale-100"
                  placeholder="Buscar..."
                />
              </form>
            )}
            <Link to="/carro">
              <button className="mr-5 mt-1 transition ease-in-out delay-20 bg-main-yellow hover:-translate-y-1 hover:scale-110 duration-100">
                <HiOutlineShoppingCart size={28} />
              </button>
            </Link>
            <Link to={diruser}>
              <button className=" mt-1 transition ease-in-out delay-20 bg-main-yellow hover:-translate-y-1 hover:scale-110 duration-100">
                <IoPersonCircleOutline size={28} />
              </button>
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
