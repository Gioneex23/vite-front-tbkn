import Navbar from "../Compos/navbar";
import Footer from "../Compos/footer";
import Product from "../Compos/product";
import pcimg from "../assets/pc.webp";
import Carro from "../Compos/carro";

const Lista = () => {
  return (
    <>
      <div className="">
        <div className="bg-main-yellow shadow-xl mb-1">
          <Navbar />
        </div>
        <div className="flex ">
          <div className=" ">
            <Carro image={pcimg} name="Producto 1" price={9.99} reviews={0} />
          </div>
          <div className=" ml-10 flex flex-wrap justify-end ">
            <Product
              image={pcimg}
              name="Producto 1"
              price={9.99}
              reviews={10}
            />
            <Product
              image={pcimg}
              name="Producto 2"
              price={19.99}
              reviews={5}
            />
            <Product
              image={pcimg}
              name="Producto 3"
              price={29.99}
              reviews={15}
            />
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default Lista;
