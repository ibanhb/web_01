import { APP_CONTENT } from "../constants";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-white py-16 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="col-span-1 lg:col-span-2">
            <Link to="/" className="inline-block">
              <h3 className="text-2xl font-bold mb-6 italic"><span className="text-[#F27D26]">IHB</span> Virtual Assistant</h3>
            </Link>
            <p className="text-gray-500 max-w-sm mb-8">{APP_CONTENT.footer.description}</p>
          </div>
          <div>
             <h4 className="font-bold text-gray-900 mb-6">Redes</h4>
             <ul className="space-y-4">
                {APP_CONTENT.footer.social.map(s => <li key={s}><a href="#" className="text-gray-500 hover:text-[#F27D26]">{s}</a></li>)}
             </ul>
          </div>
          <div>
             <h4 className="font-bold text-gray-900 mb-6">Legal</h4>
             <ul className="space-y-4">
                {APP_CONTENT.footer.links.map(l => <li key={l}><a href="#" className="text-gray-500 hover:text-[#F27D26]">{l}</a></li>)}
             </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-gray-100 text-center text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} {APP_CONTENT.footer.brand}. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
