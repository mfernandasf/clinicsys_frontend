import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Search } from 'lucide-react';

const HomeSecretario = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-700">
      {/* Navbar */}
      <nav className="bg-white px-8 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
            <span className="text-green-600 font-bold text-xl">⚕️</span>
          </div>
          <div className="leading-tight">
            <span className="text-xs text-gray-400 block">SISTEMAS</span>
            <span className="font-bold text-lg tracking-tight text-gray-600">CLINICSYS</span>
          </div>
        </div>
        <div className="flex gap-8 font-medium">
          <button className="text-gray-800 border-b-2 border-transparent hover:border-green-500">Pacientes</button>
          <button className="text-gray-800 border-b-2 border-transparent hover:border-green-500">Fila de Atendimento</button>
          <button className="text-red-500 font-bold">Sair</button>
        </div>
      </nav>

      <main className="p-8 max-w-7xl mx-auto space-y-6">
        {/* Card Buscar Paciente */}
        <section className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <h2 className="text-sm font-bold mb-4 uppercase tracking-wider">Buscar Paciente</h2>
          <div className="flex gap-4">
            <input 
              type="text" 
              placeholder="Nome do Paciente" 
              className="flex-1 border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-2 rounded-md font-bold transition-colors">
              BUSCAR
            </button>
          </div>
        </section>

        {/* Card Lista de Pacientes */}
        <section className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden">
          <div className="p-6 flex justify-between items-center">
            <h2 className="text-sm font-bold uppercase tracking-wider">Lista de Pacientes</h2>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-bold text-xs flex items-center gap-2 transition-transform active:scale-95"
            >
              ADICIONAR PACIENTE
            </button>
          </div>

          <table className="w-full text-left">
            <thead className="bg-gray-200 text-gray-600 text-xs uppercase">
              <tr>
                <th className="px-6 py-3">Data de Cadastro</th>
                <th className="px-6 py-3">Nome</th>
                <th className="px-6 py-3">Data de Nascimento</th>
                <th className="px-6 py-3">Sexo</th>
                <th className="px-6 py-3 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr className="text-sm hover:bg-gray-50">
                <td className="px-6 py-4">17/12/2025</td>
                <td className="px-6 py-4 font-medium uppercase text-gray-900">Alan Lima de Melo</td>
                <td className="px-6 py-4">05/02/2003</td>
                <td className="px-6 py-4 uppercase">Masculino</td>
                <td className="px-6 py-4 flex justify-end gap-2">
                  <div className="w-8 h-8 bg-green-600/70 rounded-md"></div>
                  <div className="w-8 h-8 bg-green-600/70 rounded-md"></div>
                  <div className="w-8 h-8 bg-green-600/70 rounded-md"></div>
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* Paginação */}
        <div className="flex justify-center items-center gap-2 mt-6 text-sm">
          <button className="p-2 text-gray-400 hover:text-gray-600 flex items-center"><ChevronLeft size={18} /> Previous</button>
          <button className="w-8 h-8 rounded-md bg-gray-800 text-white">1</button>
          <button className="w-8 h-8 rounded-md hover:bg-gray-200 text-gray-600 transition-colors">2</button>
          <button className="w-8 h-8 rounded-md hover:bg-gray-200 text-gray-600 transition-colors">3</button>
          <span className="px-2">...</span>
          <button className="w-8 h-8 rounded-md hover:bg-gray-200 text-gray-600 transition-colors">67</button>
          <button className="w-8 h-8 rounded-md hover:bg-gray-200 text-gray-600 transition-colors">68</button>
          <button className="p-2 text-gray-600 hover:text-black flex items-center">Next <ChevronRight size={18} /></button>
        </div>
      </main>

      {/* Modal Adicionar Paciente */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Cadastrar Paciente</h2>
              
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="relative">
                  <input type="text" placeholder="Nome do Paciente*" className="w-full border-b border-gray-400 py-2 focus:outline-none focus:border-green-600 transition-colors placeholder:text-gray-400" />
                </div>
                
                <div className="relative">
                  <input type="text" placeholder="Data de Nascimento*" className="w-full border-b border-gray-400 py-2 focus:outline-none focus:border-green-600 transition-colors placeholder:text-gray-400" />
                </div>

                <div className="relative">
                  <input type="text" placeholder="Telefone" className="w-full border-b border-gray-400 py-2 focus:outline-none focus:border-green-600 transition-colors placeholder:text-gray-400" />
                </div>

                <div className="flex justify-end items-center gap-6 pt-12">
                  <button 
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="text-gray-500 font-bold hover:text-gray-700 uppercase tracking-wide"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 shadow-lg shadow-green-200 transition-all uppercase"
                  >
                    <Plus size={18} /> Adicionar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomeSecretario;