import Navbar from "../Compos/navbar";
import Footer from "../Compos/footer";
import Logo from "../assets/Letras.svg";

const About = () => {
  return (
    <>
      <div className="bg-main-yellow shadow-xl mb-1">
        <Navbar />
      </div>
      <div className="flex flex-col">
        <div className="flex flex-row">
          <div className="flex flex-col items-start basis-1/2  justify-center mx-10">
            <h1 className="text-2xl font-bold">Quienes somos</h1>
            <p>
              Somos una tienda especializada en la venta de productos
              electrónicos, con un enfoque particular en componentes para
              computadoras y accesorios externos. Nos esforzamos por ofrecer a
              nuestros clientes productos de alta calidad, desde procesadores y
              tarjetas gráficas hasta periféricos como teclados, ratones,
              monitores y soluciones de almacenamiento. Nuestro compromiso es
              brindar una experiencia de compra satisfactoria, ofreciendo
              asesoría personalizada para ayudar a nuestros clientes a tomar las
              mejores decisiones según sus necesidades, ya sea para armar una
              computadora desde cero o para mejorar su equipo actual. Nos
              aseguramos de contar con las últimas novedades del mercado
              tecnológico y ofrecemos una amplia gama de opciones para
              ajustarnos a diferentes presupuestos, sin comprometer la calidad.
              Además, nos enorgullece ofrecer un servicio posventa destacado,
              brindando soporte técnico y garantías para que nuestros clientes
              puedan disfrutar de sus compras con tranquilidad.
            </p>
          </div>
          <div className="flex basis-1/2">
            <img src={Logo} alt="" />
          </div>
        </div>
        <div className="flex justify-center border-t border-main-black mx-5">
          <h1 className=" text-2xl font-bold mt-3 ">
            Vías de Contacto para atención personalizada:
          </h1>
        </div>
        <div>
          <div className="flex flex-row justify-center mt-14">
            <div className="flex flex-col items-center mx-10">
              <h1 className="text-xl font-bold">Teléfono</h1>
              <p>0986479631</p>
            </div>
            <div className="flex flex-col items-center mx-10">
              <h1 className="text-xl font-bold">Correo Electrónico</h1>
              <p>mbenitez7317@utm.edu.ec</p>
            </div>
            <div className="flex flex-col items-center mx-10">
              <h1 className="text-xl font-bold">Instagram</h1>
              <p>marcos.benitez18</p>
            </div>
            <div className="flex flex-col items-center mx-10">
              <h1 className="text-xl font-bold">Facebook</h1>
              <p>Marcos Benitez</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default About;
