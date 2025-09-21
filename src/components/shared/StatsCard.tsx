import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: 'blue' | 'red' | 'green' | 'yellow' | 'purple';
  trend?: string;
}

function StatsCard({ title, value, icon: Icon, color, trend }: StatsCardProps) {
  const colorMap = {
    blue: 'text-blue-400 bg-blue-900 bg-opacity-20 border-blue-500',
    red: 'text-red-400 bg-red-900 bg-opacity-20 border-red-500',
    green: 'text-green-400 bg-green-900 bg-opacity-20 border-green-500',
    yellow: 'text-yellow-400 bg-yellow-900 bg-opacity-20 border-yellow-500',
    purple: 'text-purple-400 bg-purple-900 bg-opacity-20 border-purple-500'
  };

  return (
    <div className={`rounded-lg p-6 border ${colorMap[color]}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-400 mb-1">{title}</p>
          <p className="text-2xl font-bold text-white">{value}</p>
          {trend && (
            <p className={`text-sm mt-1 ${color === 'red' ? 'text-red-300' : 'text-gray-400'}`}>
              {trend}
            </p>
          )}
        </div>
        <Icon className={`h-8 w-8 ${colorMap[color].split(' ')[0]}`} />
      </div>
    </div>
  );
}

export default StatsCard;