import Footer from "../Compos/footer";
import Navbar from "../Compos/navbar";
import Product from "../Compos/product";
import pcimg from "../assets/pc.webp";

const Carro = () => {
  return (
    <>
      <div className="">
        <Navbar />
      </div>
      <div className="flex flex-col">
        <Product
          image={pcimg}
          name="Producto 1"
          price={9.99}
          reviews={10}
          desc="a"
        />
      </div>
      <Footer />
    </>
  );
};

export default Carro;
