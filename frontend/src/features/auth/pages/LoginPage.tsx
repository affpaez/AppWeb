import { LoginForm } from '../components/LoginForm';
import { LoginIllustration } from '../components/LoginIllustration';
import { useState } from 'react';
import { Palette, Sun, Moon, Droplets, Sparkles } from 'lucide-react';

type BackgroundStyle = {
  name: string;
  class: string;
  icon: React.ReactNode;
  color: string;
};

const backgroundStyles: BackgroundStyle[] = [
  {
    name: 'Verde Original',
    class: 'bg-cerrajeria-green-light',
    icon: <Sparkles size={16} />,
    color: 'bg-green-500'
  },
  {
    name: 'Gradiente Azul',
    class: 'bg-gradient-to-br from-slate-100 via-blue-50 to-slate-50',
    icon: <Droplets size={16} />,
    color: 'bg-blue-500'
  },
  {
    name: 'Blanco Puro',
    class: 'bg-white',
    icon: <Sun size={16} />,
    color: 'bg-gray-300'
  },
  {
    name: 'Gris Claro',
    class: 'bg-gray-100',
    icon: <Sun size={16} />,
    color: 'bg-gray-400'
  },
  {
    name: 'Oscuro Elegante',
    class: 'bg-gradient-to-br from-gray-900 to-slate-800',
    icon: <Moon size={16} />,
    color: 'bg-gray-700'
  },
  {
    name: 'Gradiente Morado',
    class: 'bg-gradient-to-br from-purple-50 to-blue-100',
    icon: <Palette size={16} />,
    color: 'bg-purple-500'
  },
  {
    name: 'Gradiente Verde',
    class: 'bg-gradient-to-br from-emerald-50 to-green-100',
    icon: <Palette size={16} />,
    color: 'bg-green-400'
  },
  {
    name: 'Gradiente Naranja',
    class: 'bg-gradient-to-br from-orange-50 to-amber-100',
    icon: <Palette size={16} />,
    color: 'bg-orange-500'
  }
];

// Componente para imágenes de cajas ENORMES en el pie de página
const AnimatedFooterBoxes = () => {
  return (
    <>
      {/* CAJA IZQUIERDA - ENORME */}
      <div className="fixed bottom-0 left-0 z-20 pointer-events-none">
        <div className="relative">
          <img 
            src="/images/caja.png" 
            alt="Caja enorme izquierda"
            className="w-64 h-64 object-contain opacity-60 drop-shadow-2xl animate-[float_4s_ease-in-out_infinite]"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          {/* Efecto de resplandor */}
          <div className="absolute inset-0 bg-blue-400/20 rounded-lg blur-2xl opacity-30 animate-pulse" />
        </div>
      </div>

      {/* CAJA DERECHA - ENORME */}
      <div className="fixed bottom-0 right-0 z-20 pointer-events-none">
        <div className="relative">
          <img 
            src="/images/caja-de-carton.png" 
            alt="Caja de cartón enorme derecha"
            className="w-72 h-72 object-contain opacity-60 drop-shadow-2xl animate-[float_5s_ease-in-out_infinite_1s]"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          {/* Efecto de resplandor */}
          <div className="absolute inset-0 bg-amber-400/20 rounded-lg blur-2xl opacity-30 animate-pulse delay-1000" />
        </div>
      </div>

      {/* Caja central - Grande pero no tan enorme */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-20 pointer-events-none">
        <div className="relative">
          <img 
            src="/images/caja.png" 
            alt="Caja central"
            className="w-32 h-32 object-contain opacity-70 drop-shadow-xl animate-[pulse_3s_ease-in-out_infinite]"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          {/* Anillo de efecto */}
          <div className="absolute inset-0 border-4 border-blue-400/40 rounded-lg scale-125 opacity-60" />
        </div>
      </div>

      {/* Cajas medias laterales - Grandes */}
      <div className="fixed bottom-16 left-32 z-20 opacity-50 pointer-events-none">
        <img 
          src="/images/caja-de-carton.png" 
          alt="Caja media izquierda"
          className="w-40 h-40 object-contain animate-[float_6s_ease-in-out_infinite]"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>

      <div className="fixed bottom-20 right-40 z-20 opacity-50 pointer-events-none">
        <img 
          src="/images/caja.png" 
          alt="Caja media derecha"
          className="w-36 h-36 object-contain animate-[float_7s_ease-in-out_infinite]"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>

      {/* Cajas pequeñas decorativas */}
      <div className="fixed bottom-40 left-48 z-20 opacity-40 pointer-events-none">
        <img 
          src="/images/caja.png" 
          alt="Caja pequeña izquierda"
          className="w-24 h-24 object-contain animate-[float_8s_ease-in-out_infinite]"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>

      <div className="fixed bottom-32 right-56 z-20 opacity-40 pointer-events-none">
        <img 
          src="/images/caja-de-carton.png" 
          alt="Caja pequeña derecha"
          className="w-28 h-28 object-contain animate-[float_9s_ease-in-out_infinite]"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>

      {/* Cajas adicionales muy pequeñas para profundidad */}
      <div className="fixed bottom-24 left-20 z-20 opacity-30 pointer-events-none">
        <img 
          src="/images/caja.png" 
          alt="Caja adicional 1"
          className="w-16 h-16 object-contain animate-[float_10s_ease-in-out_infinite]"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>

      <div className="fixed bottom-48 right-24 z-20 opacity-30 pointer-events-none">
        <img 
          src="/images/caja-de-carton.png" 
          alt="Caja adicional 2"
          className="w-20 h-20 object-contain animate-[float_11s_ease-in-out_infinite]"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>
    </>
  );
};

export const LoginPage = () => {
  const [currentBackground, setCurrentBackground] = useState(0);
  const [showColorPicker, setShowColorPicker] = useState(false);

  const selectedBackground = backgroundStyles[currentBackground];

  return (
    <div className={`h-screen w-full overflow-hidden transition-all duration-500 ${selectedBackground.class} flex items-center justify-center p-4 relative`}>
      
      {/* Imágenes de cajas ENORMES en el pie de página */}
      <AnimatedFooterBoxes />

      {/* Header con selector de colores */}
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={() => setShowColorPicker(!showColorPicker)}
          className="flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-2xl border border-gray-200 hover:shadow-2xl transition-all duration-300 group"
        >
          <Palette size={18} className="text-gray-700 group-hover:text-gray-900" />
          <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
            Cambiar fondo
          </span>
        </button>

        {/* Selector de colores */}
        {showColorPicker && (
          <div className="absolute top-12 right-0 bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-200 p-4 min-w-64 z-50">
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-200">
              <Palette size={16} className="text-gray-600" />
              <span className="text-sm font-semibold text-gray-700">Estilos de fondo</span>
            </div>
            
            <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto">
              {backgroundStyles.map((style, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentBackground(index);
                    setShowColorPicker(false);
                  }}
                  className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all duration-300 ${
                    currentBackground === index 
                      ? 'border-blue-500 bg-blue-50 shadow-md' 
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className={`w-4 h-4 rounded-full ${style.color} shadow-sm`} />
                  <div className="flex-1 text-left">
                    <span className="text-xs font-medium text-gray-700 block">
                      {style.name}
                    </span>
                  </div>
                  <div className="text-gray-500">
                    {style.icon}
                  </div>
                </button>
              ))}
            </div>

            {/* Indicador actual */}
            <div className="mt-3 pt-3 border-t border-gray-200">
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <div className={`w-3 h-3 rounded-full ${selectedBackground.color}`} />
                <span>Actual: {selectedBackground.name}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Contenido principal del login - CUADRO CENTRADO con más elevación */}
      <div className="w-full max-w-6xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden border border-gray-200 bg-white/5 backdrop-blur-sm z-30">
        <div className="flex flex-col lg:flex-row h-full max-h-[90vh]">
          {/* Left Side - Illustration */}
          <div className="hidden lg:block lg:w-1/2">
            <LoginIllustration />
          </div>

          {/* Right Side - Login Form */}
          <div className="w-full lg:w-1/2 p-6 sm:p-8 lg:p-10 xl:p-12 flex flex-col justify-center bg-white overflow-y-auto">
            <LoginForm />
          </div>
        </div>
      </div>

      {/* Footer informativo - Movido mucho más arriba */}
      <div className="hidden lg:block fixed top-20 left-1/2 transform -translate-x-1/2 bg-black/80 text-white rounded-full px-4 py-2 text-xs backdrop-blur-sm z-40">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${selectedBackground.color}`} />
          <span>Fondo: {selectedBackground.name}</span>
        </div>
      </div>
    </div>
  );
};