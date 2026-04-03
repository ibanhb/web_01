import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { APP_CONTENT } from "../constants";

export default function HeroSection() {
  return (
    <section id="inicio" className="pt-32 pb-20 bg-[#F9F8F6] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              {APP_CONTENT.hero.title}
            </h1>
            <p className="text-lg text-gray-600 mt-6 max-w-xl">
              {APP_CONTENT.hero.subtitle}
            </p>
            <div className="mt-8 space-y-4 mb-10">
              {APP_CONTENT.hero.bullets.map((bullet, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#F27D26] shrink-0" />
                  <span className="text-gray-700">{bullet}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
               <button className="bg-[#2D3748] text-white px-8 py-4 rounded-full font-bold">Inicia Ahora</button>
            </div>
          </motion.div>
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }} 
             animate={{ opacity: 1, scale: 1 }} 
             transition={{ duration: 0.8 }}
             className="relative"
          >
             <div className="aspect-square bg-gradient-to-br from-[#F27D26]/20 to-transparent rounded-full shadow-2xl overflow-hidden flex items-center justify-center">
                <div className="p-8 text-center">
                   <span className="text-sm font-bold uppercase tracking-widest text-[#F27D26]">Especialista Técnico</span>
                   <h3 className="mt-4 text-2xl font-bold">Soluciones a tu medida</h3>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
