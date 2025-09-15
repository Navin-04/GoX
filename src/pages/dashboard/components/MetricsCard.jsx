import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsCard = ({ title, value, change, changeType, icon, color = 'primary' }) => {
  const getColorClasses = (colorType) => {
    const colors = {
      primary: 'from-primary/20 to-primary/5 border-primary/20 text-primary',
      secondary: 'from-secondary/20 to-secondary/5 border-secondary/20 text-secondary',
      accent: 'from-accent/20 to-accent/5 border-accent/20 text-accent',
      success: 'from-success/20 to-success/5 border-success/20 text-success',
      warning: 'from-warning/20 to-warning/5 border-warning/20 text-warning'
    };
    return colors?.[colorType] || colors?.primary;
  };

  const getChangeColor = (type) => {
    return type === 'increase' ? 'text-success' : type === 'decrease' ? 'text-destructive' : 'text-text-secondary';
  };

  const getChangeIcon = (type) => {
    return type === 'increase' ? 'TrendingUp' : type === 'decrease' ? 'TrendingDown' : 'Minus';
  };

  return (
    <div className="relative group">
      <div className={`
        bg-gradient-to-br ${getColorClasses(color)} 
        border rounded-xl p-6 transition-all duration-300 
        hover:shadow-lg hover:shadow-primary/10 hover:scale-[1.02]
        backdrop-blur-sm
      `}>
        <div className="flex items-start justify-between mb-4">
          <div className={`
            w-12 h-12 rounded-lg bg-gradient-to-br ${getColorClasses(color)}
            flex items-center justify-center shadow-lg
          `}>
            <Icon name={icon} size={24} className={getColorClasses(color)?.split(' ')?.[2]} />
          </div>
          {change && (
            <div className={`flex items-center space-x-1 ${getChangeColor(changeType)}`}>
              <Icon name={getChangeIcon(changeType)} size={16} />
              <span className="text-sm font-medium">{change}</span>
            </div>
          )}
        </div>
        
        <div className="space-y-1">
          <h3 className="text-2xl font-bold text-foreground">{value}</h3>
          <p className="text-sm text-text-secondary font-medium">{title}</p>
        </div>

        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
    </div>
  );
};

export default MetricsCard;