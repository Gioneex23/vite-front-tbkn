const Footer = () => {
  return (
    <footer className="footer w-full h-80 bg-main-yellow static bottom-">
      <div className="flex justify-around text-lg py-10">
        <div className="">
          <h1>Tabouken</h1>
          <p>
            ByPass - Urbanización "Portón del Norte"
            <br />
            Diagonal a MANAMED
          </p>
        </div>
        <div>
          <ul>
            <li>
              <h1>Enlaces</h1>
            </li>
            <li>Principal</li>
            <li>Productos</li>
            <li>Quienes Somos</li>
            <li>Contactos</li>
          </ul>
        </div>
        <div>
          <h1>Escríbenos</h1>
          <form action="">
            <input
              type="email"
              name=""
              id=""
              className="bg-main-yellow placeholder-main-black  hover:text-main-white transition border-b hover:border-main-white cursor-pointer  "
              placeholder="Escriba aquí su correo "
            />
            <button
              className=" ml-5 hover:text-main-white transition border-b hover:border-main-white cursor-pointer"
              type="submit"
            >
              Enviar
            </button>
          </form>
        </div>
      </div>
      <div className="text-center pt-7">
        <p>
          ---------------------------------------------------------------------------------------
        </p>
        <p>© 2024 Tabouken - Todos los derechos de autor reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
