import React from 'react';
import Icon from '../../../components/AppIcon';

const SchedulingStats = ({ scheduledInterviews = [] }) => {
  const mockStats = {
    totalScheduled: 24,
    thisWeek: 8,
    pending: 5,
    confirmed: 15,
    completed: 4,
    averageDuration: 65,
    successRate: 92,
    noShows: 2
  };

  const stats = [
    {
      label: 'Total Scheduled',
      value: mockStats?.totalScheduled + scheduledInterviews?.length,
      icon: 'Calendar',
      color: 'primary',
      trend: '+12%',
      trendUp: true
    },
    {
      label: 'This Week',
      value: mockStats?.thisWeek,
      icon: 'Clock',
      color: 'secondary',
      trend: '+5%',
      trendUp: true
    },
    {
      label: 'Confirmed',
      value: mockStats?.confirmed,
      icon: 'CheckCircle',
      color: 'success',
      trend: '+8%',
      trendUp: true
    },
    {
      label: 'Pending',
      value: mockStats?.pending,
      icon: 'AlertCircle',
      color: 'warning',
      trend: '-3%',
      trendUp: false
    }
  ];

  const additionalMetrics = [
    {
      label: 'Avg Duration',
      value: `${mockStats?.averageDuration}min`,
      icon: 'Timer',
      description: 'Average interview length'
    },
    {
      label: 'Success Rate',
      value: `${mockStats?.successRate}%`,
      icon: 'TrendingUp',
      description: 'Interview completion rate'
    },
    {
      label: 'No Shows',
      value: mockStats?.noShows,
      icon: 'UserX',
      description: 'Missed interviews this month'
    }
  ];

  const getColorClasses = (color) => {
    switch (color) {
      case 'primary':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'secondary':
        return 'bg-secondary/10 text-secondary border-secondary/20';
      case 'success':
        return 'bg-success/10 text-success border-success/20';
      case 'warning':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'accent':
        return 'bg-accent/10 text-accent border-accent/20';
      default:
        return 'bg-muted/10 text-text-secondary border-border';
    }
  };

  return (
    <div className="space-y-6">
      {/* Main Stats */}
      <div className="bg-card rounded-xl border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Scheduling Overview</h3>
            <p className="text-sm text-text-secondary mt-1">
              Current interview statistics
            </p>
          </div>
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="BarChart3" size={20} className="text-primary" />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats?.map((stat, index) => (
            <div
              key={index}
              className="p-4 bg-background rounded-lg border border-border hover:border-primary/30 transition-colors duration-200"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`
                  w-10 h-10 rounded-lg flex items-center justify-center
                  ${getColorClasses(stat?.color)}
                `}>
                  <Icon name={stat?.icon} size={20} />
                </div>
                <div className={`
                  text-xs font-mono px-2 py-1 rounded-full
                  ${stat?.trendUp 
                    ? 'bg-success/20 text-success' :'bg-destructive/20 text-destructive'
                  }
                `}>
                  {stat?.trend}
                </div>
              </div>
              
              <div>
                <div className="text-2xl font-bold text-foreground mb-1">
                  {stat?.value}
                </div>
                <div className="text-sm text-text-secondary">
                  {stat?.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Additional Metrics */}
      <div className="bg-card rounded-xl border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Performance Metrics</h3>
            <p className="text-sm text-text-secondary mt-1">
              Interview quality indicators
            </p>
          </div>
          <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
            <Icon name="Target" size={20} className="text-secondary" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {additionalMetrics?.map((metric, index) => (
            <div
              key={index}
              className="p-4 bg-background rounded-lg border border-border"
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-8 h-8 bg-muted/20 rounded-lg flex items-center justify-center">
                  <Icon name={metric?.icon} size={16} className="text-text-secondary" />
                </div>
                <div className="text-xl font-bold text-foreground">
                  {metric?.value}
                </div>
              </div>
              
              <div>
                <div className="text-sm font-medium text-foreground mb-1">
                  {metric?.label}
                </div>
                <div className="text-xs text-text-secondary">
                  {metric?.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Weekly Schedule Preview */}
      <div className="bg-card rounded-xl border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground">This Week's Schedule</h3>
            <p className="text-sm text-text-secondary mt-1">
              Upcoming interview distribution
            </p>
          </div>
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Calendar" size={20} className="text-accent" />
          </div>
        </div>

        <div className="space-y-3">
          {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']?.map((day, index) => {
            const dayInterviews = Math.floor(Math.random() * 4) + 1;
            const maxInterviews = 4;
            const percentage = (dayInterviews / maxInterviews) * 100;
            
            return (
              <div key={day} className="flex items-center justify-between">
                <div className="flex items-center space-x-3 min-w-[100px]">
                  <span className="text-sm font-medium text-foreground">{day}</span>
                  <span className="text-xs text-text-secondary">
                    {dayInterviews} interviews
                  </span>
                </div>
                
                <div className="flex-1 mx-4">
                  <div className="w-full bg-muted/20 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
                
                <div className="text-xs text-text-secondary font-mono min-w-[40px] text-right">
                  {Math.round(percentage)}%
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* AI Analysis Summary */}
      <div className="bg-card rounded-xl border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground">AI Analysis Summary</h3>
            <p className="text-sm text-text-secondary mt-1">
              Biometric and conversation insights
            </p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
            <Icon name="Brain" size={20} className="text-background" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground">Analysis Features</h4>
            <div className="space-y-3">
              {[
                { feature: 'Emotion Detection', usage: 85, color: 'primary' },
                { feature: 'Conversation Analysis', usage: 92, color: 'secondary' },
                { feature: 'Biometric Monitoring', usage: 67, color: 'accent' },
                { feature: 'Sentiment Tracking', usage: 78, color: 'success' }
              ]?.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm text-foreground">{item?.feature}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 bg-muted/20 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full bg-${item?.color}`}
                        style={{ width: `${item?.usage}%` }}
                      />
                    </div>
                    <span className="text-xs text-text-secondary font-mono w-8">
                      {item?.usage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground">Insights Generated</h4>
            <div className="space-y-3">
              <div className="p-3 bg-background rounded-lg border border-border">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="TrendingUp" size={16} className="text-success" />
                  <span className="text-sm font-medium text-success">Positive Trend</span>
                </div>
                <p className="text-xs text-text-secondary">
                  Interview completion rates improved by 15% this month
                </p>
              </div>
              
              <div className="p-3 bg-background rounded-lg border border-border">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="AlertTriangle" size={16} className="text-warning" />
                  <span className="text-sm font-medium text-warning">Attention Needed</span>
                </div>
                <p className="text-xs text-text-secondary">
                  Technical interviews showing higher stress levels
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchedulingStats;