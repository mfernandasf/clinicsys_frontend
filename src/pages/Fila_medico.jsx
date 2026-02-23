import React, { useState } from 'react';
import { Search, Plus, Trash2, Megaphone, FileText, AlertTriangle } from 'lucide-react';

// Componente de Botão isolado para evitar erros de renderização
const GreenButton = ({ children, onClick, icon: Icon, className = "", type = "button" }) => (
  <button 
    type={type}
    onClick={onClick}
    className={`bg-[#76a361] hover:bg-[#658c52] text-white px-4 py-2 rounded shadow-md flex items-center justify-center gap-2 font-bold text-xs uppercase transition-all active:scale-95 ${className}`}
  >
    {Icon && <Icon size={16} />}
    {children}
  </button>
);

const FilaMedico = () => {
  const [view, setView] = useState('fila_medico'); // 'fila_medico' ou 'prontuario'

  return (
    <div className="min-h-screen bg-gray-50 text-[#4a4a4a] font-sans">
      {/* Navbar - Versão Médico */}
      <nav className="bg-white px-12 py-4 flex justify-between items-center shadow-sm border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-400 font-bold tracking-[0.2em] leading-none uppercase">Sistemas</span>
            <span className="text-xl font-black text-[#5a5a5a] tracking-tighter italic">CLINICSYS</span>
          </div>
        </div>
        <div className="flex gap-8 items-center">
          <div className="text-sm font-bold text-gray-600">
            Dr. Francisco Reales | CRM 9272
          </div>
          <button className="text-red-500 font-bold hover:text-red-700">Sair</button>
        </div>
      </nav>

      {view === 'fila_medico' ? (
        /* --- TELA: FILA DE ATENDIMENTO (MÉDICO) --- */
        <main className="p-10 max-w-[1200px] mx-auto animate-in fade-in duration-500">
          <section className="bg-white rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.08)] overflow-hidden border border-gray-100">
            <div className="p-8">
              <h2 className="text-sm font-bold uppercase mb-8 tracking-wide">Fila de Atendimento</h2>
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#e2e2e2] text-[#666] text-[11px] uppercase">
                  <tr>
                    <th className="px-6 py-3">Horário</th>
                    <th className="px-6 py-3">Nome</th>
                    <th className="px-6 py-3">Idade</th>
                    <th className="px-6 py-3">Procedimento</th>
                    <th className="px-6 py-3 text-center">Prioridade</th>
                    <th className="px-6 py-3 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="text-sm font-bold">
                  <tr className="border-b border-gray-100 italic">
                    <td className="px-6 py-5">07:00</td>
                    <td className="px-6 py-5 uppercase">Alan Lima de Melo</td>
                    <td className="px-6 py-5">22 ANOS</td>
                    <td className="px-6 py-5 uppercase">Consulta</td>
                    <td className="px-6 py-5 text-center">
                      <div className="w-5 h-5 bg-[#17d333] rounded-full mx-auto shadow-sm"></div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex justify-end gap-2">
                        <button className="p-2 bg-[#76a361] rounded text-white hover:bg-[#658c52]">
                          <Megaphone size={18} />
                        </button>
                        <button 
                          onClick={() => setView('prontuario')}
                          className="p-2 bg-[#76a361] rounded text-white hover:bg-[#658c52]"
                        >
                          <FileText size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </main>
      ) : (
        /* --- TELA: PRONTUÁRIO MÉDICO --- */
        <div className="flex h-[calc(100-73px)] animate-in slide-in-from-right duration-500">
          {/* Sidebar de Histórico */}
          <aside className="w-80 bg-white border-r border-gray-200 flex flex-col">
            <div className="bg-[#3d6b5a] p-6 text-white text-center">
              <h3 className="font-bold uppercase text-sm border-b border-white/30 pb-2 mb-2">Fila de Atendimento</h3>
              <p className="text-xs opacity-90">5 Pacientes aguardando</p>
            </div>
            
            <div className="p-4 bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-500 uppercase">
              Histórico de Registros (3)
            </div>
            
            <div className="flex-1 overflow-y-auto">
              {[
                { tipo: 'Retorno', data: '03/01/2026' },
                { tipo: 'Consulta', data: '03/12/2025', active: true },
                { tipo: 'Procedimento', data: '15/11/2025' }
              ].map((item, i) => (
                <div key={i} className={`p-6 border-b border-gray-100 flex gap-4 cursor-pointer hover:bg-gray-50 ${item.active ? 'bg-white' : ''}`}>
                  <div className="w-1 bg-[#17d333] rounded-full"></div>
                  <div>
                    <p className="font-black text-sm">{item.tipo}</p>
                    <p className="text-xs text-gray-500">{item.data}</p>
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* Conteúdo do Prontuário */}
          <main className="flex-1 p-10 overflow-y-auto bg-white">
            <header className="flex justify-between items-start mb-8">
              <div>
                <h1 className="text-3xl font-black uppercase tracking-tight text-gray-800">Alan Lima de Melo</h1>
                <p className="font-bold text-gray-600 mt-1 uppercase">
                  Nasc. 05/02/2003 (22 anos) | Altura: 170 cm
                </p>
              </div>
              <div className="bg-red-50 border border-red-200 px-4 py-2 rounded flex items-center gap-2 text-red-600 font-black italic animate-pulse">
                <AlertTriangle size={20} />
                ALERGIA: DIPIRONA
              </div>
            </header>

            <section className="space-y-8">
              <h2 className="text-2xl font-black border-b-2 border-black pb-2 inline-block uppercase italic">
                Consulta | 03/12/2025
              </h2>

              {/* Card de Triagem */}
              <div className="border border-gray-200 rounded-xl p-6 shadow-sm">
                <h3 className="text-[#3d6b5a] font-bold mb-6">1. Triagem & Sinais Vitais</h3>
                <div className="grid grid-cols-4 gap-8 text-[13px]">
                  <div>
                    <span className="block font-black uppercase text-gray-800">Pressão Arterial</span>
                    <span className="text-gray-600 font-bold">120/80 mmHg</span>
                  </div>
                  <div>
                    <span className="block font-black uppercase text-gray-800">Temperatura</span>
                    <span className="text-gray-600 font-bold">36.6 °C</span>
                  </div>
                  <div>
                    <span className="block font-black uppercase text-gray-800">Saturação (SpO2)</span>
                    <span className="text-gray-600 font-bold">99 %</span>
                  </div>
                  <div>
                    <span className="block font-black uppercase text-gray-800">Peso / IMC</span>
                    <span className="text-gray-600 font-bold">65kg (IMC: 25)</span>
                  </div>
                  <div className="col-span-4">
                    <span className="block font-black uppercase text-gray-800">Queixa Principal</span>
                    <span className="text-gray-600 font-bold italic">Dor forte no peito</span>
                  </div>
                </div>
              </div>

              {/* Card de Anamnese */}
              <div className="border border-gray-200 rounded-xl p-6 shadow-sm">
                <h3 className="text-[#3d6b5a] font-bold mb-4">2. Anamnese e Exame Físico</h3>
                <textarea 
                  placeholder="Descreva a história clínica, exame físico detalhado..."
                  className="w-full h-40 p-4 bg-gray-50 border border-gray-200 rounded-lg focus:ring-1 focus:ring-[#76a361] outline-none resize-none font-medium placeholder:italic"
                />
              </div>

              <div className="flex justify-end gap-4">
                <button 
                  onClick={() => setView('fila_medico')}
                  className="px-6 py-2 font-bold text-gray-500 hover:text-black uppercase text-sm"
                >
                  Voltar
                </button>
                <GreenButton className="px-8 py-3 text-sm">Finalizar Atendimento</GreenButton>
              </div>
            </section>
          </main>
        </div>
      )}
    </div>
  );
};

export default FilaMedico;