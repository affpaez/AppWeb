// src/features/dashboard/components/MiniStatCard.tsx
import { TrendingUp, TrendingDown } from 'lucide-react';
import type { MiniStatCardProps } from '../types/types';

export const MiniStatCard = ({
  label,
  value,
  icon: Icon,
  subtitle,
  color,
  trend,
  isAlert = false,
}: MiniStatCardProps) => {
  const colorConfig = {
    red: {
      gradient: 'from-red-50 to-rose-50',
      border: 'border-red-200 hover:border-red-300',
      icon: 'text-red-600',
      value: 'text-red-600',
      subtitle: 'text-red-700',
      trendPositive: 'text-red-600',
      trendNegative: 'text-red-600',
      bar: 'from-red-500 to-red-600',
      shadow: 'shadow-red-100',
    },
    green: {
      gradient: 'from-emerald-50 to-green-50',
      border: 'border-emerald-200 hover:border-emerald-300',
      icon: 'text-emerald-600',
      value: 'text-emerald-600',
      subtitle: 'text-emerald-700',
      trendPositive: 'text-emerald-600',
      trendNegative: 'text-rose-600',
      bar: 'from-emerald-500 to-green-600',
      shadow: 'shadow-emerald-100',
    },
    blue: {
      gradient: 'from-blue-50 to-indigo-50',
      border: 'border-blue-200 hover:border-blue-300',
      icon: 'text-blue-600',
      value: 'text-blue-600',
      subtitle: 'text-blue-700',
      trendPositive: 'text-blue-600',
      trendNegative: 'text-rose-600',
      bar: 'from-blue-500 to-indigo-600',
      shadow: 'shadow-blue-100',
    },
    purple: {
      gradient: 'from-purple-50 to-violet-50',
      border: 'border-purple-200 hover:border-purple-300',
      icon: 'text-purple-600',
      value: 'text-purple-600',
      subtitle: 'text-purple-700',
      trendPositive: 'text-purple-600',
      trendNegative: 'text-rose-600',
      bar: 'from-purple-500 to-violet-600',
      shadow: 'shadow-purple-100',
    },
  };

  const config = colorConfig[color];
  const hasValue = value !== 0 && value !== '0';
  const isPositiveTrend = trend ? trend.isPositive : true;

  return (
    <div
      className={`relative flex-1 min-w-[140px] rounded-xl p-4 transition-all duration-300 border-2 ${
        hasValue 
          ? `${config.gradient} ${config.border} ${config.shadow} hover:shadow-lg transform hover:-translate-y-1` 
          : 'bg-white border-gray-200'
      } group cursor-pointer overflow-hidden`}
    >
      {/* Barra lateral para alertas */}
      {isAlert && hasValue && (
        <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${config.bar} rounded-l-xl`}></div>
      )}
      
      <div className="flex items-start justify-between">
        <div className="flex-1">
          {/* Header con icono y label */}
          <div className="flex items-center gap-2 mb-2">
            <div className={`p-1.5 rounded-lg bg-white shadow-sm ${isAlert ? 'animate-pulse' : ''}`}>
              <Icon
                size={16}
                className={hasValue ? config.icon : 'text-gray-400'}
              />
            </div>
            <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
              {label}
            </p>
          </div>
          
          {/* Valor principal */}
          <p
            className={`text-2xl font-black mb-1 ${
              hasValue ? config.value : 'text-gray-400'
            }`}
          >
            {value}
          </p>
          
          {/* Subtítulo y trend */}
          <div className="flex items-center gap-2">
            {subtitle && (
              <p
                className={`text-xs font-medium ${
                  hasValue ? config.subtitle : 'text-gray-500'
                }`}
              >
                {subtitle}
              </p>
            )}
            
            {trend && (
              <div className={`flex items-center gap-1 text-xs font-bold ${
                isPositiveTrend ? config.trendPositive : config.trendNegative
              }`}>
                {isPositiveTrend ? (
                  <TrendingUp size={12} />
                ) : (
                  <TrendingDown size={12} />
                )}
                {trend.value}%
              </div>
            )}
          </div>
        </div>
        
        {/* Efecto de hover */}
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className={`w-2 h-8 bg-gradient-to-b ${config.bar} rounded-full`}></div>
        </div>
      </div>
    </div>
  );
};