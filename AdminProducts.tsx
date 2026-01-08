
import React, { useState, useRef } from 'react';
import { useStore } from '../../store/StoreContext';
// Added 'Save' to the imports from lucide-react
import { Plus, Trash2, Edit3, X, Image as ImageIcon, Upload, CheckCircle2, Save } from 'lucide-react';
import { Category, Product } from '../../types';

export const AdminProducts: React.FC = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useStore();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    description: '',
    price: 0,
    category: 'Sabonetes',
    stock: 0,
    image: ''
  });

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: 0,
      category: 'Sabonetes',
      stock: 0,
      image: ''
    });
    setIsAdding(false);
    setEditingId(null);
  };

  const handleSave = () => {
    if (!formData.image) {
      alert("Por favor, selecione uma foto para o produto.");
      return;
    }
    if (editingId) {
      updateProduct({ ...formData, id: editingId } as Product);
    } else {
      addProduct(formData as Omit<Product, 'id'>);
    }
    resetForm();
  };

  const handleEdit = (p: Product) => {
    setFormData(p);
    setEditingId(p.id);
    setIsAdding(true);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const categories: Category[] = ['Sabonetes', 'Cremes', 'Óleos Essenciais', 'Acessórios', 'Outros'];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-stone-800 tracking-tight font-title">Estoque & Catálogo</h2>
          <p className="text-stone-500">Gerencie seus produtos naturais e níveis de estoque.</p>
        </div>
        {!isAdding && (
          <button 
            onClick={() => setIsAdding(true)}
            className="bg-emerald-700 text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-emerald-800 transition-all shadow-xl shadow-emerald-100"
          >
            <Plus size={20} /> Novo Produto
          </button>
        )}
      </div>

      {isAdding && (
        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-emerald-50 animate-in slide-in-from-top-4">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-bold text-stone-900">{editingId ? 'Editar Produto' : 'Cadastrar Produto'}</h3>
            <button onClick={resetForm} className="text-stone-400 hover:text-stone-600 transition-colors"><X size={28} /></button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">Nome do Produto</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-6 py-4 bg-stone-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-emerald-200 transition-all font-medium"
                  placeholder="Ex: Sabonete de Lavanda"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">Descrição</label>
                <textarea 
                  rows={3}
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full px-6 py-4 bg-stone-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-emerald-200 transition-all resize-none font-medium"
                  placeholder="Descreva as propriedades do produto..."
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Preço (R$)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    value={formData.price}
                    onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})}
                    className="w-full px-6 py-4 bg-stone-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-emerald-200 transition-all font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Quantidade</label>
                  <input 
                    type="number" 
                    value={formData.stock}
                    onChange={e => setFormData({...formData, stock: parseInt(e.target.value)})}
                    className="w-full px-6 py-4 bg-stone-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-200 transition-all font-medium"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">Categoria</label>
                <select 
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value as Category})}
                  className="w-full px-6 py-4 bg-stone-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-200 font-medium"
                >
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="space-y-6">
              <label className="block text-sm font-bold text-stone-700 mb-2">Foto do Produto</label>
              <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                ref={fileInputRef} 
                onChange={handleFileUpload}
              />
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`h-72 rounded-[2.5rem] border-4 border-dashed cursor-pointer flex flex-col items-center justify-center transition-all overflow-hidden group relative ${
                  formData.image ? 'border-emerald-500 bg-white' : 'border-stone-200 bg-emerald-50/30 hover:bg-emerald-50 hover:border-emerald-300'
                }`}
              >
                {formData.image ? (
                  <>
                    <img src={formData.image} className="w-full h-full object-cover transition-transform group-hover:scale-105" alt="Preview" />
                    <div className="absolute inset-0 bg-emerald-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="bg-white text-emerald-700 px-4 py-2 rounded-full font-bold flex items-center gap-2">
                        <Upload size={18} /> Alterar Foto
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 bg-white text-emerald-600 p-2 rounded-full shadow-lg">
                      <CheckCircle2 size={24} />
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-4 p-8 text-center">
                    <div className="bg-white p-6 rounded-full shadow-sm text-emerald-600 group-hover:scale-110 transition-transform">
                      <Upload size={40} />
                    </div>
                    <div>
                      <p className="text-emerald-900 font-bold text-lg">Clique para enviar foto</p>
                      <p className="text-emerald-600/60 text-sm mt-1 uppercase tracking-widest font-bold">JPEG ou PNG</p>
                    </div>
                  </div>
                )}
              </div>
              <p className="text-stone-400 text-xs text-center">Tamanho recomendado: 600x600px</p>
            </div>
          </div>

          <div className="mt-12 flex justify-end gap-6">
            <button onClick={resetForm} className="px-8 py-3 text-stone-500 font-bold hover:text-stone-700 transition-colors">Cancelar</button>
            <button 
              onClick={handleSave} 
              className="bg-emerald-700 text-white px-12 py-4 rounded-2xl font-bold hover:bg-emerald-800 shadow-xl shadow-emerald-100 transition-all flex items-center gap-2 active:scale-95"
            >
              <Save size={20} /> Salvar Alterações
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-stone-100">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-stone-50 border-b border-stone-100">
              <tr>
                <th className="px-10 py-6 font-bold text-stone-400 text-xs uppercase tracking-widest">Foto</th>
                <th className="px-10 py-6 font-bold text-stone-400 text-xs uppercase tracking-widest">Produto</th>
                <th className="px-10 py-6 font-bold text-stone-400 text-xs uppercase tracking-widest">Categoria</th>
                <th className="px-10 py-6 font-bold text-stone-400 text-xs uppercase tracking-widest">Preço</th>
                <th className="px-10 py-6 font-bold text-stone-400 text-xs uppercase tracking-widest text-center">Estoque</th>
                <th className="px-10 py-6 font-bold text-stone-400 text-xs uppercase tracking-widest text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {products.map(product => (
                <tr key={product.id} className="hover:bg-emerald-50/10 transition-all group">
                  <td className="px-10 py-4">
                    <div className="w-14 h-14 rounded-xl overflow-hidden border border-stone-100 shadow-sm">
                      <img src={product.image} className="w-full h-full object-cover" alt={product.name} />
                    </div>
                  </td>
                  <td className="px-10 py-4 font-bold text-stone-900">{product.name}</td>
                  <td className="px-10 py-4">
                    <span className="px-4 py-1 bg-stone-100 rounded-full text-[10px] font-bold text-stone-500 uppercase tracking-widest">{product.category}</span>
                  </td>
                  <td className="px-10 py-4 font-bold text-emerald-700">R$ {product.price.toFixed(2)}</td>
                  <td className="px-10 py-4 text-center">
                    <span className={`font-bold px-3 py-1 rounded-lg text-sm ${product.stock <= 5 ? 'bg-orange-100 text-orange-700' : 'text-stone-600'}`}>
                      {product.stock} un.
                    </span>
                  </td>
                  <td className="px-10 py-4 text-right space-x-2">
                    <button onClick={() => handleEdit(product)} className="text-stone-400 hover:text-emerald-700 hover:bg-emerald-50 p-3 rounded-xl transition-all"><Edit3 size={20} /></button>
                    <button onClick={() => deleteProduct(product.id)} className="text-stone-400 hover:text-red-600 hover:bg-red-50 p-3 rounded-xl transition-all"><Trash2 size={20} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
