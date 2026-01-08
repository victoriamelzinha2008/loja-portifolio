
import React, { useState } from 'react';
import { useStore } from '../../store/StoreContext';
import { Search, Download, Calendar, User, Package, DollarSign, History } from 'lucide-react';

export const AdminHistory: React.FC = () => {
  const { sales } = useStore();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSales = sales.filter(sale => 
    sale.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (sale.customerName && sale.customerName.toLowerCase().includes(searchTerm.toLowerCase()))
  ).reverse();

  const totalPeriodRevenue = filteredSales.reduce((acc, s) => acc + s.totalPrice, 0);
  const totalItemsSold = filteredSales.reduce((acc, s) => acc + s.quantity, 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-bold text-stone-800 font-title tracking-tight">Relatório de Vendas</h2>
          <p className="text-stone-500">Histórico detalhado de encomendas e entregas.</p>
        </div>
        <button className="bg-emerald-700 text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-800 transition-all shadow-lg shadow-emerald-200">
          <Download size={20} /> Exportar
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm flex items-center gap-4">
          <div className="bg-emerald-100 p-3 rounded-2xl text-emerald-700">
            <DollarSign size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-stone-400 uppercase tracking-widest">Faturamento</p>
            <p className="text-2xl font-bold text-stone-800">R$ {totalPeriodRevenue.toFixed(2)}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm flex items-center gap-4">
          <div className="bg-stone-100 p-3 rounded-2xl text-stone-600">
            <Package size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-stone-400 uppercase tracking-widest">Itens</p>
            <p className="text-2xl font-bold text-stone-800">{totalItemsSold}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm flex items-center gap-4">
          <div className="bg-stone-100 p-3 rounded-2xl text-stone-600">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-stone-400 uppercase tracking-widest">Vendas</p>
            <p className="text-2xl font-bold text-stone-800">{filteredSales.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-stone-100 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
          <input 
            type="text" 
            placeholder="Buscar por produto ou cliente..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-stone-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
          />
        </div>
      </div>

      <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-stone-100">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-stone-50 border-b border-stone-100">
              <tr>
                <th className="px-6 py-5 text-[10px] font-bold text-stone-400 uppercase tracking-widest">Encomenda</th>
                <th className="px-6 py-5 text-[10px] font-bold text-stone-400 uppercase tracking-widest">Produto</th>
                <th className="px-6 py-5 text-[10px] font-bold text-stone-400 uppercase tracking-widest">Cliente</th>
                <th className="px-6 py-5 text-[10px] font-bold text-stone-400 uppercase tracking-widest text-center">Qtd</th>
                <th className="px-6 py-5 text-[10px] font-bold text-stone-400 uppercase tracking-widest">Pagamento</th>
                <th className="px-6 py-5 text-[10px] font-bold text-stone-400 uppercase tracking-widest">Retirada</th>
                <th className="px-6 py-5 text-[10px] font-bold text-stone-400 uppercase tracking-widest text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {filteredSales.map((sale) => (
                <tr key={sale.id} className="hover:bg-emerald-50/10 transition-all">
                  <td className="px-6 py-5 text-stone-500 text-xs font-medium">
                    {sale.orderDate.toLocaleDateString('pt-BR')}
                  </td>
                  <td className="px-6 py-5 font-bold text-stone-800 text-sm">{sale.productName}</td>
                  <td className="px-6 py-5 text-stone-600 italic text-sm">{sale.customerName}</td>
                  <td className="px-6 py-5 text-center font-bold text-stone-500 text-sm">{sale.quantity}</td>
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      sale.paymentMethod === 'Pix' ? 'bg-emerald-100 text-emerald-700' : 'bg-stone-100 text-stone-600'
                    }`}>
                      {sale.paymentMethod === 'Pix' ? 'Via Pix' : sale.paymentMethod}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-emerald-700 text-xs font-bold">
                    {sale.pickupDate.toLocaleDateString('pt-BR')}
                  </td>
                  <td className="px-6 py-5 text-right font-bold text-stone-900 text-sm">R$ {sale.totalPrice.toFixed(2)}</td>
                </tr>
              ))}
              {filteredSales.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-8 py-16 text-center text-stone-300">
                    <History size={48} className="mx-auto mb-4 opacity-20" />
                    Nenhuma venda encontrada.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
