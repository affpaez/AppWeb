import { Forklift, Package, Truck } from 'lucide-react';
import { motion } from 'framer-motion';

interface ButtonLoaderProps {
  icon?: 'forklift' | 'package' | 'truck';
  color?: 'white' | 'emerald' | 'blue' | 'purple' | 'brown';
}

interface LoadingSpinnerProps {
  color?: 'blue' | 'green' | 'emerald' | 'purple' | 'brown';
}

export const ButtonLoader: React.FC<ButtonLoaderProps> = ({ 
  icon = 'forklift',
  color = 'white'
}) => {
  const icons = {
    forklift: Forklift,
    package: Package,
    truck: Truck
  };

  const barColors = {
    white: 'bg-white/80',
    emerald: 'bg-emerald-400',
    blue: 'bg-blue-400',
    purple: 'bg-purple-400',
    brown: 'bg-amber-700'
  };

  const iconColors = {
    white: 'text-white',
    emerald: 'text-emerald-400',
    blue: 'text-blue-400',
    purple: 'text-purple-400',
    brown: 'text-amber-600' // Corregido: era "browm"
  };

  const IconComponent = icons[icon];

  return (
    <div className="relative w-full h-8 flex items-center px-8">
      <div className="absolute left-8 right-8 h-1.5 bg-white/20 rounded-full">
        <motion.div
          className={`h-full ${barColors[color]} rounded-full relative`}
          initial={{ width: '0%' }}
          animate={{ width: '90%' }}
          transition={{
            duration: 1.5,
            ease: "easeOut"
          }}
        >
          <div className="absolute -right-6 top-1/2 -translate-y-1/2">
            <IconComponent 
              size={20} 
              className={iconColors[color]}
              strokeWidth={2.5}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};