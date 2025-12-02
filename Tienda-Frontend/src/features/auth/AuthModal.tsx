import { useState } from 'react';
import { X } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (token: string, email: string, name: string) => void;
}

export const AuthModal = ({ isOpen, onClose, onLoginSuccess }: AuthModalProps) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const validatePassword = (pass: string): string | null => {
    if (pass.length < 8) {
      return 'La contraseña debe tener al menos 8 caracteres';
    }
    if (!/[a-z]/.test(pass)) {
      return 'La contraseña debe contener al menos una minúscula';
    }
    if (!/[A-Z]/.test(pass)) {
      return 'La contraseña debe contener al menos una mayúscula';
    }
    if (!/[0-9]/.test(pass)) {
      return 'La contraseña debe contener al menos un número';
    }
    return null;
  };

  const validateName = (name: string): string | null => {
    if (name.length < 3) {
      return 'El nombre debe tener al menos 3 caracteres';
    }
    if (name.length > 100) {
      return 'El nombre no puede exceder 100 caracteres';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Validaciones antes de enviar
    if (!isLogin) {
      const nameError = validateName(name);
      if (nameError) {
        setError(nameError);
        setIsLoading(false);
        return;
      }

      const passwordError = validatePassword(password);
      if (passwordError) {
        setError(passwordError);
        setIsLoading(false);
        return;
      }
    }

    try {
      if (isLogin) {
        // Login
        const response = await fetch('http://localhost:3000/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          const errorMessage = errorData.message;
          if (Array.isArray(errorMessage)) {
            throw new Error(errorMessage.join(', '));
          }
          throw new Error(errorMessage || 'Credenciales inválidas');
        }

        const data = await response.json();
        
        // Obtener el nombre del usuario consultando directamente la tabla usuarios
        // Ya que el JWT no incluye el campo 'name'
        const usersResponse = await fetch(`http://localhost:3000/usuarios?email=${encodeURIComponent(email)}`, {
          method: 'GET',
          headers: { 
            'Authorization': `Bearer ${data.access_token}`
          },
        });
        
        let userName = email; // Fallback al email
        if (usersResponse.ok) {
          const usersData = await usersResponse.json();
          console.log('📋 Datos de usuarios:', usersData);
          // Si es un array, buscar el usuario por email
          if (Array.isArray(usersData)) {
            const user = usersData.find((u: any) => u.email === email);
            if (user && user.name) {
              userName = user.name;
            }
          } else if (usersData.name) {
            userName = usersData.name;
          }
        }
        
        onLoginSuccess(data.access_token, email, userName);
      } else {
        // Register
        const registerResponse = await fetch('http://localhost:3000/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            name: name,  // Backend espera 'name', no 'nombre'
            email, 
            password 
          }),
        });

        if (!registerResponse.ok) {
          const errorData = await registerResponse.json();
          // Extraer mensaje de error en español del backend
          const errorMessage = errorData.message;
          if (Array.isArray(errorMessage)) {
            throw new Error(errorMessage.join(', '));
          }
          throw new Error(errorMessage || 'Error al crear la cuenta');
        }

        // Después de registrar, hacer login automático
        const loginResponse = await fetch('http://localhost:3000/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });

        if (!loginResponse.ok) {
          throw new Error('Cuenta creada, pero hubo un error al iniciar sesión. Intenta iniciar sesión manualmente.');
        }

        const loginData = await loginResponse.json();
        
        // Obtener el nombre del usuario después del registro
        const usersResponse = await fetch(`http://localhost:3000/usuarios?email=${encodeURIComponent(email)}`, {
          method: 'GET',
          headers: { 
            'Authorization': `Bearer ${loginData.access_token}`
          },
        });
        
        let userName = name; // Usar el nombre del formulario como fallback
        if (usersResponse.ok) {
          const usersData = await usersResponse.json();
          console.log('📋 Datos de usuarios después de registro:', usersData);
          if (Array.isArray(usersData)) {
            const user = usersData.find((u: any) => u.email === email);
            if (user && user.name) {
              userName = user.name;
            }
          } else if (usersData.name) {
            userName = usersData.name;
          }
        }
        
        onLoginSuccess(loginData.access_token, email, userName);
      }
    } catch (err: any) {
      setError(err.message || 'Error en la autenticación');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">
            {isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre completo
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required={!isLogin}
                minLength={3}
                maxLength={100}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8a7e66] focus:border-transparent outline-none"
                placeholder="Tu nombre completo"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8a7e66] focus:border-transparent outline-none"
              placeholder="tu@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8a7e66] focus:border-transparent outline-none"
              placeholder="••••••••"
            />
            {!isLogin && (
              <p className="text-xs text-gray-500 mt-1">
                Mínimo 8 caracteres, con mayúscula, minúscula y número
              </p>
            )}
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#8a7e66] hover:bg-[#a79b83] text-white py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Procesando...' : isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}
          </button>

          <div className="text-center">
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError(null);
              }}
              className="text-[#8a7e66] hover:text-[#a79b83] font-medium text-sm transition-colors"
            >
              {isLogin ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
