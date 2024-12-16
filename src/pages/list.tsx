import Navbar from "../Compos/navbar";
import Footer from "../Compos/footer";

const Lista = () => {
  return (
    <div>
      <div className="bg-main-yellow shadow-xl mb-1">
        <Navbar />
      </div>
      <h1>Productos</h1>
      <Footer />
    </div>
  );
};

export default Lista;
