
import React, { useState } from 'react';
import { useStore } from '../../store/StoreContext';
import { ShoppingCart, CheckCircle, Search, CreditCard, Banknote, QrCode, Calendar as CalendarIcon } from 'lucide-react';
import { PaymentMethod } from '../../types';

export const AdminSales: React.FC = () => {
  const { products, registerSale } = useStore();
  const [selectedProductId, setSelectedProductId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [method, setMethod] = useState<PaymentMethod>('Pix');
  const [customer, setCustomer] = useState('');
  const [orderDate, setOrderDate] = useState(new Date().toISOString().split('T')[0]);
  const [pickupDate, setPickupDate] = useState(new Date().toISOString().split('T')[0]);
  const [showSuccess, setShowSuccess] = useState(false);

  const product = products.find(p => p.id === selectedProductId);
  const total = product ? product.price * quantity : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProductId) return;
    
    registerSale(
      selectedProductId, 
      quantity, 
      method, 
      customer, 
      new Date(orderDate + 'T12:00:00'), 
      new Date(pickupDate + 'T12:00:00')
    );
    setShowSuccess(true);
    
    // Reset
    setSelectedProductId('');
    setQuantity(1);
    setMethod('Pix');
    setCustomer('');
    setOrderDate(new Date().toISOString().split('T')[0]);
    setPickupDate(new Date().toISOString().split('T')[0]);
    
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-stone-800 font-title">Registrar Venda / Encomenda</h2>
        <p className="text-stone-500">Registre os detalhes da transação e datas de entrega.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-stone-200/50 space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-stone-600">Produto</label>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                <select 
                  required
                  value={selectedProductId}
                  onChange={e => setSelectedProductId(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-stone-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-200 outline-none appearance-none font-medium text-stone-700"
                >
                  <option value="">Selecione um produto...</option>
                  {products.map(p => (
                    <option key={p.id} value={p.id} disabled={p.stock <= 0}>
                      {p.name} (R$ {p.price.toFixed(2)}) - {p.stock} em estoque
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-600">Quantidade</label>
                <input 
                  type="number" 
                  min="1"
                  max={product?.stock || 1}
                  value={quantity}
                  onChange={e => setQuantity(parseInt(e.target.value))}
                  className="w-full px-4 py-4 bg-stone-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-200 outline-none font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-600">Cliente (Opcional)</label>
                <input 
                  type="text" 
                  placeholder="Nome do cliente"
                  value={customer}
                  onChange={e => setCustomer(e.target.value)}
                  className="w-full px-4 py-4 bg-stone-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-200 outline-none font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-600">Data da Encomenda</label>
                <div className="relative">
                  <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                  <input 
                    type="date"
                    value={orderDate}
                    onChange={e => setOrderDate(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-stone-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-200 outline-none font-medium text-stone-700"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-600">Previsão de Entrega</label>
                <div className="relative">
                  <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                  <input 
                    type="date"
                    value={pickupDate}
                    onChange={e => setPickupDate(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-stone-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-200 outline-none font-medium text-stone-700"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-bold text-stone-600 block">Forma de Pagamento</label>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { id: 'Pix', icon: QrCode, label: 'Pix' },
                  { id: 'Cartão', icon: CreditCard, label: 'Cartão' },
                  { id: 'Dinheiro', icon: Banknote, label: 'Dinheiro' }
                ].map(item => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMethod(item.id as PaymentMethod)}
                    className={`flex flex-col items-center justify-center p-4 rounded-2xl transition-all border-2 ${
                      method === item.id 
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800' 
                      : 'border-transparent bg-stone-50 text-stone-500 hover:bg-stone-100'
                    }`}
                  >
                    <item.icon size={24} className="mb-2" />
                    <span className="text-sm font-bold">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <button 
              type="submit"
              disabled={!selectedProductId}
              className="w-full py-5 bg-emerald-700 text-white rounded-3xl font-bold text-lg hover:bg-emerald-800 transition-all flex items-center justify-center gap-3 shadow-lg shadow-emerald-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingCart size={22} /> Confirmar Venda
            </button>
          </form>

          {showSuccess && (
            <div className="bg-emerald-500 text-white p-4 rounded-2xl flex items-center gap-3 animate-in fade-in zoom-in duration-300">
              <CheckCircle size={24} />
              <span className="font-bold">Venda registrada com sucesso!</span>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-emerald-950 text-white p-8 rounded-[2.5rem] shadow-xl">
            <h3 className="text-emerald-400 font-bold uppercase text-[10px] tracking-widest mb-6">Resumo</h3>
            <div className="space-y-5 mb-8">
              <div className="flex justify-between items-start border-b border-white/10 pb-4">
                <span className="text-white/60 text-sm">Produto</span>
                <span className="font-bold text-right max-w-[150px] leading-tight break-words">{product?.name || '--'}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-white/60 text-sm">Quantidade</span>
                <span className="font-bold">x{quantity}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-white/60 text-sm">Entrega</span>
                <span className="font-bold text-sm">{pickupDate.split('-').reverse().join('/')}</span>
              </div>
              <div className="flex justify-between pt-4">
                <span className="text-emerald-400 font-bold text-lg">Total</span>
                <span className="text-white font-bold text-2xl">R$ {total.toFixed(2)}</span>
              </div>
            </div>
            <div className="bg-white/10 p-4 rounded-xl flex items-center gap-3 text-sm">
              <CreditCard size={18} className="text-emerald-400" />
              <span>{method === 'Pix' ? 'Via Pix' : method}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
