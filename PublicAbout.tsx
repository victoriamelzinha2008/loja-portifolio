
import React from 'react';
import { Leaf, Heart, Users, Sparkles, Droplets, Sun } from 'lucide-react';

export const PublicAbout: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative py-32 bg-emerald-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=2000" 
            alt="Natureza" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold font-title text-white mb-6">Nossa Essência</h1>
          <p className="text-xl text-emerald-100/80 max-w-3xl mx-auto leading-relaxed">
            Acreditamos que a beleza e o bem-estar caminham juntos com o respeito à natureza e a valorização do artesanal.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-emerald-50 rounded-full blur-3xl opacity-50"></div>
              <img 
                src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800" 
                className="rounded-[3rem] shadow-2xl relative z-10"
                alt="Processo artesanal"
              />
              <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-[2rem] shadow-xl z-20 border border-emerald-50 max-w-[250px] hidden md:block">
                <span className="text-emerald-700 font-bold text-4xl block mb-2">10+</span>
                <p className="text-stone-600 text-sm font-medium">Anos de dedicação à saboaria natural.</p>
              </div>
            </div>
            
            <div className="space-y-8">
              <span className="text-emerald-600 font-bold uppercase tracking-widest text-sm">Nossa História</span>
              <h2 className="text-4xl font-bold font-title text-emerald-900 leading-tight">Começamos em um pequeno jardim e um grande sonho.</h2>
              <p className="text-stone-600 leading-relaxed text-lg">
                A Essência Nativa nasceu da inquietação com os produtos industrializados repletos de químicos. Nossa fundadora, Maria, buscou nas receitas ancestrais a base para criar algo novo: cosméticos que alimentam a pele e a alma.
              </p>
              <p className="text-stone-600 leading-relaxed">
                Hoje, mantemos a mesma paixão do início. Cada lote é feito à mão, respeitando o tempo de cura e utilizando apenas óleos vegetais, extratos de plantas e óleos essenciais puros. Não é apenas sobre vender produtos, é sobre promover um estilo de vida consciente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-title text-emerald-900 mb-4">Nossos Pilares</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-[2.5rem] border border-stone-100 hover:shadow-xl transition-all group">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-700 mb-8 group-hover:bg-emerald-700 group-hover:text-white transition-all">
                <Leaf size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-stone-800">Consciência Eco</h3>
              <p className="text-stone-600 leading-relaxed">Embalagens biodegradáveis e ingredientes que não poluem nossas águas. Cuidado do começo ao fim.</p>
            </div>
            
            <div className="bg-white p-10 rounded-[2.5rem] border border-stone-100 hover:shadow-xl transition-all group">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-700 mb-8 group-hover:bg-emerald-700 group-hover:text-white transition-all">
                <Heart size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-stone-800">Feito com Amor</h3>
              <p className="text-stone-600 leading-relaxed">Cada produto é produzido em pequenos lotes, garantindo energia positiva e controle absoluto de qualidade.</p>
            </div>

            <div className="bg-white p-10 rounded-[2.5rem] border border-stone-100 hover:shadow-xl transition-all group">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-700 mb-8 group-hover:bg-emerald-700 group-hover:text-white transition-all">
                <Sparkles size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-stone-800">Pureza Total</h3>
              <p className="text-stone-600 leading-relaxed">Utilizamos apenas o melhor que a terra oferece. Sem sulfatos, sem parabenos e sem crueldade animal.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
