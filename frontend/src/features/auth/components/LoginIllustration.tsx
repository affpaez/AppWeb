import { Package, Warehouse, Box, Users, BarChart3, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

export const LoginIllustration: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  return (
    <motion.div 
      className="h-full flex flex-col justify-center items-center relative overflow-hidden bg-gradient-to-br from-gray-900 to-black p-8"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Header/Branding */}
      <motion.div 
        className="absolute top-6 left-6 flex items-center gap-3 z-10"
        variants={itemVariants}
      >
        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
          <Warehouse size={20} className="text-black" />
        </div>
        <span className="text-white font-bold text-xl">StockFlow</span>
      </motion.div>

      {/* Contenido principal centrado */}
      <div className="text-center w-full max-w-md space-y-6 z-10 mt-16">
        
        {/* Título principal */}
        <motion.div variants={itemVariants} className="space-y-4">
          <h1 className="text-4xl font-bold text-white">
            Inventory Management
          </h1>
          <div className="h-1 w-20 mx-auto bg-white" />
          <p className="text-gray-400 text-base">
            Streamline your warehouse operations
          </p>
        </motion.div>

        {/* Imagen central */}
        <motion.div 
          className="relative h-32 flex items-center justify-center my-8"
          variants={itemVariants}
        >
          <img 
            src="/images/icon.png" 
            alt="StockFlow Icon" 
            className="w-24 h-24 object-contain brightness-0 invert"
          />
        </motion.div>

        {/* Features */}
        <motion.div 
          className="grid grid-cols-2 gap-4"
          variants={containerVariants}
        >
          {[
            { icon: Users, text: 'Team Collaboration' },
            { icon: BarChart3, text: 'Real-time Analytics' },
            { icon: Shield, text: 'Secure Data' },
            { icon: Package, text: 'Product Tracking' }
          ].map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                className="flex items-center gap-2 text-left"
                variants={itemVariants}
              >
                <motion.div 
                  className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0"
                  whileHover={{ 
                    scale: 1.1, 
                    backgroundColor: "rgba(255,255,255,0.2)",
                    transition: { type: "spring", stiffness: 400 }
                  }}
                >
                  <Icon size={16} className="text-white" />
                </motion.div>
                <span className="text-gray-300 text-xs">{feature.text}</span>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Footer de la sección */}
        <motion.div
          className="flex items-center justify-center gap-4 text-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <div className="flex items-center gap-2">
            <motion.div 
              className="w-2 h-2 bg-green-500 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-gray-400">Live System</span>
          </div>
          <div className="w-1 h-1 bg-gray-600 rounded-full" />
          <span className="text-gray-400">500+ Products</span>
        </motion.div>
      </div>

      {/* Elementos decorativos grandes */}
      <motion.div
        className="absolute bottom-6 left-6 opacity-10"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <Box size={80} className="text-white" />
      </motion.div>

      <motion.div
        className="absolute top-6 right-6 opacity-10"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 1.5, delay: 0.8 }}
      >
        <Package size={60} className="text-white" />
      </motion.div>
    </motion.div>
  );
};