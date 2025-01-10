import { Link } from "react-router-dom";

const Signin = () => {
  return (
    <div className="bg-main-yellow flex justify-center items-center min-h-screen">
      <form
        className="w-full flex justify-center items-center"
        action=""
        method="post"
      >
        <div className="form-group bg-main-white p-20 rounded-2xl grid shadow m-5">
          <p className="text-center text-4xl font-bold text-main-black ">
            Registrate
          </p>
          <div className="input-group py-3 mt-3">
            <input
              className=" w-[355px] border-b-2 border-black-100 focus:outline-none  px-2 py-1"
              name="nombre_user"
              type="text"
              placeholder="Nombres"
              autoComplete="given-name"
            />
          </div>
          <div className="input-group py-3 mt-3">
            <input
              className=" w-[355px] border-b-2 border-black-100 focus:outline-none  px-2 py-1"
              name="apellido_user"
              type="text"
              placeholder="Apellidos"
              autoComplete="family-name"
            />
          </div>
          <div className="input-group py-3 mt-3">
            <input
              className=" w-[355px] border-b-2 border-black-100 focus:outline-none  px-2 py-1"
              name="email"
              type="email"
              placeholder="Correo Electrónico"
              autoComplete="email"
            />
          </div>
          <div className="input-group py-3 mt-3 ">
            <input
              className=" w-[355px] border-b-2 border-black-100 focus:outline-none  px-2 py-1"
              name="password"
              type="password"
              placeholder="Contraseña"
              autoComplete="current-password"
            />
          </div>
          <div className="input-group py-3 mt-3">
            <input
              className=" w-[355px] border-b-2 border-black-100 focus:outline-none  px-2 py-1"
              name="conf"
              type="text"
              placeholder="Confirmación de Contraseña"
            />
          </div>
          <div className="flex justify-center mt-5">
            <div className="flex items-center gap-1">
              <input
                className="form-check-input p-2 cursor-pointer"
                type="checkbox"
              />
              <p className="pt-1 p-1 text-sm">Mantener sesión iniciada</p>
            </div>
          </div>
          <div className="flex justify-center mt-5 ">
            <input
              type="submit"
              className="btn form-control bg-main-black text-main-yellow w-64 justify-center mt-5 rounded font-bold shadow-sm cursor-pointer"
              value="Crear Cuenta"
              name="submit"
            />
          </div>
          <div className="flex gap-1 justify-center mt-10">
            <p>Ya tienes cuenta? </p>
            <Link to="/login">
              <p className=" text-main-yellow font-bold">Inicia Sesión</p>
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Signin;
