import HowItWorksSection from "../components/HowItWorks";
import FinalCTA from "../components/FinalCTA";

export default function HowItWorks() {
  return (
    <div className="pt-20">
      <div className="bg-[#2D3748] py-20 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold">Cómo trabajo</h1>
        <p className="mt-4 text-gray-300 max-w-2xl mx-auto">Nuestro proceso de tres pasos está diseñado para ser ágil, efectivo y adaptado a tus necesidades.</p>
      </div>
      <HowItWorksSection />
      <FinalCTA />
    </div>
  );
}
