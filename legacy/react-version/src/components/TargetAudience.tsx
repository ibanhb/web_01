import { motion } from "motion/react";
import { APP_CONTENT } from "../constants";

export default function TargetAudience() {
  return (
    <section id="audiencia" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{APP_CONTENT.targetAudience.title}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {APP_CONTENT.targetAudience.cards.map((card, idx) => (
            <motion.div 
               key={idx} 
               whileHover={{ y: -10 }}
               className="p-8 rounded-2xl bg-[#F9F8F6] border border-gray-100 shadow-sm"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">{card.title}</h3>
              <p className="text-gray-600 leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
