import { useEffect, useState } from "react";
import Footer from "../Compos/footer";
import Navbar from "../Compos/navbar";
import { useNavigate } from "react-router-dom";
import ProductFac from "../Compos/product_fac";
import Fac from "../Compos/fac";
const apiUrl = import.meta.env.VITE_DOMAIN;

const Info = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        // Cambia este correo por el del usuario autenticado
        const user = sessionStorage.getItem("user")
          ? JSON.parse(sessionStorage.getItem("user")!)
          : null;
        console.log("Usuario en sesión:", user);

        const email = user.email;

        const response = await fetch(
          `${apiUrl}/usuarios/email/${email}`
        );
        if (!response.ok) {
          throw new Error("Error al obtener los datos del usuario");
        }

        const data = await response.json();
        setUser(data);
      } catch (err) {
        console.error(err);
        setError("No se pudo cargar la información del usuario.");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };
  // Manejar el logout
  const handleLogout = () => {
    // Aquí puedes eliminar cualquier información de autenticación (por ejemplo, un token o correo almacenado)
    sessionStorage.removeItem("user"); // Ejemplo: eliminar el usuario de sessionStorage
    navigate("/login"); // Redirige al usuario a la página de inicio de sesión
  };

  if (loading) {
    return (
      <>
        <div className="bg-main-yellow shadow-xl mb-1">
          <Navbar />
        </div>
        <div className="flex justify-center items-center min-h-screen">
          <p className="text-center text-2xl font-bold">Cargando...</p>
        </div>
        <Footer />
      </>
    );
  }

  if (error) {
    return (
      <>
        <div className="bg-main-yellow shadow-xl mb-1">
          <Navbar />
        </div>
        <div className="flex justify-center items-center min-h-screen">
          <p className="text-center text-2xl font-bold text-red-500">{error}</p>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <div className=" ">
        <Navbar />
      </div>
      <div className="flex flex-row  mx-auto mt-10">
        <div className="flex flex-col basis-1/2 ml-10">
          <div className="flex   mb-5">
            <h1 className="text-4xl font-bold">Perfil de Usuario</h1>
          </div>
          <div className="flex flex-col border border-main-black shadow-md rounded-lg p-6  max-w-lg">
            <p className="text-xl font-semibold">Información del usuario:</p>
            <ul className="mt-4 space-y-3 text-lg">
              <li>
                <strong>Nombre:</strong> {user.nombre}
              </li>
              <li>
                <strong>Apellido:</strong> {user.apellido}
              </li>
              <li>
                <strong>Correo Electrónico:</strong> {user.email}
              </li>
              <li>
                <strong>Tipo:</strong> {user.tipo}
              </li>
            </ul>
            <button
              onClick={handleLogout}
              className="bg-main-yellow text-white px-5 py-2 mt-3  rounded font-bold"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
        <div className="flex flex-col basis-1/2 ">
          <h1 className="text-4xl font-bold">Historial de Compras</h1>
          <div className="border border-main-black shadow-md rounded-lg p-6 mt-5 max-w-2xl">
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
            <div
              className={`mx-5 border border-main-black rounded mt-2 border-b-0 transition-all duration-1000 ease-in-out transform ${
                isVisible ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
              } overflow-hidden`}
            >
              {isVisible && (
                <>
                  <ProductFac name="Producto 1" price={100} />
                  <ProductFac name="Producto 2" price={200} />
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Info;
