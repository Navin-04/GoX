import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReportTemplateCard = ({ template, onSelect, isSelected }) => {
  const getTemplateIcon = (type) => {
    const iconMap = {
      'hiring-pipeline': 'TrendingUp',
      'interview-performance': 'BarChart3',
      'ai-insights': 'Brain',
      'custom-builder': 'Settings'
    };
    return iconMap?.[type] || 'FileText';
  };

  const getGradientClass = (type) => {
    const gradientMap = {
      'hiring-pipeline': 'from-primary/20 to-secondary/20',
      'interview-performance': 'from-accent/20 to-warning/20',
      'ai-insights': 'from-secondary/20 to-primary/20',
      'custom-builder': 'from-success/20 to-accent/20'
    };
    return gradientMap?.[type] || 'from-primary/20 to-secondary/20';
  };

  return (
    <div 
      className={`
        relative p-6 rounded-xl border transition-all duration-300 cursor-pointer group
        ${isSelected 
          ? 'border-primary bg-gradient-to-br from-primary/10 to-secondary/10 shadow-glow' 
          : 'border-border bg-card hover:border-primary/50 hover:bg-gradient-to-br hover:from-primary/5 hover:to-secondary/5'
        }
      `}
      onClick={() => onSelect(template)}
    >
      {/* Background Gradient */}
      <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${getGradientClass(template?.type)} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className={`
            w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300
            ${isSelected 
              ? 'bg-primary text-background' :'bg-surface text-primary group-hover:bg-primary group-hover:text-background'
            }
          `}>
            <Icon name={getTemplateIcon(template?.type)} size={24} />
          </div>
          
          {template?.isPopular && (
            <div className="px-2 py-1 bg-accent/20 text-accent text-xs font-medium rounded-full border border-accent/30">
              Popular
            </div>
          )}
        </div>

        {/* Title & Description */}
        <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
          {template?.name}
        </h3>
        <p className="text-text-secondary text-sm mb-4 leading-relaxed">
          {template?.description}
        </p>

        {/* Features */}
        <div className="space-y-2 mb-6">
          {template?.features?.slice(0, 3)?.map((feature, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Icon name="Check" size={14} className="text-success" />
              <span className="text-xs text-text-secondary">{feature}</span>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-xs text-text-secondary mb-4">
          <div className="flex items-center space-x-1">
            <Icon name="Clock" size={12} />
            <span>{template?.estimatedTime}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Download" size={12} />
            <span>{template?.usageCount} uses</span>
          </div>
        </div>

        {/* Action Button */}
        <Button
          variant={isSelected ? "default" : "outline"}
          size="sm"
          fullWidth
          iconName={isSelected ? "Check" : "ArrowRight"}
          iconPosition="right"
          className="group-hover:shadow-glow-sm transition-all duration-300"
        >
          {isSelected ? 'Selected' : 'Use Template'}
        </Button>
      </div>
      {/* Selection Indicator */}
      {isSelected && (
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-glow">
          <Icon name="Check" size={14} className="text-background" />
        </div>
      )}
    </div>
  );
};

export default ReportTemplateCard;