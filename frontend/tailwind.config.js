/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ========================================
        // COLORES ANTIGUOS (Mantener para compatibilidad)
        // ========================================
        'cerrajeria-brown': {
          primary: '#8B4513',
          light: '#A0522D',
          dark: '#654321',
        },
        'cerrajeria-beige': {
          DEFAULT: '#F5E6D3',
          light: '#FAF0E6',
        },
        
        // ========================================
        // NUEVO TEMA MODERNO - Azul Profesional
        // ========================================
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',  // Principal - Azul vibrante
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
        },
        
        // Colores de acento (naranja energético)
        accent: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',  // Principal
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        
        // Colores de estado
        success: {
          50: '#f0fdf4',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
        },
        warning: {
          50: '#fffbeb',
          500: '#f59e0b',
          600: '#d97706',
        },
        danger: {
          50: '#fef2f2',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
        },
        
        // ========================================
        // ALTERNATIVA: Verde Menta (Descomenta si prefieres)
        // ========================================
        // primary: {
        //   500: '#10b981',  // Verde menta
        //   600: '#059669',
        //   700: '#047857',
        // },
        // accent: {
        //   500: '#8b5cf6',  // Púrpura
        // },
        
        // ========================================
        // ALTERNATIVA: Morado Moderno (Descomenta si prefieres)
        // ========================================
        // primary: {
        //   500: '#8b5cf6',  // Morado
        //   600: '#7c3aed',
        //   700: '#6d28d9',
        // },
        // accent: {
        //   500: '#ec4899',  // Rosa
        // },
        
        // Backgrounds
        'bg-main': '#f8fafc',
        'bg-dark': '#0f172a',
        'bg-card': '#ffffff',
        
        // Text
        'text-main': '#334155',
        'text-light': '#64748b',
        'text-dark': '#0f172a',
      },
      
      // Sombras modernas
      boxShadow: {
        'soft': '0 2px 8px 0 rgb(0 0 0 / 0.08)',
        'card': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        'card-hover': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
        'glow': '0 0 20px rgb(59 130 246 / 0.5)',
      },
      
      // Animaciones suaves
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      
      // Bordes redondeados
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
    },
  },
  plugins: [],
}