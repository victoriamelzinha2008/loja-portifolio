
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  BarChart3, 
  LogOut, 
  ChevronLeft,
  ChevronRight,
  PlusCircle,
  AlertTriangle,
  History,
  DollarSign,
  TrendingUp,
  Box,
  ArrowUpRight,
  Clock
} from 'lucide-react';
import { useStore } from '../store/StoreContext';
import { AdminProducts } from './admin/AdminProducts';
import { AdminSales } from './admin/AdminSales';
import { AdminReports } from './admin/AdminReports';
import { AdminHistory } from './admin/AdminHistory';

type AdminView = 'stats' | 'products' | 'sales' | 'reports' | 'history';

export const AdminDashboard: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const [activeView, setActiveView] = useState<AdminView>('stats');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { getLowStockProducts, sales, products } = useStore();
  
  const lowStockCount = getLowStockProducts().length;
  const totalRevenue = sales.reduce((acc, s) => acc + s.totalPrice, 0);
  const totalSales = sales.length;
  const totalProducts = products.length;

  const menuItems = [
    { id: 'stats', label: 'Painel Geral', icon: LayoutDashboard },
    { id: 'products', label: 'Estoque / Produtos', icon: Package },
    { id: 'sales', label: 'Registrar Venda', icon: ShoppingCart },
    { id: 'history', label: 'Relatório de Vendas', icon: History },
    { id: 'reports', label: 'Desempenho Financeiro', icon: BarChart3 },
  ];

  const currentDate = new Date().toLocaleDateString('pt-BR', { 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  });

  return (
    <div className="flex h-screen bg-stone-50 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className={`bg-emerald-950 text-white transition-all duration-300 flex flex-col shadow-2xl z-20 ${isSidebarOpen ? 'w-72' : 'w-24'}`}>
        <div className="p-8 flex items-center justify-between border-b border-white/5">
          {isSidebarOpen && (
            <div className="flex items-center gap-2">
              <div className="bg-emerald-600 p-1.5 rounded-lg">
                <LayoutDashboard className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg font-title tracking-tight">Gestão Nativa</span>
            </div>
          )}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-emerald-800 rounded-xl transition-colors mx-auto">
            {isSidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-4 mt-8 space-y-2">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as AdminView)}
              className={`w-full flex items-center p-4 rounded-2xl transition-all duration-200 group ${
                activeView === item.id 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50' 
                : 'text-emerald-100/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon className={`shrink-0 ${activeView === item.id ? 'scale-110' : 'group-hover:scale-110'} transition-transform`} size={22} />
              {isSidebarOpen && <span className="ml-4 font-semibold tracking-wide">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-white/5">
          <button 
            onClick={onLogout}
            className="w-full flex items-center p-4 text-rose-200/60 hover:text-rose-400 hover:bg-rose-500/10 rounded-2xl transition-all"
          >
            <LogOut size={22} />
            {isSidebarOpen && <span className="ml-4 font-bold uppercase tracking-widest text-xs">Desconectar</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-[#F9F8F4] relative">
        <div className="max-w-7xl mx-auto p-10">
          {activeView === 'stats' && (
            <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
              {/* Top Header */}
              <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <h1 className="text-4xl font-bold text-stone-900 font-title tracking-tight">Painel de Gestão</h1>
                  <p className="text-stone-500 font-medium mt-2 flex items-center gap-2">
                    <Clock size={16} /> {currentDate}
                  </p>
                </div>
                <div className="flex gap-4">
                  <button 
                    onClick={() => setActiveView('sales')}
                    className="bg-stone-900 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-stone-800 transition-all shadow-xl shadow-stone-200"
                  >
                    <PlusCircle size={20} /> Nova Venda
                  </button>
                </div>
              </header>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-stone-100 group hover:shadow-md transition-all">
                  <div className="bg-emerald-50 w-14 h-14 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 transition-transform">
                    <DollarSign size={28} />
                  </div>
                  <p className="text-stone-400 font-bold uppercase tracking-widest text-[10px] mb-1">Receita Total</p>
                  <h3 className="text-3xl font-bold text-stone-900 leading-none">R$ {totalRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h3>
                </div>

                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-stone-100 group hover:shadow-md transition-all">
                  <div className="bg-blue-50 w-14 h-14 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                    <TrendingUp size={28} />
                  </div>
                  <p className="text-stone-400 font-bold uppercase tracking-widest text-[10px] mb-1">Total de Vendas</p>
                  <h3 className="text-3xl font-bold text-stone-900 leading-none">{totalSales} <span className="text-sm font-medium text-stone-400">pedidos</span></h3>
                </div>

                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-stone-100 group hover:shadow-md transition-all">
                  <div className="bg-stone-50 w-14 h-14 rounded-2xl flex items-center justify-center text-stone-600 mb-6 group-hover:scale-110 transition-transform">
                    <Box size={28} />
                  </div>
                  <p className="text-stone-400 font-bold uppercase tracking-widest text-[10px] mb-1">Itens no Catálogo</p>
                  <h3 className="text-3xl font-bold text-stone-900 leading-none">{totalProducts} <span className="text-sm font-medium text-stone-400">sku</span></h3>
                </div>

                <div className={`bg-white p-8 rounded-[2.5rem] shadow-sm border transition-all group hover:shadow-md ${lowStockCount > 0 ? 'border-orange-100' : 'border-stone-100'}`}>
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${lowStockCount > 0 ? 'bg-orange-50 text-orange-600' : 'bg-emerald-50 text-emerald-600'}`}>
                    <AlertTriangle size={28} />
                  </div>
                  <p className="text-stone-400 font-bold uppercase tracking-widest text-[10px] mb-1">Estoque Baixo</p>
                  <h3 className={`text-3xl font-bold leading-none ${lowStockCount > 0 ? 'text-orange-600' : 'text-emerald-700'}`}>{lowStockCount} <span className="text-sm font-medium opacity-50">itens</span></h3>
                </div>
              </div>

              {/* Main Dashboard Sections */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Recent Activity */}
                <div className="lg:col-span-2 bg-white rounded-[3rem] p-10 shadow-sm border border-stone-100">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-2xl font-bold text-stone-900 font-title tracking-tight">Vendas Recentes</h3>
                    <button onClick={() => setActiveView('history')} className="text-emerald-700 font-bold flex items-center gap-2 hover:underline text-sm">
                      Ver Histórico Completo <ArrowUpRight size={16} />
                    </button>
                  </div>
                  <div className="space-y-6">
                    {sales.length > 0 ? (
                      sales.slice().reverse().slice(0, 5).map((sale) => (
                        <div key={sale.id} className="flex items-center justify-between p-5 hover:bg-stone-50 rounded-[2rem] transition-colors border border-transparent hover:border-stone-100">
                          <div className="flex items-center gap-4">
                            <div className="bg-emerald-50 p-3 rounded-2xl text-emerald-600">
                              <ShoppingCart size={20} />
                            </div>
                            <div>
                              <p className="font-bold text-stone-900">{sale.productName}</p>
                              <p className="text-xs text-stone-400 font-medium">Cliente: {sale.customerName}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-emerald-800 text-lg">R$ {sale.totalPrice.toFixed(2)}</p>
                            <p className="text-[10px] font-bold text-stone-300 uppercase tracking-widest">{sale.paymentMethod}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="py-20 text-center flex flex-col items-center gap-4 text-stone-300">
                        <History size={48} className="opacity-20" />
                        <p className="font-medium">Nenhuma venda registrada ainda.</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick Shortcuts */}
                <div className="space-y-6">
                  <div className="bg-emerald-900 text-white p-10 rounded-[3rem] shadow-xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:scale-110 transition-transform">
                      <PlusCircle size={150} />
                    </div>
                    <h3 className="text-2xl font-bold font-title mb-4 relative z-10">Novo Item?</h3>
                    <p className="text-emerald-200/60 mb-8 relative z-10 leading-relaxed">Adicione um novo produto ao seu catálogo de cosméticos artesanais.</p>
                    <button 
                      onClick={() => setActiveView('products')}
                      className="bg-white text-emerald-900 px-6 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-50 transition-all relative z-10 w-full"
                    >
                      Gerenciar Produtos <ChevronRight size={18} />
                    </button>
                  </div>

                  <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-stone-100">
                    <h3 className="text-xl font-bold text-stone-900 mb-6">Metas Rápidas</h3>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm font-bold">
                          <span className="text-stone-400 uppercase tracking-widest text-[10px]">Meta Mensal</span>
                          <span className="text-emerald-700">65%</span>
                        </div>
                        <div className="w-full h-3 bg-stone-100 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full w-[65%] shadow-sm"></div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm font-bold">
                          <span className="text-stone-400 uppercase tracking-widest text-[10px]">Estoque Ideal</span>
                          <span className="text-orange-500">42%</span>
                        </div>
                        <div className="w-full h-3 bg-stone-100 rounded-full overflow-hidden">
                          <div className="h-full bg-orange-400 rounded-full w-[42%] shadow-sm"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeView === 'products' && <AdminProducts />}
          {activeView === 'sales' && <AdminSales />}
          {activeView === 'reports' && <AdminReports />}
          {activeView === 'history' && <AdminHistory />}
        </div>
      </main>
    </div>
  );
};
