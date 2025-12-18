import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, MessageSquareText, Plus, AlertCircle, CheckCircle, Clock } from 'lucide-react';

export default function Observaciones() {
  const navigate = useNavigate();
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [prioridad, setPrioridad] = useState<'baja' | 'media' | 'alta'>('media');

  const observaciones = [
    {
      fecha: '18 Dic 2024',
      titulo: 'Retraso en entrega de materiales',
      descripcion: 'El proveedor de arena informó retraso de 2 días en la entrega programada.',
      prioridad: 'alta',
      estado: 'abierta',
      responsable: 'Pedro López',
    },
    {
      fecha: '18 Dic 2024',
      titulo: 'Fisura en columna C-5',
      descripcion: 'Se detectó fisura superficial en columna del segundo piso. Requiere revisión estructural.',
      prioridad: 'alta',
      estado: 'en_proceso',
      responsable: 'Ing. María García',
    },
    {
      fecha: '17 Dic 2024',
      titulo: 'Cambio en especificaciones de ventanas',
      descripcion: 'Cliente solicitó cambiar tipo de ventanas en área de habitaciones.',
      prioridad: 'media',
      estado: 'abierta',
      responsable: 'Carlos Gómez',
    },
    {
      fecha: '16 Dic 2024',
      titulo: 'Optimización de ruta de tubería',
      descripcion: 'Se propone modificar trazado de tubería para mejor eficiencia.',
      prioridad: 'baja',
      estado: 'resuelta',
      responsable: 'Juan Pérez',
    },
  ];

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'abierta':
        return 'bg-red-100 text-red-700';
      case 'en_proceso':
        return 'bg-yellow-100 text-yellow-700';
      case 'resuelta':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getEstadoIcono = (estado: string) => {
    switch (estado) {
      case 'abierta':
        return AlertCircle;
      case 'en_proceso':
        return Clock;
      case 'resuelta':
        return CheckCircle;
      default:
        return AlertCircle;
    }
  };

  const getPrioridadColor = (prioridad: string) => {
    switch (prioridad) {
      case 'alta':
        return 'border-red-500 bg-red-50';
      case 'media':
        return 'border-yellow-500 bg-yellow-50';
      case 'baja':
        return 'border-blue-500 bg-blue-50';
      default:
        return 'border-gray-300 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-red-500 text-white p-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 hover:bg-red-600 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className="text-white">Observaciones</h1>
            <p className="text-red-100 text-sm">Novedades y comentarios de obra</p>
          </div>
          <button
            onClick={() => setMostrarFormulario(true)}
            className="flex items-center gap-2 bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Nueva
          </button>
        </div>
      </div>

      {/* Contenido */}
      <div className="max-w-6xl mx-auto p-4 pt-6">
        {/* Formulario de nueva observación */}
        {mostrarFormulario && (
          <div className="bg-white rounded-xl p-6 shadow-md mb-6">
            <h3 className="text-gray-800 mb-4">Nueva Observación</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Título</label>
                <input
                  type="text"
                  placeholder="Resumen breve de la observación"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Descripción detallada</label>
                <textarea
                  placeholder="Describe la situación, problema o comentario..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Prioridad</label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setPrioridad('baja')}
                    className={`py-3 rounded-lg border-2 transition-all ${
                      prioridad === 'baja'
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    Baja
                  </button>
                  <button
                    type="button"
                    onClick={() => setPrioridad('media')}
                    className={`py-3 rounded-lg border-2 transition-all ${
                      prioridad === 'media'
                        ? 'border-yellow-500 bg-yellow-50 text-yellow-700'
                        : 'border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    Media
                  </button>
                  <button
                    type="button"
                    onClick={() => setPrioridad('alta')}
                    className={`py-3 rounded-lg border-2 transition-all ${
                      prioridad === 'alta'
                        ? 'border-red-500 bg-red-50 text-red-700'
                        : 'border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    Alta
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Responsable</label>
                <input
                  type="text"
                  placeholder="Persona responsable de dar seguimiento"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition-colors"
                >
                  Registrar Observación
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

        {/* Resumen de estados */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 shadow-md text-center">
            <div className="text-red-600 mb-1">Abiertas</div>
            <div className="text-gray-800">5</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-md text-center">
            <div className="text-yellow-600 mb-1">En Proceso</div>
            <div className="text-gray-800">3</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-md text-center">
            <div className="text-green-600 mb-1">Resueltas</div>
            <div className="text-gray-800">12</div>
          </div>
        </div>

        {/* Lista de observaciones */}
        <div className="space-y-4">
          <h3 className="text-gray-800">Observaciones Registradas</h3>
          
          {observaciones.map((obs, index) => {
            const EstadoIcono = getEstadoIcono(obs.estado);
            return (
              <div key={index} className={`bg-white rounded-xl p-5 shadow-md border-l-4 ${getPrioridadColor(obs.prioridad)}`}>
                <div className="flex items-start gap-4">
                  <div className="bg-red-500 p-3 rounded-lg">
                    <MessageSquareText className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="text-gray-800 mb-1">{obs.titulo}</h4>
                        <p className="text-sm text-gray-600">{obs.descripcion}</p>
                      </div>
                      <span className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm ${getEstadoColor(obs.estado)}`}>
                        <EstadoIcono className="w-4 h-4" />
                        {obs.estado.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="flex gap-4 text-sm text-gray-500 mt-3">
                      <span>{obs.fecha}</span>
                      <span>•</span>
                      <span className={`px-2 py-1 rounded ${
                        obs.prioridad === 'alta' ? 'bg-red-100 text-red-700' :
                        obs.prioridad === 'media' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        Prioridad {obs.prioridad}
                      </span>
                      <span>•</span>
                      <span>Resp: {obs.responsable}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
