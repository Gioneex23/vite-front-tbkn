import Footer from "../Compos/footer";
import Navbar from "../Compos/navbar";
import { Link } from "react-router-dom";

const Contact = () => {
  return (
    <>
      <div className="bg-main-yellow shadow-xl mb-1">
        <Navbar />
      </div>
      <h1>adios</h1>
      <Link to="/dash">a</Link>
      <Footer />
    </>
  );
};

export default Contact;
