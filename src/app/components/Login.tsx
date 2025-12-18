import { useState } from 'react';
import { useNavigate } from 'react-router';
import { HardHat, UserCog, Users } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [tipoUsuario, setTipoUsuario] = useState<'supervisor' | 'trabajador'>('supervisor');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Navegación según tipo de usuario
    if (tipoUsuario === 'supervisor') {
      navigate('/dashboard');
    } else {
      navigate('/dashboard-trabajador');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {/* Logo y título */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-orange-500 rounded-full mb-4">
              <HardHat className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-gray-800 mb-2">Control de Obras</h1>
            <p className="text-gray-500">Acceso al sistema</p>
          </div>

          {/* Formulario */}
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Selector de tipo de usuario */}
            <div>
              <label className="block text-gray-700 mb-3">Tipo de usuario</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setTipoUsuario('supervisor')}
                  className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                    tipoUsuario === 'supervisor'
                      ? 'border-orange-500 bg-orange-50 text-orange-700'
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <UserCog className="w-8 h-8" />
                  <span className="text-sm">Supervisor</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTipoUsuario('trabajador')}
                  className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                    tipoUsuario === 'trabajador'
                      ? 'border-orange-500 bg-orange-50 text-orange-700'
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <Users className="w-8 h-8" />
                  <span className="text-sm">Trabajador</span>
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="usuario" className="block text-gray-700 mb-2">
                Usuario
              </label>
              <input
                id="usuario"
                type="text"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                placeholder="Ingrese su usuario"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="contrasena" className="block text-gray-700 mb-2">
                Contraseña
              </label>
              <input
                id="contrasena"
                type="password"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                placeholder="Ingrese su contraseña"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition-colors"
            >
              Iniciar Sesión
            </button>
          </form>

          <div className="mt-6 text-center">
            <a href="#" className="text-sm text-orange-500 hover:text-orange-600">
              ¿Olvidaste tu contraseña?
            </a>
          </div>
        </div>

        <p className="text-center text-white text-sm mt-6">
          Sistema de gestión y control de obras constructivas
        </p>
      </div>
    </div>
  );
}