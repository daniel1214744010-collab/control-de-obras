import { useNavigate } from 'react-router';
import { ClipboardCheck, CheckCircle, Clock, AlertCircle, LogOut } from 'lucide-react';

export default function DashboardTrabajador() {
  const navigate = useNavigate();

  const tareasDelDia = [
    {
      id: 1,
      titulo: 'Fundición de columnas C-5 a C-8',
      descripcion: 'Preparar y fundir columnas del segundo piso',
      prioridad: 'alta',
      horaInicio: '08:00',
      horaFin: '12:00',
      estado: 'pendiente',
    },
    {
      id: 2,
      titulo: 'Instalación tubería piso 1',
      descripcion: 'Instalar red de agua potable en área de baños',
      prioridad: 'media',
      horaInicio: '13:00',
      horaFin: '16:00',
      estado: 'pendiente',
    },
  ];

  const tareasCompletadas = [
    {
      titulo: 'Limpieza de área de trabajo',
      fecha: '18 Dic 2024',
      hora: '07:30',
    },
    {
      titulo: 'Armado estructura columnas',
      fecha: '18 Dic 2024',
      hora: '10:45',
    },
    {
      titulo: 'Nivelación de terreno zona B',
      fecha: '17 Dic 2024',
      hora: '15:30',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-white">Panel de Trabajador</h1>
            <p className="text-blue-100 text-sm">Mis Tareas</p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 bg-blue-700 px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Salir
          </button>
        </div>
      </div>

      {/* Contenido */}
      <div className="max-w-6xl mx-auto p-4 pt-6">
        {/* Bienvenida y resumen */}
        <div className="mb-6">
          <h2 className="text-gray-800 mb-2">Bienvenido, Juan Pérez</h2>
          <p className="text-gray-600">Aquí están tus tareas asignadas para hoy</p>
        </div>

        {/* Estadísticas rápidas */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 shadow-md text-center">
            <div className="text-orange-600 mb-1">Pendientes</div>
            <div className="text-gray-800">{tareasDelDia.length}</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-md text-center">
            <div className="text-green-600 mb-1">Completadas Hoy</div>
            <div className="text-gray-800">2</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-md text-center">
            <div className="text-blue-600 mb-1">Esta Semana</div>
            <div className="text-gray-800">12</div>
          </div>
        </div>

        {/* Tareas del día */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-gray-800">Tareas de Hoy</h3>
            <button
              onClick={() => navigate('/mis-tareas')}
              className="text-blue-600 hover:text-blue-700"
            >
              Ver todas →
            </button>
          </div>
          
          <div className="space-y-4">
            {tareasDelDia.map((tarea) => (
              <div key={tarea.id} className="bg-white rounded-xl p-5 shadow-md">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg ${
                    tarea.prioridad === 'alta' ? 'bg-red-500' : 'bg-blue-500'
                  }`}>
                    <ClipboardCheck className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-gray-800">{tarea.titulo}</h4>
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        tarea.prioridad === 'alta' 
                          ? 'bg-red-100 text-red-700' 
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {tarea.prioridad === 'alta' ? 'Prioridad Alta' : 'Prioridad Media'}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-3">{tarea.descripcion}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {tarea.horaInicio} - {tarea.horaFin}
                      </span>
                    </div>
                    <button
                      onClick={() => navigate(`/mis-tareas/${tarea.id}`)}
                      className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-colors"
                    >
                      Ver Detalles y Marcar como Completada
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tareas completadas recientemente */}
        <div className="bg-white rounded-xl p-6 shadow-md">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-6 h-6 text-green-500" />
            <h3 className="text-gray-800">Completadas Recientemente</h3>
          </div>
          <div className="space-y-3">
            {tareasCompletadas.map((tarea, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <div>
                    <p className="text-gray-800 text-sm">{tarea.titulo}</p>
                    <p className="text-gray-500 text-xs">{tarea.fecha} • {tarea.hora}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Información adicional */}
        <div className="mt-6 bg-white rounded-xl p-6 shadow-md">
          <h3 className="text-gray-800 mb-4">Información del Proyecto</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-600">Proyecto Actual</span>
              <span className="text-gray-800">Edificio Residencial</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-600">Tu Cuadrilla</span>
              <span className="text-gray-800">Cuadrilla A - Estructura</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-600">Supervisor Asignado</span>
              <span className="text-gray-800">Ing. Carlos Gómez</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
