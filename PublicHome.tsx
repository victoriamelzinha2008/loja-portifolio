
import React from 'react';
import { useStore } from '../store/StoreContext';
import { ArrowRight, Leaf, Sparkles, Heart } from 'lucide-react';

export const PublicHome: React.FC<{ onNavigate: (page: 'catalog') => void }> = ({ onNavigate }) => {
  const { products } = useStore();
  const featured = products.slice(0, 3);

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=2000" 
            alt="Produtos Naturais" 
            className="w-full h-full object-cover brightness-[0.85]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl text-white">
            <h1 className="text-5xl md:text-7xl font-bold font-title mb-6 leading-tight">
              O bem-estar que vem da <span className="text-emerald-100 italic">natureza</span>.
            </h1>
            <p className="text-xl text-stone-100 mb-10 leading-relaxed">
              Cosméticos artesanais feitos com óleos essenciais puros, extratos botânicos e muito amor.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => onNavigate('catalog')}
                className="bg-emerald-700 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-emerald-800 transition-all flex items-center justify-center group shadow-xl shadow-emerald-900/20"
              >
                Ver Catálogo <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-700 mx-auto mb-6 group-hover:bg-emerald-700 group-hover:text-white transition-all">
                <Leaf size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-stone-800">100% Natural</h3>
              <p className="text-stone-600">Ingredientes puros, livres de sulfatos, parabenos e fragrâncias sintéticas.</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-700 mx-auto mb-6 group-hover:bg-emerald-700 group-hover:text-white transition-all">
                <Sparkles size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-stone-800">Feito à Mão</h3>
              <p className="text-stone-600">Produção artesanal em pequenos lotes para garantir energia e qualidade.</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-700 mx-auto mb-6 group-hover:bg-emerald-700 group-hover:text-white transition-all">
                <Heart size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-stone-800">Cruelty Free</h3>
              <p className="text-stone-600">Nenhum de nossos produtos ou ingredientes é testado em animais.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl font-bold font-title text-stone-800 mb-4">Destaques do Mês</h2>
              <p className="text-stone-500 max-w-lg">Nossas alquimias mais amadas para transformar seu ritual de cuidado.</p>
            </div>
            <button onClick={() => onNavigate('catalog')} className="hidden md:flex items-center text-emerald-700 font-bold hover:underline">
              Ver todos <ArrowRight size={18} className="ml-2" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featured.map(product => (
              <div key={product.id} className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all group">
                <div className="relative h-72 overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full font-bold text-emerald-800 shadow-sm">
                    R$ {product.price.toFixed(2)}
                  </div>
                </div>
                <div className="p-8">
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2 block">{product.category}</span>
                  <h3 className="text-2xl font-bold mb-4 text-stone-800 leading-tight">{product.name}</h3>
                  <p className="text-stone-500 line-clamp-2 mb-6 text-sm">{product.description}</p>
                  <button 
                    onClick={() => onNavigate('catalog')}
                    className="w-full py-3 bg-stone-50 text-stone-800 rounded-xl font-bold hover:bg-emerald-700 hover:text-white transition-all border border-stone-100"
                  >
                    Adicionar ao Pedido
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
