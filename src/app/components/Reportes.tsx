import { useNavigate } from 'react-router';
import { ArrowLeft, FileText, Download, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

export default function Reportes() {
  const navigate = useNavigate();

  const estadisticas = [
    {
      titulo: 'Avance General',
      valor: '68%',
      cambio: '+5% esta semana',
      icono: TrendingUp,
      color: 'bg-blue-500',
    },
    {
      titulo: 'Actividades Completadas',
      valor: '45',
      cambio: '12 esta semana',
      icono: CheckCircle,
      color: 'bg-green-500',
    },
    {
      titulo: 'Observaciones Abiertas',
      valor: '8',
      cambio: '3 pendientes críticas',
      icono: AlertCircle,
      color: 'bg-orange-500',
    },
  ];

  const reportesDisponibles = [
    {
      titulo: 'Reporte Semanal de Avance',
      periodo: 'Semana del 15-21 Dic 2024',
      descripcion: 'Resumen de actividades y progreso',
    },
    {
      titulo: 'Control de Materiales',
      periodo: 'Mes de Diciembre 2024',
      descripcion: 'Entrada y salida de materiales',
    },
    {
      titulo: 'Observaciones de Obra',
      periodo: 'Últimos 30 días',
      descripcion: 'Novedades y problemas registrados',
    },
  ];

  const datosProgreso = [
    { semana: 'Sem 1', avance: 55 },
    { semana: 'Sem 2', avance: 60 },
    { semana: 'Sem 3', avance: 63 },
    { semana: 'Sem 4', avance: 68 },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-amber-500 text-white p-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 hover:bg-amber-600 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-white">Reportes</h1>
            <p className="text-amber-100 text-sm">Resúmenes y análisis de obra</p>
          </div>
        </div>
      </div>

      {/* Contenido */}
      <div className="max-w-6xl mx-auto p-4 pt-6">
        {/* Estadísticas principales */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {estadisticas.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-start gap-3 mb-3">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icono className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-gray-500 text-sm">{stat.titulo}</p>
                  <h3 className="text-gray-800">{stat.valor}</h3>
                </div>
              </div>
              <p className="text-sm text-gray-500">{stat.cambio}</p>
            </div>
          ))}
        </div>

        {/* Gráfico de progreso */}
        <div className="bg-white rounded-xl p-6 shadow-md mb-6">
          <h3 className="text-gray-800 mb-4">Progreso Mensual</h3>
          <div className="space-y-3">
            {datosProgreso.map((dato, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">{dato.semana}</span>
                  <span className="text-sm text-blue-600">{dato.avance}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all" 
                    style={{ width: `${dato.avance}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reportes disponibles para descargar */}
        <div className="space-y-4">
          <h3 className="text-gray-800">Reportes Disponibles</h3>
          
          {reportesDisponibles.map((reporte, index) => (
            <div key={index} className="bg-white rounded-xl p-5 shadow-md">
              <div className="flex items-start gap-4">
                <div className="bg-amber-500 p-3 rounded-lg">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-800 mb-1">{reporte.titulo}</h4>
                  <p className="text-sm text-gray-500 mb-2">{reporte.periodo}</p>
                  <p className="text-sm text-gray-600">{reporte.descripcion}</p>
                </div>
                <button className="flex items-center gap-2 bg-amber-500 text-white px-4 py-2 rounded-lg hover:bg-amber-600 transition-colors">
                  <Download className="w-5 h-5" />
                  Descargar
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Resumen ejecutivo */}
        <div className="mt-6 bg-white rounded-xl p-6 shadow-md">
          <h3 className="text-gray-800 mb-4">Resumen Ejecutivo</h3>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="text-blue-700 mb-2">Progreso de la Obra</h4>
              <p className="text-gray-600 text-sm">
                La obra presenta un avance del 68% con respecto al cronograma inicial. 
                Se han completado las fases de excavación y cimentación exitosamente.
              </p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="text-green-700 mb-2">Aspectos Positivos</h4>
              <p className="text-gray-600 text-sm">
                Cumplimiento de plazos en las últimas 3 semanas. Buena coordinación 
                entre cuadrillas de trabajo.
              </p>
            </div>
            <div className="p-4 bg-orange-50 rounded-lg">
              <h4 className="text-orange-700 mb-2">Áreas de Atención</h4>
              <p className="text-gray-600 text-sm">
                Requiere atención la fase de instalaciones eléctricas. Inventario 
                bajo en algunos materiales críticos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
