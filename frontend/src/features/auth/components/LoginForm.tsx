import { useState } from 'react';
import { Lock, Mail, ArrowRight, Warehouse } from 'lucide-react';
import { Input } from '../../../shared/components/ui/Input/Input';
import { useAuth } from '../hooks/useAuth';
import { ButtonLoader } from '../../../shared/components/LoadingSpinner/LoadingSpinner';

export const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);

  const { handleLogin, isLoading, errors } = useAuth();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoading) {
      handleLogin({ email, password, remember });
    }
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      {/* Header compacto */}
      <div className="mb-6 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-gray-900 to-black rounded-xl shadow-lg mb-3 border border-gray-800">
          <Warehouse size={22} className="text-white" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          Iniciar Sesión
        </h2>
        <div className="h-0.5 w-16 mx-auto bg-gradient-to-r from-gray-900 via-gray-600 to-gray-900 rounded-full mb-2" />
        <p className="text-gray-600 text-xs">
          Accede a tu sistema de inventario
        </p>
      </div>

      {/* Form compacto */}
      <form onSubmit={onSubmit} className="space-y-4">
        {/* Email */}
        <div className="space-y-1.5">
          <label htmlFor="email" className="block text-xs font-semibold text-gray-900 uppercase tracking-wide">
            Correo Electrónico
          </label>
          <Input
            id="email"
            type="email"
            placeholder="tu@empresa.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={<Mail size={16} className="text-gray-600" />}
            iconPosition="left"
            error={errors.email}
            required
            disabled={isLoading}
            className="border border-gray-300 focus:border-gray-800 focus:ring-1 focus:ring-gray-200 transition-all duration-200 bg-white text-sm py-2"
          />
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <label htmlFor="password" className="block text-xs font-semibold text-gray-900 uppercase tracking-wide">
            Contraseña
          </label>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            icon={<Lock size={16} className="text-gray-600" />}
            iconPosition="left"
            error={errors.password}
            required
            disabled={isLoading}
            className="border border-gray-300 focus:border-gray-800 focus:ring-1 focus:ring-gray-200 transition-all duration-200 bg-white text-sm py-2"
          />
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-1.5 cursor-pointer group">
            <input
              id="remember"
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="w-3.5 h-3.5 rounded border border-gray-400 text-gray-900 focus:ring-1 focus:ring-gray-300 transition-all cursor-pointer"
              disabled={isLoading}
            />
            <span className="text-gray-600 group-hover:text-gray-900 transition-colors font-medium">
              Recordar
            </span>
          </label>

          <a
            href="#"
            className="text-gray-600 hover:text-gray-900 font-semibold transition-colors border-b border-transparent hover:border-gray-900"
          >
            ¿Olvidaste contraseña?
          </a>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className={`
            w-full group mt-4 shadow-lg transition-all duration-300 border border-gray-800 py-2.5 rounded-lg
            flex items-center justify-center
            ${isLoading
              ? 'bg-gradient-to-r from-gray-900 to-black cursor-wait'
              : 'bg-gradient-to-r from-gray-900 to-black hover:from-black hover:to-gray-900 hover:shadow-xl'
            }
          `}
        >
          {isLoading ? (
            <ButtonLoader icon="forklift" color="purple" />
          ) : (
            <span className="flex items-center text-white">
              <span className="font-semibold text-sm">Ingresar</span>
              <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-0.5" />
            </span>
          )}
        </button>
      </form>

      {/* Footer compacto */}
      <div className="mt-6 pt-4 border-t border-gray-200 text-center">
        <p className="text-xs text-gray-500">
          ¿No tienes cuenta?{' '}
          <a href="#" className="text-gray-900 hover:text-black font-semibold transition-colors">
            Solicita acceso
          </a>
        </p>
      </div>
    </div>
  );
};