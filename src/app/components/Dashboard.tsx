import { useNavigate } from 'react-router';
import { TrendingUp, ClipboardCheck, Package, FileText, MessageSquareText, LogOut } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();

  const menuItems = [
    {
      title: 'Control de Avances',
      description: 'Ver porcentaje de avance de obra',
      icon: TrendingUp,
      path: '/avances',
      color: 'bg-blue-500',
    },
    {
      title: 'Registro de Actividades',
      description: 'Anotar actividades diarias',
      icon: ClipboardCheck,
      path: '/actividades',
      color: 'bg-green-500',
    },
    {
      title: 'Control de Materiales',
      description: 'Entrada y salida de materiales',
      icon: Package,
      path: '/materiales',
      color: 'bg-purple-500',
    },
    {
      title: 'Reportes',
      description: 'Resúmenes de obra',
      icon: FileText,
      path: '/reportes',
      color: 'bg-amber-500',
    },
    {
      title: 'Observaciones',
      description: 'Novedades y comentarios',
      icon: MessageSquareText,
      path: '/observaciones',
      color: 'bg-red-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-orange-500 text-white p-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-white">Control de Obras</h1>
            <p className="text-orange-100 text-sm">Panel Principal</p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 bg-orange-600 px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Salir
          </button>
        </div>
      </div>

      {/* Contenido */}
      <div className="max-w-6xl mx-auto p-4 pt-6">
        <div className="mb-6">
          <h2 className="text-gray-800 mb-2">Bienvenido, Supervisor</h2>
          <p className="text-gray-600">Selecciona una opción para continuar</p>
        </div>

        {/* Grid de opciones */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {menuItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className={`${item.color} p-3 rounded-lg`}>
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-gray-800 mb-1">{item.title}</h3>
                  <p className="text-gray-500 text-sm">{item.description}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Info adicional */}
        <div className="mt-8 bg-white rounded-xl p-6 shadow-md">
          <h3 className="text-gray-800 mb-4">Información de la Obra</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-blue-600 text-sm mb-1">Proyecto</p>
              <p className="text-gray-800">Edificio Residencial</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-green-600 text-sm mb-1">Avance General</p>
              <p className="text-gray-800">68%</p>
            </div>
            <div className="p-4 bg-orange-50 rounded-lg">
              <p className="text-orange-600 text-sm mb-1">Fecha</p>
              <p className="text-gray-800">18 Dic 2024</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
