import React from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface CategoriesPageProps {
  setActivePage: (page: string, meta?: any) => void;
}

export const CategoriesPage: React.FC<CategoriesPageProps> = ({ setActivePage }) => {
  const { categories, products } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="border-b border-slate-800 pb-4">
        <span className="text-xs font-bold text-red-500 uppercase tracking-widest font-mono block mb-1">
          Catalog Architecture
        </span>
        <h1 className="text-3xl font-black text-white tracking-tight">
          Lubricant Categories
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Explore specialized motorcycle formulations, high-shear gear lubricants, and synthetic base oils.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map((cat) => {
          const catProducts = products.filter((p) => p.category === cat.name);
          return (
            <div
              key={cat.id}
              onClick={() => setActivePage('shop', { category: cat.name })}
              className="group bg-slate-900 border border-slate-800 hover:border-red-500/50 rounded-3xl p-6 cursor-pointer transition-all duration-300 hover:shadow-2xl hover:shadow-red-950/40 flex flex-col justify-between overflow-hidden"
            >
              <div className="space-y-4">
                <div className="aspect-video w-full rounded-2xl bg-slate-950 overflow-hidden border border-slate-800 relative">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="text-xs font-black text-white bg-red-600 px-3 py-1 rounded-full shadow">
                      {cat.productCount} Available Models
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-red-400 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1">
                    {cat.description}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-800/80 mt-4 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {catProducts.slice(0, 2).map((p) => (
                    <span
                      key={p.id}
                      className="text-[10px] bg-slate-950 border border-slate-800 text-slate-300 px-2 py-0.5 rounded"
                    >
                      {p.viscosity}
                    </span>
                  ))}
                </div>

                <span className="text-xs font-bold text-red-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Browse Products</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
