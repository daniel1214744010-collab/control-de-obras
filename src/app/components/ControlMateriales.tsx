import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Package, ArrowUp, ArrowDown, Plus } from 'lucide-react';

export default function ControlMateriales() {
  const navigate = useNavigate();
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [tipoMovimiento, setTipoMovimiento] = useState<'entrada' | 'salida'>('entrada');

  const movimientos = [
    {
      fecha: '18 Dic 2024',
      material: 'Cemento Gris 50kg',
      cantidad: '100',
      unidad: 'Bultos',
      tipo: 'entrada',
      responsable: 'Pedro López',
    },
    {
      fecha: '18 Dic 2024',
      material: 'Varilla corrugada 3/8"',
      cantidad: '50',
      unidad: 'Unidades',
      tipo: 'salida',
      responsable: 'Juan Pérez',
    },
    {
      fecha: '17 Dic 2024',
      material: 'Arena de río',
      cantidad: '10',
      unidad: 'm³',
      tipo: 'entrada',
      responsable: 'Carlos Gómez',
    },
    {
      fecha: '17 Dic 2024',
      material: 'Bloque hueco #5',
      cantidad: '500',
      unidad: 'Unidades',
      tipo: 'salida',
      responsable: 'Luis Martínez',
    },
  ];

  const inventario = [
    { material: 'Cemento Gris 50kg', stock: 350, unidad: 'Bultos', alerta: false },
    { material: 'Varilla corrugada 3/8"', stock: 120, unidad: 'Unidades', alerta: false },
    { material: 'Arena de río', stock: 25, unidad: 'm³', alerta: false },
    { material: 'Grava', stock: 8, unidad: 'm³', alerta: true },
    { material: 'Bloque hueco #5', stock: 1200, unidad: 'Unidades', alerta: false },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-purple-500 text-white p-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 hover:bg-purple-600 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className="text-white">Control de Materiales</h1>
            <p className="text-purple-100 text-sm">Entrada y salida de materiales</p>
          </div>
          <button
            onClick={() => setMostrarFormulario(true)}
            className="flex items-center gap-2 bg-purple-600 px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Movimiento
          </button>
        </div>
      </div>

      {/* Contenido */}
      <div className="max-w-6xl mx-auto p-4 pt-6">
        {/* Formulario de movimiento */}
        {mostrarFormulario && (
          <div className="bg-white rounded-xl p-6 shadow-md mb-6">
            <h3 className="text-gray-800 mb-4">Registrar Movimiento</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Tipo de movimiento</label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setTipoMovimiento('entrada')}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border-2 transition-all ${
                      tipoMovimiento === 'entrada'
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : 'border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <ArrowDown className="w-5 h-5" />
                    Entrada
                  </button>
                  <button
                    type="button"
                    onClick={() => setTipoMovimiento('salida')}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border-2 transition-all ${
                      tipoMovimiento === 'salida'
                        ? 'border-red-500 bg-red-50 text-red-700'
                        : 'border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <ArrowUp className="w-5 h-5" />
                    Salida
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Material</label>
                <input
                  type="text"
                  placeholder="Nombre del material"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Cantidad</label>
                  <input
                    type="number"
                    placeholder="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Unidad</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                    <option>Unidades</option>
                    <option>Bultos</option>
                    <option>m³</option>
                    <option>m²</option>
                    <option>kg</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Responsable</label>
                <input
                  type="text"
                  placeholder="Nombre del responsable"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-purple-500 text-white py-3 rounded-lg hover:bg-purple-600 transition-colors"
                >
                  Registrar Movimiento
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

        {/* Inventario actual */}
        <div className="bg-white rounded-xl p-6 shadow-md mb-6">
          <h3 className="text-gray-800 mb-4">Inventario Actual</h3>
          <div className="space-y-3">
            {inventario.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Package className="w-5 h-5 text-purple-500" />
                  <span className="text-gray-800">{item.material}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    item.alerta 
                      ? 'bg-red-100 text-red-700' 
                      : 'bg-green-100 text-green-700'
                  }`}>
                    {item.stock} {item.unidad}
                  </span>
                  {item.alerta && (
                    <span className="text-red-500 text-sm">Stock bajo</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Historial de movimientos */}
        <div className="space-y-4">
          <h3 className="text-gray-800">Movimientos Recientes</h3>
          
          {movimientos.map((mov, index) => (
            <div key={index} className="bg-white rounded-xl p-5 shadow-md">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${
                  mov.tipo === 'entrada' ? 'bg-green-500' : 'bg-red-500'
                }`}>
                  {mov.tipo === 'entrada' ? (
                    <ArrowDown className="w-6 h-6 text-white" />
                  ) : (
                    <ArrowUp className="w-6 h-6 text-white" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-gray-800">{mov.material}</h4>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      mov.tipo === 'entrada' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {mov.tipo === 'entrada' ? 'Entrada' : 'Salida'}
                    </span>
                  </div>
                  <div className="flex gap-4 text-sm text-gray-500">
                    <span>{mov.fecha}</span>
                    <span>{mov.cantidad} {mov.unidad}</span>
                    <span>Resp: {mov.responsable}</span>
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
