import { motion } from "motion/react";
import { APP_CONTENT } from "../constants";

export default function FinalCTA() {
  return (
    <section className="py-20 bg-[#2D3748]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">{APP_CONTENT.finalCTA.title}</h2>
        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">{APP_CONTENT.finalCTA.subtitle}</p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-[#F27D26] hover:bg-[#D96C1F] text-white px-10 py-5 rounded-full text-lg font-bold shadow-2xl shadow-[#F27D26]/20 transition-all duration-300"
        >
          {APP_CONTENT.finalCTA.button}
        </motion.button>
      </div>
    </section>
  );
}
