import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, ClipboardCheck, Plus, Calendar, User } from 'lucide-react';

export default function RegistroActividades() {
  const navigate = useNavigate();
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [actividad, setActividad] = useState('');
  const [responsable, setResponsable] = useState('');

  const actividadesRegistradas = [
    {
      fecha: '18 Dic 2024',
      actividad: 'Fundición de columnas primer piso',
      responsable: 'Juan Pérez',
      estado: 'Completada',
    },
    {
      fecha: '18 Dic 2024',
      actividad: 'Instalación tubería hidráulica',
      responsable: 'Carlos Gómez',
      estado: 'En progreso',
    },
    {
      fecha: '17 Dic 2024',
      actividad: 'Levantamiento muros divisorios',
      responsable: 'Luis Martínez',
      estado: 'Completada',
    },
  ];

  const handleGuardar = (e: React.FormEvent) => {
    e.preventDefault();
    // Simular guardado
    setMostrarFormulario(false);
    setActividad('');
    setResponsable('');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-green-500 text-white p-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 hover:bg-green-600 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className="text-white">Registro de Actividades</h1>
            <p className="text-green-100 text-sm">Actividades diarias de obra</p>
          </div>
          <button
            onClick={() => setMostrarFormulario(true)}
            className="flex items-center gap-2 bg-green-600 px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Nueva
          </button>
        </div>
      </div>

      {/* Contenido */}
      <div className="max-w-6xl mx-auto p-4 pt-6">
        {/* Formulario de nueva actividad */}
        {mostrarFormulario && (
          <div className="bg-white rounded-xl p-6 shadow-md mb-6">
            <h3 className="text-gray-800 mb-4">Nueva Actividad</h3>
            <form onSubmit={handleGuardar} className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Fecha</label>
                <div className="flex items-center gap-2 px-4 py-3 border border-gray-300 rounded-lg bg-gray-50">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    defaultValue={new Date().toISOString().split('T')[0]}
                    className="flex-1 bg-transparent border-none outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Descripción de la actividad</label>
                <textarea
                  value={actividad}
                  onChange={(e) => setActividad(e.target.value)}
                  placeholder="Describe la actividad realizada..."
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Responsable</label>
                <div className="flex items-center gap-2 px-4 py-3 border border-gray-300 rounded-lg">
                  <User className="w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={responsable}
                    onChange={(e) => setResponsable(e.target.value)}
                    placeholder="Nombre del responsable"
                    className="flex-1 border-none outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors"
                >
                  Guardar Actividad
                </button>
                <button
                  type="button"
                  onClick={() => setMostrarFormulario(false)}
                  className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Lista de actividades */}
        <div className="space-y-4">
          <h3 className="text-gray-800">Actividades Registradas</h3>
          
          {actividadesRegistradas.map((item, index) => (
            <div key={index} className="bg-white rounded-xl p-5 shadow-md">
              <div className="flex items-start gap-4">
                <div className="bg-green-500 p-3 rounded-lg">
                  <ClipboardCheck className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-gray-800">{item.actividad}</h4>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      item.estado === 'Completada' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {item.estado}
                    </span>
                  </div>
                  <div className="flex gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {item.fecha}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {item.responsable}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
