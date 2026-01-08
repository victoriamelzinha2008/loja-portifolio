
import React from 'react';
import { Leaf, Menu, X, Instagram, Phone, MapPin, Mail } from 'lucide-react';

export const Navbar: React.FC<{ onNavigate: (page: 'home' | 'catalog' | 'about' | 'admin') => void }> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="bg-emerald-100 p-2 rounded-xl mr-3">
              <Leaf className="text-emerald-700 w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-emerald-900 font-title">Essência Nativa</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => onNavigate('home')} className="text-stone-600 hover:text-emerald-700 font-medium transition-colors">Início</button>
            <button onClick={() => onNavigate('catalog')} className="text-stone-600 hover:text-emerald-700 font-medium transition-colors">Produtos</button>
            <button onClick={() => onNavigate('about')} className="text-stone-600 hover:text-emerald-700 font-medium transition-colors">Sobre</button>
            <button 
              onClick={() => onNavigate('admin')}
              className="bg-emerald-700 text-white px-6 py-2 rounded-full font-medium hover:bg-emerald-800 transition-all transform hover:scale-105 shadow-lg shadow-emerald-200"
            >
              Painel Admin
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-stone-600 p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-stone-100 py-6 px-4 space-y-4 shadow-xl">
          <button onClick={() => { onNavigate('home'); setIsOpen(false); }} className="block w-full text-left text-stone-600 font-medium">Início</button>
          <button onClick={() => { onNavigate('catalog'); setIsOpen(false); }} className="block w-full text-left text-stone-600 font-medium">Produtos</button>
          <button onClick={() => { onNavigate('about'); setIsOpen(false); }} className="block w-full text-left text-stone-600 font-medium">Sobre</button>
          <button onClick={() => { onNavigate('admin'); setIsOpen(false); }} className="block w-full text-center bg-emerald-700 text-white py-4 rounded-xl font-bold">Acesso Admin</button>
        </div>
      )}
    </nav>
  );
};

export const Footer = () => (
  <footer className="bg-stone-50 border-t border-stone-200 pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center mb-8">
            <Leaf className="text-emerald-700 w-8 h-8 mr-3" />
            <span className="text-3xl font-bold text-emerald-900 font-title">Essência Nativa</span>
          </div>
          <p className="text-stone-500 leading-relaxed mb-8 max-w-sm text-lg">
            Cuidando de você e do planeta com o que a natureza tem de melhor. Cosméticos artesanais e terapêuticos.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-emerald-700 shadow-sm hover:shadow-md transition-all"><Instagram size={24} /></a>
            <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-emerald-700 shadow-sm hover:shadow-md transition-all"><Mail size={24} /></a>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold text-stone-800 mb-8 uppercase tracking-widest text-sm">Navegação</h4>
          <ul className="space-y-4 text-stone-600">
            <li><a href="#" className="hover:text-emerald-700 transition-colors">Saboaria Artesanal</a></li>
            <li><a href="#" className="hover:text-emerald-700 transition-colors">Óleos Essenciais</a></li>
            <li><a href="#" className="hover:text-emerald-700 transition-colors">Cuidados Corporais</a></li>
            <li><a href="#" className="hover:text-emerald-700 transition-colors">Política de Envio</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-stone-800 mb-8 uppercase tracking-widest text-sm">Contato</h4>
          <ul className="space-y-4 text-stone-600">
            <li className="flex items-start">
              <MapPin size={20} className="mr-3 mt-1 text-emerald-700 shrink-0" />
              <span>Rua das Acácias, 123 - Centro<br/>São Paulo - SP</span>
            </li>
            <li className="flex items-center">
              <Phone size={20} className="mr-3 text-emerald-700 shrink-0" />
              <span>(11) 98765-4321</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-stone-200 pt-10 text-center text-stone-400 text-sm">
        <p>&copy; 2024 Essência Nativa. Beleza Natural e Consciente.</p>
      </div>
    </div>
  </footer>
);
