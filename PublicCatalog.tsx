
import React, { useState } from 'react';
import { useStore } from '../store/StoreContext';
import { Search, MessageCircle, Leaf } from 'lucide-react';
import { Category } from '../types';

export const PublicCatalog: React.FC = () => {
  const { products } = useStore();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'Todos'>('Todos');

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories: (Category | 'Todos')[] = ['Todos', 'Sabonetes', 'Cremes', 'Óleos Essenciais', 'Acessórios', 'Outros'];

  const handleWhatsAppOrder = (productName: string) => {
    const message = `Olá! Tenho interesse no produto *${productName}*. Gostaria de saber mais sobre como adquirir.`;
    window.open(`https://wa.me/5511987654321?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-stone-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold font-title text-stone-800 mb-4">Catálogo Natural</h1>
          <p className="text-stone-500">Explore nossas alquimias botânicas e rituais de cuidado.</p>
        </div>

        <div className="bg-white p-4 rounded-[2rem] shadow-sm mb-12 flex flex-col md:flex-row gap-4 items-center border border-stone-100">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
            <input 
              type="text" 
              placeholder="Buscar produto..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-stone-50 border-none rounded-xl focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-3 rounded-xl whitespace-nowrap font-medium transition-all text-sm ${
                  selectedCategory === cat 
                  ? 'bg-emerald-700 text-white shadow-lg shadow-emerald-200' 
                  : 'bg-stone-50 text-stone-500 hover:bg-stone-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => (
              <div key={product.id} className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col h-full">
                <div className="relative h-64 overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full font-bold text-emerald-800 shadow-sm">
                    R$ {product.price.toFixed(2)}
                  </div>
                  {product.stock <= 0 && (
                    <div className="absolute inset-0 bg-stone-100/60 backdrop-blur-[2px] flex items-center justify-center">
                      <span className="bg-white text-stone-400 px-6 py-2 rounded-full font-bold uppercase tracking-wider text-xs">Indisponível</span>
                    </div>
                  )}
                </div>
                
                <div className="p-8 flex flex-col flex-1">
                  <div className="mb-4">
                    <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest px-2 py-1 bg-emerald-50 rounded-lg">{product.category}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-stone-800 leading-snug">{product.name}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed mb-6 flex-1">{product.description}</p>
                  
                  <button 
                    disabled={product.stock <= 0}
                    onClick={() => handleWhatsAppOrder(product.name)}
                    className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all ${
                      product.stock > 0 
                      ? 'bg-emerald-700 text-white hover:bg-emerald-800 shadow-lg shadow-emerald-100' 
                      : 'bg-stone-100 text-stone-400 cursor-not-allowed'
                    }`}
                  >
                    <MessageCircle size={20} /> Pedir pelo WhatsApp
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-[3rem] border-2 border-dashed border-stone-200">
            <Leaf className="mx-auto text-stone-200 w-16 h-16 mb-4" />
            <h3 className="text-2xl font-bold text-stone-400">Nenhum produto encontrado</h3>
            <p className="text-stone-400 mt-2">Tente ajustar seus filtros ou busca.</p>
          </div>
        )}
      </div>
    </div>
  );
};
