
import React, { useState } from 'react';
import { StoreProvider } from './store/StoreContext';
import { Navbar, Footer } from './components/Layout';
import { PublicHome } from './views/PublicHome';
import { PublicCatalog } from './views/PublicCatalog';
import { PublicAbout } from './views/PublicAbout';
import { AdminDashboard } from './views/AdminDashboard';
import { Leaf, Lock } from 'lucide-react';

type Page = 'home' | 'catalog' | 'about' | 'admin';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === 'loja123') {
      setIsAdminAuthenticated(true);
      setAdminPassword('');
    } else {
      alert('Senha incorreta! Use: loja123');
    }
  };

  if (currentPage === 'admin') {
    if (!isAdminAuthenticated) {
      return (
        <div className="min-h-screen bg-stone-100 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white p-12 rounded-[3.5rem] shadow-2xl shadow-emerald-100/50 border border-emerald-50">
            <div className="flex flex-col items-center mb-10">
              <div className="bg-emerald-100 p-6 rounded-3xl mb-6 shadow-lg shadow-emerald-50">
                <Lock className="text-emerald-600 w-10 h-10" />
              </div>
              <h1 className="text-3xl font-bold text-emerald-900 tracking-tight font-title">Painel de Gestão</h1>
              <p className="text-stone-500 font-bold mt-2 uppercase tracking-widest text-xs">Acesso Restrito - Essência Nativa</p>
            </div>
            
            <form onSubmit={handleAdminLogin} className="space-y-8">
              <div>
                <label className="block text-sm font-bold text-stone-700 uppercase tracking-widest mb-3">Senha</label>
                <input 
                  type="password" 
                  autoFocus
                  value={adminPassword}
                  onChange={e => setAdminPassword(e.target.value)}
                  className="w-full px-6 py-4 bg-stone-50 rounded-2xl border-4 border-transparent focus:border-emerald-100 outline-none transition-all text-center text-2xl tracking-[0.3em] font-bold"
                  placeholder="••••"
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-emerald-700 text-white py-5 rounded-2xl font-bold text-xl hover:bg-emerald-800 transition-all shadow-xl shadow-emerald-200 active:scale-[0.98]"
              >
                Entrar
              </button>
              <button 
                type="button"
                onClick={() => setCurrentPage('home')}
                className="w-full text-stone-400 font-bold text-sm uppercase tracking-widest hover:text-emerald-700 transition-colors"
              >
                Voltar para o site
              </button>
            </form>
          </div>
        </div>
      );
    }
    
    return (
      <StoreProvider>
        <AdminDashboard onLogout={() => setIsAdminAuthenticated(false)} />
      </StoreProvider>
    );
  }

  return (
    <StoreProvider>
      <div className="flex flex-col min-h-screen">
        <Navbar onNavigate={setCurrentPage} />
        <main className="flex-grow">
          {currentPage === 'home' && <PublicHome onNavigate={setCurrentPage} />}
          {currentPage === 'catalog' && <PublicCatalog />}
          {currentPage === 'about' && <PublicAbout />}
        </main>
        <Footer />
      </div>
    </StoreProvider>
  );
};

export default App;
