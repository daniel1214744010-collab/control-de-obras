import { useNavigate } from 'react-router';
import { ArrowLeft, TrendingUp } from 'lucide-react';
import { Progress } from '@radix-ui/react-progress';

export default function ControlAvances() {
  const navigate = useNavigate();

  const avances = [
    { actividad: 'Excavación', porcentaje: 100, color: 'bg-green-500' },
    { actividad: 'Cimentación', porcentaje: 100, color: 'bg-green-500' },
    { actividad: 'Estructura', porcentaje: 85, color: 'bg-blue-500' },
    { actividad: 'Mampostería', porcentaje: 60, color: 'bg-orange-500' },
    { actividad: 'Instalaciones', porcentaje: 40, color: 'bg-yellow-500' },
    { actividad: 'Acabados', porcentaje: 15, color: 'bg-red-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-blue-500 text-white p-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 hover:bg-blue-600 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-white">Control de Avances</h1>
            <p className="text-blue-100 text-sm">Porcentaje de avance por actividad</p>
          </div>
        </div>
      </div>

      {/* Contenido */}
      <div className="max-w-6xl mx-auto p-4 pt-6">
        {/* Tarjeta de resumen */}
        <div className="bg-white rounded-xl p-6 shadow-md mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-blue-500 p-3 rounded-lg">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-gray-800">Avance General</h2>
              <p className="text-gray-500 text-sm">Progreso total de la obra</p>
            </div>
          </div>
          
          <div className="mb-2">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-600">Avance Total</span>
              <span className="text-blue-600">68%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div className="bg-blue-500 h-4 rounded-full transition-all" style={{ width: '68%' }}></div>
            </div>
          </div>
        </div>

        {/* Lista de avances por actividad */}
        <div className="space-y-4">
          <h3 className="text-gray-800">Avances por Actividad</h3>
          
          {avances.map((avance, index) => (
            <div key={index} className="bg-white rounded-xl p-5 shadow-md">
              <div className="flex justify-between items-center mb-3">
                <h4 className="text-gray-800">{avance.actividad}</h4>
                <span className={`${avance.color} text-white px-3 py-1 rounded-full text-sm`}>
                  {avance.porcentaje}%
                </span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className={`${avance.color} h-3 rounded-full transition-all`} 
                  style={{ width: `${avance.porcentaje}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Información adicional */}
        <div className="mt-6 bg-white rounded-xl p-6 shadow-md">
          <h3 className="text-gray-800 mb-4">Resumen Semanal</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-600">Actividades completadas</span>
              <span className="text-green-600">12</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-600">En progreso</span>
              <span className="text-blue-600">8</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-600">Pendientes</span>
              <span className="text-orange-600">5</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
