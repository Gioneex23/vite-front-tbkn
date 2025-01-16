import { Link } from "react-router-dom";
import { FaGoogle } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { useState } from "react";
const apiUrl = import.meta.env.VITE_DOMAIN;
const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      const response = await fetch(`${apiUrl}/usuarios/email/${formData.email}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log("Usuario encontrado:", data);
  
        if (data.password === formData.password) {
          // Crear sesión en sessionStorage
          sessionStorage.setItem("user", JSON.stringify(data));
  
          alert("Usuario autenticado exitosamente");
          console.log("Usuario autenticado:", data);
  
          // Redirigir a otra página (opcional)
          window.location.href = "/list";
        } else {
          alert("Contraseña incorrecta");
        }
      } else {
        const error = await response.json();
        alert("Correo electrónico incorrecto: " + error.error);
      }
    } catch (error) {
      console.error("Error al conectar con el servidor:", error);
      alert("No se pudo conectar con el servidor");
    }
  };
  


  return (
    <div className="bg-main-yellow flex justify-center items-center min-h-screen">
      <form
        className="w-full flex justify-center items-center"
        action=""
        method="post"
        onSubmit={handleSubmit}
      >
        <div className="form-group bg-main-white p-20 rounded-2xl grid shadow m-5">
          <p className="text-center text-4xl font-bold text-main-black ">
            Iniciar Sesión
          </p>
          <div className="input-group py-5 mt-5">
            <input
              className=" w-[355px] border-b-2 border-black-100 focus:outline-none  px-2 py-1"
              name="email"
              type="email"
              placeholder="Correo Electrónico"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div className="py-5 ">
            <input
              className=" w-[355px] border-b-2 border-black-100 focus:outline-none  px-2 py-1"
              name="password"
              type="password"
              placeholder="Contraseña"
              autoComplete="current-password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          <div className="flex justify-center mt-5">
            <div className="flex items-center gap-1">
              <input
                className="form-check-input p-2 cursor-pointer"
                type="checkbox"
              />
              <p className="pt-1 p-1  text-sm">Mantener sesión iniciada</p>
              <a
                href="#"
                className="text-main-yellow font-bold ps-5 flex  text-sm"
              >
                Olvidaste tu contraseña?
              </a>
            </div>
          </div>
          <div className="flex justify-center mt-5 ">
            <input
              type="submit"
              className="btn form-control bg-main-black text-main-yellow w-64 justify-center mt-5 rounded font-bold shadow-sm cursor-pointer"
              value="Iniciar"
              name="submit"
            />
          </div>
          <div className="flex gap-1 justify-center mt-10">
            <p>No tienes cuenta? </p>
            <Link to="/signin">
              <p className=" text-main-yellow font-bold">Registrarse</p>
            </Link>
          </div>
          <div className="mt-8 flex justify-around">
            <div className="">
              <Link to={"google.com"} className="">
                <FaGoogle size={48} color="#00000099" />
              </Link>
              <p className="mt-3">Google</p>
            </div>
            <div>
              <Link to={""}>
                <FaFacebookF size={48} color="#00000099" className="ml-3 " />
              </Link>
              <p className="mt-3">Facebook</p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Login;
