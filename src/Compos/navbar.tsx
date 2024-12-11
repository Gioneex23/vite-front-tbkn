import { useState } from "react";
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

const Navbar = () => {
  const [click, setClick] = useState(false);
  const handleClick = () => setClick(!click);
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
        <Link to="Contactos">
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
        <div className="h-10vh flex justify justify-between z-50 text-white lg:py-5 px-20 p-4 ">
          <div className="flex flex-1">
            <a href="Principal"></a>
            <img className="lg:w-1/3 sm:w-3/4" src={logolargo} alt="" />
            <a />
          </div>
          <div className="lg:flex md:flex lg:flex-1 items mt-2 center justify-center  hidden">
            <div className="flex-10">
              <ul className="flex gap-6 mr-24 my-2 text-[18px] ">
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

          <div className="my-4 flex justify-between m">
            <button className="mr-5 transition ease-in-out delay-20 bg-main-yellow hover:-translate-y-1 hover:scale-110  duration-100">
              <IoSearchOutline size={28} />
            </button>
            <button className="mr-5 transition ease-in-out delay-20 bg-main-yellow hover:-translate-y-1 hover:scale-110  duration-100">
              <HiOutlineShoppingCart size={28} />
            </button>
            <button className=" transition ease-in-out delay-20 bg-main-yellow hover:-translate-y-1 hover:scale-110  duration-100">
              <IoPersonCircleOutline size={28} />
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};
export default Navbar;
