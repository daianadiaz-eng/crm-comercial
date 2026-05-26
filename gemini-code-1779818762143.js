import React, { useState } from 'react';

export default function App() {
  // Estado con prospectos iniciales orientados a tus sectores clave
  const [leads, setLeads] = useState([
    { 
      id: 1, 
      empresa: 'Laboratorio PharmaTech', 
      industria: 'Farmacéutica', 
      requerimiento: 'Estuches impresos para medicamentos',
      contacto: 'LinkedIn Prospect',
      estado: 'Prospección' 
    },
    { 
      id: 2, 
      empresa: 'Alimentos NutriVida', 
      industria: 'Alimenticia', 
      requerimiento: 'Cajas de cartón corrugado',
      contacto: 'Email Secuencia A',
      estado: 'Cotización Enviada' 
    },
    { 
      id: 3, 
      empresa: 'Distribuidora AutoParts', 
      industria: 'Autopartes', 
      requerimiento: 'Packaging industrial de protección',
      contacto: 'Contacto Directo',
      estado: 'Negociación' 
    },
  ]);

  // Estado para el formulario de nuevo prospecto
  const [nuevaEmpresa, setNuevaEmpresa] = useState('');
  const [nuevaIndustria, setNuevaIndustria] = useState('Farmacéutica');
  const [nuevoRequerimiento, setNuevoRequerimiento] = useState('');

  // Función para agregar prospectos a la lista
  const agregarLead = (e) => {
    e.preventDefault();
    if (!nuevaEmpresa.trim()) return;

    const nuevoLead = {
      id: Date.now(),
      empresa: nuevaEmpresa,
      industria: nuevaIndustria,
      requerimiento: nuevoRequerimiento || 'Por definir',
      contacto: 'LinkedIn / Manual',
      estado: 'Prospección'
    };

    setLeads([nuevoLead, ...leads]);
    setNuevaEmpresa('');
    setNuevoRequerimiento('');
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased text-gray-900">
      {/* Barra de navegación superior */}
      <nav className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <span className="text-2xl font-bold bg-blue-600 text-white px-3 py-1 rounded">CRM</span>
            <span className="text-xl font-semibold tracking-tight text-gray-800">Oficina Comercial</span>
          </div>
          <div className="text-sm text-gray-500 font-medium">
            Meta: Expandir Cartera Comercial
          </div>
        </div>
      </nav>

      {/* Contenedor Principal */}
      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Columna Izquierda: Formulario de Alta */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-fit">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Ingreso de Nuevo Prospecto</h2>
          <form onSubmit={agregarLead} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Empresa</label>
              <input 
                type="text" 
                value={nuevaEmpresa}
                onChange={(e) => setNuevaEmpresa(e.target.value)}
                placeholder="Ej. Laboratorio Argentino" 
                className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Sector / Industria</label>
              <select 
                value={nuevaIndustria}
                onChange={(e) => setNuevaIndustria(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="Farmacéutica">Farmacéutica</option>
                <option value="Alimenticia">Alimenticia</option>
                <option value="Autopartes">Autopartes</option>
                <option value="Perfumera">Perfumera</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Detalle del Packaging</label>
              <textarea 
                value={nuevoRequerimiento}
                onChange={(e) => setNuevoRequerimiento(e.target.value)}
                placeholder="Ej. Estuches de cartulina con laca UV..." 
                rows="3"
                className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition shadow-sm">
              Agregar al Pipeline
            </button>
          </form>
        </div>

        {/* Columna Derecha / Central: Listado y Pipeline */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex justify-between items-center">
            <h2 className="text-lg font-bold text-gray-800">Pipeline de Ventas Activo</h2>
            <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">
              {leads.length} Oportunidades
            </span>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <table className="w-full table-auto text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-500">
                  <th className="py-3 px-4">Empresa / Sector</th>
                  <th className="py-3 px-4">Requerimiento</th>
                  <th className="py-3 px-4">Origen</th>
                  <th className="py-3 px-4 text-center">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-gray-50/70 transition">
                    <td className="py-4 px-4">
                      <div className="font-semibold text-gray-900">{lead.empresa}</div>
                      <div className="text-xs text-gray-400 font-medium">{lead.industria}</div>
                    </td>
                    <td className="py-4 px-4 text-gray-600 max-w-xs truncate">
                      {lead.requerimiento}
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {lead.contacto}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold ${
                        lead.estado === 'Prospección' ? 'bg-purple-50 text-purple-700 border border-purple-200' :
                        lead.estado === 'Cotización Enviada' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                        'bg-green-50 text-green-700 border border-green-200'
                      }`}>
                        {lead.estado}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}