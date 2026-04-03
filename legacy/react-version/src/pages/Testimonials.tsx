import TestimonialsSection from "../components/TestimonialsSection";
import FinalCTA from "../components/FinalCTA";

export default function Testimonials() {
  return (
    <div className="pt-20">
      <div className="bg-[#2D3748] py-20 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold">Nuestros Testimonios</h1>
        <p className="mt-4 text-gray-300 max-w-2xl mx-auto">Lo que nuestros clientes opinan sobre nuestro servicio y su impacto en sus proyectos.</p>
      </div>
      <TestimonialsSection />
      <FinalCTA />
    </div>
  );
}
