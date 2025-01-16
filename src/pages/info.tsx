import { useEffect, useState } from "react";
import Footer from "../Compos/footer";
import Navbar from "../Compos/navbar";
import { useNavigate } from "react-router-dom";
import Factura from "../Compos/fac";
const apiUrl = import.meta.env.VITE_DOMAIN;

interface FacturaType {
  id: number;
  fecha: string;
  total: number;
  estado: string;
  factura_items: Array<{
    id: number;
    cantidad: number;
    precio: number;
    producto: {
      id: number;
      nombre: string;
      precio: number;
    };
  }>;
}

const Info = () => {
  const [user, setUser] = useState(null);
  const [facturas, setFacturas] = useState<FacturaType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserAndFacturas = async () => {
      try {
        const user = sessionStorage.getItem("user")
          ? JSON.parse(sessionStorage.getItem("user")!)
          : null;
        
        if (!user) {
          throw new Error("Usuario no encontrado");
        }

        const email = user.email;

        // Fetch user data
        const userResponse = await fetch(`${apiUrl}/usuarios/email/${email}`);
        if (!userResponse.ok) {
          throw new Error("Error al obtener los datos del usuario");
        }
        const userData = await userResponse.json();
        setUser(userData);

        // Fetch facturas for the user
        const facturasResponse = await fetch(`${apiUrl}/factura/${userData.id}`);
        if (!facturasResponse.ok) {
          throw new Error("Error al obtener las facturas");
        }
        const facturasData = await facturasResponse.json();
        setFacturas(facturasData);

      } catch (err) {
        console.error(err);
        setError("No se pudo cargar la información del usuario.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserAndFacturas();
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("user");
    navigate("/login");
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
      <div className="">
        <Navbar />
      </div>
      <div className="flex flex-row mx-auto mt-10">
        <div className="flex flex-col basis-1/2 ml-10">
          <div className="flex mb-5">
            <h1 className="text-4xl font-bold">Perfil de Usuario</h1>
          </div>
          <div className="flex flex-col border border-main-black shadow-md rounded-lg p-6 max-w-lg">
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
              className="bg-main-yellow text-white px-5 py-2 mt-3 rounded font-bold"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
        <div className="flex flex-col basis-1/2">
          <h1 className="text-4xl font-bold">Historial de Compras</h1>
          <div className="border border-main-black shadow-md rounded-lg p-6 mt-5 max-w-2xl">
            {facturas.length > 0 ? (
              facturas.map((factura) => (
                <Factura
                  key={factura.id}
                  id={factura.id}
                  fecha={factura.fecha}
                  total={factura.total}
                  estado={factura.estado}
                  factura_items={factura.factura_items}
                />
              ))
            ) : (
              <p className="text-center text-lg text-gray-500">
                No hay facturas disponibles
              </p>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Info;