import Footer from "../Compos/footer";
import Navbar from "../Compos/navbar";
import Product from "../Compos/product";
import pcimg from "../assets/pc.webp";

const Carrito = () => {
  return (
    <>
      <div className="bg-main-yellow shadow-xl mb-1">
        <Navbar />
      </div>
      <h1>vroom</h1>
      <div>
        <Product
          image={pcimg}
          name="Producto 1"
          price={9.99}
          rating={4}
          reviews={10}
        />
      </div>
      <Footer />
    </>
  );
};

export default Carrito;
