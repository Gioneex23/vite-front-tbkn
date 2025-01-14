import Footer from "../Compos/footer";
import Navbar from "../Compos/navbar";
import Product from "../Compos/product";
import ProductCar from "../Compos/product_car";
import pcimg from "../assets/pc.webp";

const Carro = () => {
  const user = sessionStorage.getItem("user")
    ? JSON.parse(sessionStorage.getItem("user")!)
    : null;
  console.log("Usuario en sesión:", user);

  if (user) {
    return (
      <>
        <div className="">
          <Navbar />
        </div>
        <div className="">
          <div className="flex justify-between my-5">
            <div className="p-4 ml-10">Productos: n</div>
            <div className="mr-10">
              <button className="bg-main-yellow rounded-md p-4">
                Realizar Compra
              </button>
            </div>
          </div>
          <div className="mx-10 border-2 border-b-0 border-main-black  rounded-md shadow-xl">
            <ProductCar
              image={pcimg}
              name="Producto 1"
              price={9.99}
              desc="a"
              stock={0}
            />
            <ProductCar
              image={pcimg}
              name="Producto 1"
              price={9.99}
              desc="a"
              stock={0}
            />
          </div>
        </div>
        <Footer />
      </>
    );
  } else {
    return (
      <>
        <div className="">
          <Navbar />
        </div>
        <div className="">
          <div className="flex justify-between my-5">
            Ingresa a la sesion primero
          </div>
        </div>
        <Footer />
      </>
    );
  }
};

export default Carro;
