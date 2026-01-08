
import React from 'react';
import { useStore } from '../../store/StoreContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { DollarSign, TrendingUp, Package, Users } from 'lucide-react';

export const AdminReports: React.FC = () => {
  const { sales, products } = useStore();

  const totalRevenue = sales.reduce((acc, sale) => acc + sale.totalPrice, 0);
  const totalSalesCount = sales.length;
  const averageTicket = totalSalesCount > 0 ? totalRevenue / totalSalesCount : 0;
  
  // Daily data (last 7 days simplified for mock)
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dayLabel = d.toLocaleDateString('pt-BR', { weekday: 'short' });
    const daySales = sales.filter(s => s.date.toDateString() === d.toDateString());
    return {
      name: dayLabel,
      value: daySales.reduce((acc, s) => acc + s.totalPrice, 0)
    };
  }).reverse();

  // Category data
  const categoryDataMap: Record<string, number> = {};
  sales.forEach(sale => {
    const prod = products.find(p => p.id === sale.productId);
    const cat = prod?.category || 'Outros';
    categoryDataMap[cat] = (categoryDataMap[cat] || 0) + sale.totalPrice;
  });

  const categoryData = Object.entries(categoryDataMap).map(([name, value]) => ({ name, value }));
  const COLORS = ['#065f46', '#059669', '#34d399', '#a7f3d0', '#ecfdf5'];

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div>
        <h2 className="text-3xl font-bold text-stone-800">Relatórios Financeiros</h2>
        <p className="text-stone-500">Visualize o desempenho da sua loja em tempo real.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-100 flex items-center gap-5">
          <div className="bg-emerald-100 p-4 rounded-2xl text-emerald-700"><DollarSign size={24} /></div>
          <div>
            <div className="text-sm font-bold text-stone-400">Receita Total</div>
            <div className="text-2xl font-bold text-stone-800">R$ {totalRevenue.toFixed(2)}</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-100 flex items-center gap-5">
          <div className="bg-blue-100 p-4 rounded-2xl text-blue-700"><TrendingUp size={24} /></div>
          <div>
            <div className="text-sm font-bold text-stone-400">Total Vendas</div>
            <div className="text-2xl font-bold text-stone-800">{totalSalesCount}</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-100 flex items-center gap-5">
          <div className="bg-purple-100 p-4 rounded-2xl text-purple-700"><Users size={24} /></div>
          <div>
            <div className="text-sm font-bold text-stone-400">Ticket Médio</div>
            <div className="text-2xl font-bold text-stone-800">R$ {averageTicket.toFixed(2)}</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-100 flex items-center gap-5">
          <div className="bg-orange-100 p-4 rounded-2xl text-orange-700"><Package size={24} /></div>
          <div>
            <div className="text-sm font-bold text-stone-400">Itens em Falta</div>
            <div className="text-2xl font-bold text-stone-800">{products.filter(p => p.stock <= 5).length}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-sm border border-stone-100">
          <h3 className="text-xl font-bold text-stone-800 mb-8">Vendas (Últimos 7 dias)</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={last7Days}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}} 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="value" fill="#059669" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Categories Pie */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-stone-100">
          <h3 className="text-xl font-bold text-stone-800 mb-8">Vendas por Categoria</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-6">
            {categoryData.map((item, i) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[i % COLORS.length]}}></div>
                  <span className="text-stone-500">{item.name}</span>
                </div>
                <span className="font-bold text-stone-700">R$ {item.value.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Sales Table */}
      <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-stone-100">
        <div className="p-8 border-b border-stone-50">
          <h3 className="text-xl font-bold text-stone-800">Últimas Transações</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-stone-50 text-stone-400 text-xs font-bold uppercase tracking-wider">
              <tr>
                <th className="px-8 py-4">Data</th>
                <th className="px-8 py-4">Produto</th>
                <th className="px-8 py-4">Cliente</th>
                <th className="px-8 py-4">Pagamento</th>
                <th className="px-8 py-4 text-right">Valor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {sales.slice().reverse().slice(0, 10).map(sale => (
                <tr key={sale.id} className="hover:bg-stone-50/50 transition-colors">
                  <td className="px-8 py-4 text-sm text-stone-500">
                    {sale.date.toLocaleDateString('pt-BR')} {sale.date.toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit'})}
                  </td>
                  <td className="px-8 py-4 font-bold text-stone-800">{sale.productName} <span className="text-xs text-stone-400 font-normal">x{sale.quantity}</span></td>
                  <td className="px-8 py-4 text-sm text-stone-600">{sale.customerName || 'Consumidor'}</td>
                  <td className="px-8 py-4">
                    <span className="px-3 py-1 bg-stone-100 text-stone-600 rounded-full text-xs font-bold">{sale.paymentMethod}</span>
                  </td>
                  <td className="px-8 py-4 text-right font-bold text-emerald-700">R$ {sale.totalPrice.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
