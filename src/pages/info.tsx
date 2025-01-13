import React, { useEffect, useState } from "react";
import Footer from "../Compos/footer";
import Navbar from "../Compos/navbar";
import { useNavigate } from "react-router-dom";

const Info = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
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

        const response = await fetch(`http://localhost:5000/api/usuarios/email/${email}`);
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
      <div className="bg-main-yellow shadow-xl mb-1">
        <Navbar />
      </div>
      <div className="container mx-auto mt-10">
        <div className="flex justify-between items-center mb-5">
          <h1 className="text-4xl font-bold">Perfil de Usuario</h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 font-bold"
          >
            Cerrar Sesión
          </button>
        </div>
        <div className="bg-main-white shadow-md rounded-lg p-6 mx-auto max-w-lg">
          <p className="text-xl font-semibold">Información del usuario:</p>
          <ul className="mt-4 space-y-3 text-lg">
            <li><strong>Nombre:</strong> {user.nombre}</li>
            <li><strong>Apellido:</strong> {user.apellido}</li>
            <li><strong>Correo Electrónico:</strong> {user.email}</li>
            <li><strong>Tipo:</strong> {user.tipo}</li>
          </ul>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Info;
