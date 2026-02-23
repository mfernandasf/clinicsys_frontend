import React, { useState } from 'react';
import { Search, Plus, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';

// Componente de Botão Verde Padronizado
  const GreenButton = ({ children, onClick, icon: Icon, className = "" }) => (
    <button 
      onClick={onClick}
      className={`bg-[#76a361] hover:bg-[#658c52] text-white px-4 py-2 rounded shadow-md flex items-center justify-center gap-2 font-bold text-xs uppercase transition-all active:transform active:scale-95 ${className}`}
    >
      {Icon && <Icon size={16} />}
      {children}
    </button>
  );
  
const ClinicSys = () => {
  const [activeTab, setActiveTab] = useState('fila'); // 'pacientes' ou 'fila'
  const [isPatientModalOpen, setIsPatientModalOpen] = useState(false);
  const [isTriagemModalOpen, setIsTriagemModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 text-[#4a4a4a]">
      {/* Navbar fixa */}
      <nav className="bg-white px-12 py-4 flex justify-between items-center shadow-sm border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-400 font-bold tracking-[0.2em] leading-none">SISTEMAS</span>
            <span className="text-xl font-black text-[#5a5a5a] tracking-tighter italic">CLINICSYS</span>
          </div>
        </div>
        <div className="flex gap-8 items-center font-bold text-sm">
          <button 
            onClick={() => setActiveTab('pacientes')}
            className={`transition-colors ${activeTab === 'pacientes' ? 'text-black border-b-2 border-[#76a361]' : 'text-gray-600 hover:text-black'}`}
          >
            Pacientes
          </button>
          <button 
            onClick={() => setActiveTab('fila')}
            className={`transition-colors ${activeTab === 'fila' ? 'text-black border-b-2 border-[#76a361]' : 'text-gray-600 hover:text-black'}`}
          >
            Fila de Atendimento
          </button>
          <button className="text-red-500 hover:text-red-700 ml-4">Sair</button>
        </div>
      </nav>

      <main className="p-10 max-w-[1200px] mx-auto">
        {activeTab === 'pacientes' ? (
          /* --- TELA DE PACIENTES (ANTERIOR) --- */
          <div className="space-y-8 animate-in fade-in duration-500">
            <section className="bg-white p-8 rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
              <h2 className="text-sm font-bold uppercase mb-6 tracking-wide">Buscar Paciente</h2>
              <div className="flex gap-4">
                <input type="text" placeholder="Nome do Paciente" className="flex-1 border border-gray-300 rounded px-4 py-2 focus:ring-1 focus:ring-[#76a361] outline-none" />
                <GreenButton className="px-10">Buscar</GreenButton>
              </div>
            </section>

            <section className="bg-white rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.08)] overflow-hidden">
              <div className="p-6 flex justify-between items-center border-b border-gray-50">
                <h2 className="text-sm font-bold uppercase tracking-wide">Lista de Pacientes</h2>
                <GreenButton onClick={() => setIsPatientModalOpen(true)} icon={Plus}>Adicionar Paciente</GreenButton>
              </div>
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#e2e2e2] text-[#666] text-[11px] uppercase">
                  <tr>
                    <th className="px-6 py-3">Data de Cadastro</th>
                    <th className="px-6 py-3">Nome</th>
                    <th className="px-6 py-3">Data de Nascimento</th>
                    <th className="px-6 py-3">Sexo</th>
                    <th className="px-6 py-3 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="text-sm font-bold">
                  <tr className="border-b border-gray-100 italic">
                    <td className="px-6 py-5">17/12/2025</td>
                    <td className="px-6 py-5 uppercase">Alan Lima de Melo</td>
                    <td className="px-6 py-5">05/02/2003</td>
                    <td className="px-6 py-5">MASCULINO</td>
                    <td className="px-6 py-5 flex justify-end gap-2">
                      <div className="w-8 h-8 bg-[#76a361] rounded opacity-80"></div>
                      <div className="w-8 h-8 bg-[#76a361] rounded opacity-80"></div>
                      <div className="w-8 h-8 bg-[#76a361] rounded opacity-80"></div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </section>
          </div>
        ) : (
          /* --- TELA FILA DE ATENDIMENTO --- */
          <div className="animate-in fade-in duration-500">
            <section className="bg-white rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.08)] overflow-hidden">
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
                      <td className="px-6 py-5 uppercase">22 Anos</td>
                      <td className="px-6 py-5 uppercase">Consulta</td>
                      <td className="px-6 py-5">
                        <div className="w-5 h-5 bg-[#17d333] rounded-full mx-auto shadow-sm"></div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex justify-end gap-3">
                          <GreenButton onClick={() => setIsTriagemModalOpen(true)} icon={Plus}>Adicionar Triagem</GreenButton>
                          <button className="p-2 bg-[#76a361] rounded text-white hover:bg-red-600 transition-colors">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}
      </main>

      {/* MODAL TRIAGEM */}
      {isTriagemModalOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-2xl rounded shadow-2xl p-10 animate-in zoom-in-95 duration-200">
            <h2 className="text-2xl font-bold mb-10 text-black">Triagem: Paciente Alan Lima</h2>
            
            <form className="grid grid-cols-2 gap-x-12 gap-y-10" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-1">
                <input type="text" placeholder="PRESSÃO ART. (MMHG)" className="w-full border-b border-gray-400 py-1 focus:outline-none focus:border-[#76a361] placeholder:text-gray-600 font-medium" />
              </div>
              <div className="space-y-1">
                <input type="text" placeholder="TEMPERATURA (°C)" className="w-full border-b border-gray-400 py-1 focus:outline-none focus:border-[#76a361] placeholder:text-gray-600 font-medium" />
              </div>
              <div className="space-y-1">
                <input type="text" placeholder="FREQ. CARDÍACA (BPM)" className="w-full border-b border-gray-400 py-1 focus:outline-none focus:border-[#76a361] placeholder:text-gray-600 font-medium" />
              </div>
              <div className="space-y-1">
                <input type="text" placeholder="SATURAÇÃO O₂ (%)" className="w-full border-b border-gray-400 py-1 focus:outline-none focus:border-[#76a361] placeholder:text-gray-600 font-medium" />
              </div>
              <div className="space-y-1">
                <input type="text" placeholder="PESO (KG)" className="w-full border-b border-gray-400 py-1 focus:outline-none focus:border-[#76a361] placeholder:text-gray-600 font-medium" />
              </div>
              <div className="space-y-1">
                <input type="text" placeholder="GLICEMIA HGT (MG/DL)" className="w-full border-b border-gray-400 py-1 focus:outline-none focus:border-[#76a361] placeholder:text-gray-600 font-medium" />
              </div>
              <div className="col-span-2 mt-4">
                <input type="text" placeholder="QUEIXA PRINCIPAL" className="w-full border-b border-gray-400 py-1 focus:outline-none focus:border-[#76a361] placeholder:text-gray-600 font-medium" />
              </div>

              <div className="col-span-2 flex justify-end items-center gap-8 mt-12">
                <button 
                  type="button" 
                  onClick={() => setIsTriagemModalOpen(false)}
                  className="text-gray-500 font-bold hover:text-black uppercase text-sm transition-colors"
                >
                  Cancelar
                </button>
                <GreenButton icon={Plus} className="py-3 px-6">Salvar Triagem</GreenButton>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL ADICIONAR PACIENTE (REUTILIZADO) */}
      {isPatientModalOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded shadow-2xl p-10">
            <h2 className="text-2xl font-bold mb-10 text-black">Cadastrar Paciente</h2>
            <div className="space-y-8">
              <input type="text" placeholder="Nome do Paciente*" className="w-full border-b border-gray-400 py-1 focus:outline-none focus:border-[#76a361] placeholder:text-gray-400" />
              <input type="text" placeholder="Data de Nascimento*" className="w-full border-b border-gray-400 py-1 focus:outline-none focus:border-[#76a361] placeholder:text-gray-400" />
              <input type="text" placeholder="Telefone" className="w-full border-b border-gray-400 py-1 focus:outline-none focus:border-[#76a361] placeholder:text-gray-400" />
              <div className="flex justify-end items-center gap-8 mt-12">
                <button onClick={() => setIsPatientModalOpen(false)} className="text-gray-500 font-bold uppercase text-sm">Cancelar</button>
                <GreenButton icon={Plus}>Adicionar</GreenButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClinicSys;