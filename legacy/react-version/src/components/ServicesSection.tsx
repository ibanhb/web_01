import { APP_CONTENT } from "../constants";
import { Briefcase, Settings, Globe } from "lucide-react";

export default function ServicesSection() {
  const icons = [Briefcase, Settings, Globe];
  
  return (
    <section id="servicios" className="py-20 bg-[#F9F8F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{APP_CONTENT.services.title}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {APP_CONTENT.services.list.map((service, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div key={idx} className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="w-14 h-14 bg-[#F27D26]/10 rounded-2xl flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-[#F27D26]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
