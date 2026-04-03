import { APP_CONTENT } from "../constants";
import { Star } from "lucide-react";

export default function TestimonialsSection() {
  return (
    <section id="testimonios" className="py-20 bg-[#F9F8F6]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 underline decoration-[#F27D26]/30 decoration-4 underline-offset-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{APP_CONTENT.testimonials.title}</h2>
        </div>
        <div className="space-y-8">
          {APP_CONTENT.testimonials.cards.map((card, idx) => (
            <div key={idx} className="p-10 rounded-3xl bg-white shadow-sm border border-gray-50 relative">
              <div className="flex gap-1 mb-6">
                {[...Array(card.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#F27D26] text-[#F27D26]" />
                ))}
              </div>
              <p className="text-xl text-gray-700 italic leading-relaxed mb-8">
                "{card.text}"
              </p>
              <div className="flex items-center gap-4">
                <div>
                  <h4 className="font-bold text-gray-900">{card.name}</h4>
                  <p className="text-sm text-gray-500">{card.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
