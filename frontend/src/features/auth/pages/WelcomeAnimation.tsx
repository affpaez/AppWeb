import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, CheckCircle, ArrowRight } from 'lucide-react';

interface ConveyorBoxProps {
  delay: number;
  image: string;
  speed?: number;
}

interface Zone {
  active: boolean;
  boxes: string[];
}

const ConveyorBox = ({ delay, image, speed = 15 }: ConveyorBoxProps) => (
  <div 
    className="absolute left-0 animate-conveyor"
    style={{ 
      animationDelay: `${delay}s`,
      animationDuration: `${speed}s`,
      top: '50%',
      transform: 'translateY(-50%)'
    }}
  >
    <img 
      src={image} 
      alt="Box"
      className="w-20 h-20 object-contain"
      style={{ filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.2))' }}
    />
  </div>
);

// Cajas estáticas de fondo - menos borrosas
const BackgroundBox = ({ image, position }: { image: string; position: { top?: string; bottom?: string; left?: string; right?: string } }) => (
  <div 
    className="absolute opacity-20"
    style={position}
  >
    <img 
      src={image} 
      alt="Background box"
      className="w-32 h-32 object-contain"
      style={{ filter: 'blur(0.5px)' }}
    />
  </div>
);

export const WelcomeAnimation = () => {
  const navigate = useNavigate(); // Hook para navegación
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);
  const [totalBoxes, setTotalBoxes] = useState(0);
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [zones, setZones] = useState<Zone[]>([
    { active: false, boxes: [] },
    { active: false, boxes: [] },
    { active: false, boxes: [] },
    { active: false, boxes: [] },
    { active: false, boxes: [] },
    { active: false, boxes: [] },
  ]);

  // Todas las cajas disponibles
  const allBoxes = [
    '/images/box1.png',
    '/images/box2.png',
    '/images/box3.png',
    '/images/box4.png',
    '/images/box5.png',
    '/images/box6.png',
  ];

  // Cajas para las cintas transportadoras
  const beltBoxes = [
    '/images/box1.png',
    '/images/box2.png',
    '/images/box3.png',
    '/images/box4.png',
    '/images/box5.png',
    '/images/box6.png',
  ];

  // Cajas decorativas de fondo
  const decorativeBoxes = [
    '/images/caja.png',
    '/images/caja-de-carton.png',
  ];

  // Función para manejar el clic del botón - Redirige a login
  const handleAccessClick = () => {
    navigate('/login');
  };

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          setLoadingComplete(true);
          return 100;
        }
        return prev + 0.8;
      });
    }, 60);

    const boxCounter = setInterval(() => {
      setTotalBoxes(prev => {
        if (prev >= 486) {
          clearInterval(boxCounter);
          return 486;
        }
        return prev + 6;
      });
    }, 100);

    // Llenar zonas con diferentes cajas
    const zoneTimers = [
      setTimeout(() => {
        setZones(prev => prev.map((z, i) => 
          i === 0 ? { active: true, boxes: [allBoxes[0], allBoxes[1]] } : z
        ));
        setPhase(1);
      }, 1500),
      setTimeout(() => {
        setZones(prev => prev.map((z, i) => 
          i === 1 ? { active: true, boxes: [allBoxes[2], allBoxes[3], allBoxes[4]] } : z
        ));
        setPhase(2);
      }, 2500),
      setTimeout(() => {
        setZones(prev => prev.map((z, i) => 
          i === 2 ? { active: true, boxes: [allBoxes[5], allBoxes[0]] } : z
        ));
        setPhase(3);
      }, 3500),
      setTimeout(() => {
        setZones(prev => prev.map((z, i) => 
          i === 3 ? { active: true, boxes: [allBoxes[1], allBoxes[2], allBoxes[3]] } : z
        ));
        setPhase(4);
      }, 4500),
      setTimeout(() => {
        setZones(prev => prev.map((z, i) => 
          i === 4 ? { active: true, boxes: [allBoxes[4], allBoxes[5]] } : z
        ));
        setPhase(5);
      }, 5500),
      setTimeout(() => {
        setZones(prev => prev.map((z, i) => 
          i === 5 ? { active: true, boxes: [allBoxes[0], allBoxes[3], allBoxes[5], allBoxes[1]] } : z
        ));
        setPhase(6);
      }, 6500),
    ];

    return () => {
      clearInterval(progressTimer);
      clearInterval(boxCounter);
      zoneTimers.forEach(t => clearTimeout(t));
    };
  }, []);

  return (
    <div className="h-screen w-full bg-gradient-to-br from-slate-100 via-white to-slate-50 relative overflow-hidden flex items-center justify-center">
      
      {/* Cajas grandes estáticas en el fondo - menos borrosas */}
      <BackgroundBox image={decorativeBoxes[0]} position={{ top: '5%', left: '5%' }} />
      <BackgroundBox image={decorativeBoxes[1]} position={{ top: '10%', right: '8%' }} />
      <BackgroundBox image={decorativeBoxes[0]} position={{ bottom: '8%', left: '10%' }} />
      <BackgroundBox image={decorativeBoxes[1]} position={{ bottom: '5%', right: '5%' }} />
      <BackgroundBox image={decorativeBoxes[0]} position={{ top: '50%', left: '2%' }} />
      <BackgroundBox image={decorativeBoxes[1]} position={{ top: '50%', right: '2%' }} />
      
      {/* Content */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-4 max-w-7xl mx-auto">
        
        {/* Header con contador */}
        <div className="mb-6 text-center">
          <div className="inline-block bg-white rounded-xl shadow-lg px-6 py-3 border-2 border-slate-200 mb-3">
            <div className="flex items-center gap-3">
              <Package className="w-6 h-6 text-blue-500" />
              <div>
                <div className="text-2xl font-bold text-slate-800">{totalBoxes}</div>
                <div className="text-xs text-slate-500 uppercase tracking-wider">Cajas Procesadas</div>
              </div>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-slate-800 mb-1">
            ALMACEN PERSONAL
          </h1>
          <p className="text-slate-500">Sistema Inteligente de Almacenamiento</p>
        </div>

        {/* Main Warehouse */}
        <div className="w-full flex-1 flex flex-col">
          
          {/* Warehouse Container */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-4 border-2 border-slate-200 h-full flex flex-col">
            
            {/* Conveyor Belt - Top (Entrada) */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs text-slate-600 font-bold flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  ENTRADA
                </div>
              </div>
              <div className="relative h-20 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 rounded-lg overflow-hidden border-2 border-slate-300 shadow-inner">
                {beltBoxes.map((box, idx) => (
                  <ConveyorBox 
                    key={`top-${idx}`}
                    image={box} 
                    delay={idx * 2} 
                    speed={10 + idx % 3} 
                  />
                ))}
              </div>
            </div>

            {/* Storage Zones - 2 filas */}
            <div className="grid grid-cols-3 gap-3 mb-4 flex-1">
              {zones.map((zone, idx) => (
                <div key={idx} className="relative flex flex-col">
                  <div className="text-center mb-1">
                    <span className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                      ZONA {String.fromCharCode(65 + idx)}
                    </span>
                  </div>
                  
                  <div 
                    className={`
                      relative flex-1 rounded-lg border-2 transition-all duration-700
                      ${zone.active 
                        ? 'bg-gradient-to-br from-emerald-50 to-blue-50 border-emerald-400 shadow-lg' 
                        : 'bg-slate-50 border-slate-200'
                      }
                      flex flex-col items-center justify-center p-2
                    `}
                  >
                    {zone.active && (
                      <>
                        <div className="flex flex-wrap justify-center gap-1">
                          {zone.boxes.map((box, boxIdx) => (
                            <div
                              key={boxIdx}
                              className="animate-stack-drop"
                              style={{ animationDelay: `${boxIdx * 0.2}s` }}
                            >
                              <img 
                                src={box}
                                alt="Box"
                                className="w-10 h-10 object-contain"
                                style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.15))' }}
                              />
                            </div>
                          ))}
                        </div>
                        
                        <div className="absolute top-2 right-2">
                          <div className="bg-emerald-500 rounded-full p-0.5 shadow-md">
                            <CheckCircle className="w-4 h-4 text-white" />
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                  
                  {zone.active && (
                    <div className="text-center mt-1">
                      <span className="inline-flex items-center gap-1 bg-slate-700 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                        <Package className="w-3 h-3" />
                        {zone.boxes.length}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Conveyor Belt - Bottom (Salida) */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs text-slate-600 font-bold flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                  SALIDA
                </div>
              </div>
              <div className="relative h-20 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 rounded-lg overflow-hidden border-2 border-slate-300 shadow-inner">
                {beltBoxes.slice(0, 4).map((box, idx) => (
                  <ConveyorBox 
                    key={`bottom-${idx}`}
                    image={box} 
                    delay={idx * 2.5 + 1} 
                    speed={12 + idx % 2} 
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Progress Section - Solo se muestra mientras carga */}
        {!loadingComplete && (
          <div className="w-full mt-4 animate-fade-in-up">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-4 border-2 border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-700 font-bold">
                  {phase === 0 && '🔄 Iniciando...'}
                  {phase >= 1 && phase < 6 && `📦 Zona ${phase}/6`}
                  {phase === 6 && '✅ Sistema operativo'}
                </span>
                <span className="text-lg font-bold text-blue-600">{Math.round(progress)}%</span>
              </div>
              
              <div className="relative h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200 shadow-inner">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 via-emerald-500 to-blue-600 transition-all duration-500 relative"
                  style={{ width: `${progress}%` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Button - Se muestra cuando la carga está completa */}
        {loadingComplete && (
          <div className="mt-4 animate-fade-in-up">
            <button 
              onClick={handleAccessClick}
              className="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 shadow-xl flex items-center gap-3 cursor-pointer"
            >
              <Package className="w-6 h-6 group-hover:animate-bounce" />
              Acceder al Sistema
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes conveyor {
          0% { left: -100px; opacity: 0; }
          5% { opacity: 1; }
          95% { opacity: 1; }
          100% { left: calc(100% + 100px); opacity: 0; }
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(20px, -20px) rotate(5deg); }
          50% { transform: translate(-15px, -40px) rotate(-5deg); }
          75% { transform: translate(-20px, -20px) rotate(3deg); }
        }

        @keyframes stack-drop {
          0% { transform: translateY(-40px) scale(0.5); opacity: 0; }
          60% { transform: translateY(5px) scale(1.05); }
          100% { transform: translateY(0) scale(1); opacity: 1; }
        }

        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .animate-conveyor { 
          animation: conveyor linear infinite; 
        }

        .animate-float {
          animation: float ease-in-out infinite;
        }
        
        .animate-stack-drop { 
          animation: stack-drop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; 
        }
        
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        
        .animate-fade-in-up { 
          animation: fade-in-up 1s ease-out; 
        }
      `}</style>
    </div>
  );
};