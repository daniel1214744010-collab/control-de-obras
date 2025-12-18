import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, ClipboardCheck, CheckCircle, Clock, Calendar, AlertTriangle } from 'lucide-react';

export default function MisTareas() {
  const navigate = useNavigate();
  const [filtro, setFiltro] = useState<'todas' | 'pendientes' | 'completadas'>('pendientes');

  const todasLasTareas = [
    {
      id: 1,
      titulo: 'Fundición de columnas C-5 a C-8',
      descripcion: 'Preparar y fundir columnas del segundo piso',
      prioridad: 'alta',
      horaInicio: '08:00',
      horaFin: '12:00',
      fecha: '18 Dic 2024',
      estado: 'pendiente',
      supervisor: 'Ing. Carlos Gómez',
    },
    {
      id: 2,
      titulo: 'Instalación tubería piso 1',
      descripción: 'Instalar red de agua potable en área de baños',
      prioridad: 'media',
      horaInicio: '13:00',
      horaFin: '16:00',
      fecha: '18 Dic 2024',
      estado: 'pendiente',
      supervisor: 'Ing. Carlos Gómez',
    },
    {
      id: 3,
      titulo: 'Limpieza de área de trabajo',
      descripcion: 'Limpieza general y organización de herramientas',
      prioridad: 'baja',
      horaInicio: '07:00',
      horaFin: '07:30',
      fecha: '18 Dic 2024',
      estado: 'completada',
      supervisor: 'Ing. Carlos Gómez',
    },
    {
      id: 4,
      titulo: 'Armado estructura columnas',
      descripcion: 'Armar acero de refuerzo para columnas',
      prioridad: 'alta',
      horaInicio: '09:00',
      horaFin: '11:00',
      fecha: '18 Dic 2024',
      estado: 'completada',
      supervisor: 'Ing. Carlos Gómez',
    },
    {
      id: 5,
      titulo: 'Nivelación de terreno zona B',
      descripcion: 'Nivelar terreno para próxima fundición',
      prioridad: 'media',
      horaInicio: '14:00',
      horaFin: '16:00',
      fecha: '17 Dic 2024',
      estado: 'completada',
      supervisor: 'Ing. Carlos Gómez',
    },
  ];

  const tareasFiltradas = todasLasTareas.filter(tarea => {
    if (filtro === 'todas') return true;
    if (filtro === 'pendientes') return tarea.estado === 'pendiente';
    if (filtro === 'completadas') return tarea.estado === 'completada';
    return true;
  });

  const handleMarcarCompletada = (tareaId: number) => {
    // Simular marcado como completada
    console.log('Tarea completada:', tareaId);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate('/dashboard-trabajador')}
            className="p-2 hover:bg-blue-700 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-white">Mis Tareas</h1>
            <p className="text-blue-100 text-sm">Gestión de tareas asignadas</p>
          </div>
        </div>
      </div>

      {/* Contenido */}
      <div className="max-w-6xl mx-auto p-4 pt-6">
        {/* Filtros */}
        <div className="bg-white rounded-xl p-4 shadow-md mb-6">
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => setFiltro('todas')}
              className={`py-3 rounded-lg transition-all ${
                filtro === 'todas'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Todas ({todasLasTareas.length})
            </button>
            <button
              onClick={() => setFiltro('pendientes')}
              className={`py-3 rounded-lg transition-all ${
                filtro === 'pendientes'
                  ? 'bg-orange-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Pendientes ({todasLasTareas.filter(t => t.estado === 'pendiente').length})
            </button>
            <button
              onClick={() => setFiltro('completadas')}
              className={`py-3 rounded-lg transition-all ${
                filtro === 'completadas'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Completadas ({todasLasTareas.filter(t => t.estado === 'completada').length})
            </button>
          </div>
        </div>

        {/* Lista de tareas */}
        <div className="space-y-4">
          {tareasFiltradas.map((tarea) => (
            <div key={tarea.id} className="bg-white rounded-xl p-5 shadow-md">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${
                  tarea.estado === 'completada' 
                    ? 'bg-green-500' 
                    : tarea.prioridad === 'alta' 
                      ? 'bg-red-500' 
                      : tarea.prioridad === 'media'
                        ? 'bg-blue-500'
                        : 'bg-gray-500'
                }`}>
                  {tarea.estado === 'completada' ? (
                    <CheckCircle className="w-6 h-6 text-white" />
                  ) : (
                    <ClipboardCheck className="w-6 h-6 text-white" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-gray-800">{tarea.titulo}</h4>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      tarea.estado === 'completada'
                        ? 'bg-green-100 text-green-700'
                        : tarea.prioridad === 'alta' 
                          ? 'bg-red-100 text-red-700' 
                          : tarea.prioridad === 'media'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-gray-100 text-gray-700'
                    }`}>
                      {tarea.estado === 'completada' 
                        ? 'Completada' 
                        : `Prioridad ${tarea.prioridad}`}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">{tarea.descripcion}</p>
                  
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      {tarea.fecha}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock className="w-4 h-4" />
                      {tarea.horaInicio} - {tarea.horaFin}
                    </div>
                  </div>

                  <div className="text-sm text-gray-500 mb-3">
                    Supervisor: {tarea.supervisor}
                  </div>

                  {tarea.estado === 'pendiente' && (
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleMarcarCompletada(tarea.id)}
                        className="flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                      >
                        <CheckCircle className="w-5 h-5" />
                        Marcar como Completada
                      </button>
                      <button
                        className="px-4 py-2 border border-orange-500 text-orange-600 rounded-lg hover:bg-orange-50 transition-colors flex items-center gap-2"
                      >
                        <AlertTriangle className="w-5 h-5" />
                        Reportar Problema
                      </button>
                    </div>
                  )}

                  {tarea.estado === 'completada' && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-green-700 text-sm">Tarea completada exitosamente</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sin tareas */}
        {tareasFiltradas.length === 0 && (
          <div className="bg-white rounded-xl p-12 shadow-md text-center">
            <ClipboardCheck className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-gray-600 mb-2">No hay tareas {filtro}</h3>
            <p className="text-gray-400 text-sm">Las tareas aparecerán aquí cuando sean asignadas</p>
          </div>
        )}
      </div>
    </div>
  );
}
