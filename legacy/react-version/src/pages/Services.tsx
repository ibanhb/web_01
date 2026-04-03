import ServicesSection from "../components/ServicesSection";
import FinalCTA from "../components/FinalCTA";

export default function Services() {
  return (
    <div className="pt-20">
      <div className="bg-[#2D3748] py-20 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold">Nuestros Servicios</h1>
        <p className="mt-4 text-gray-300 max-w-2xl mx-auto">Explora cómo podemos ayudarte a escalar tu negocio a través de soporte técnico y administrativo especializado.</p>
      </div>
      <ServicesSection />
      <FinalCTA />
    </div>
  );
}
