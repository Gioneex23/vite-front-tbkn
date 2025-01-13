import Navbar from "../Compos/navbar";
import Footer from "../Compos/footer";

const About = () => {
  return (
    <>
      <div className="bg-main-yellow shadow-xl mb-1">
        <Navbar />
      </div>
      <div className="flex items-center justify-center ">
        <h1>Quienes somos</h1>
      </div>
      <Footer />
    </>
  );
};

export default About;
