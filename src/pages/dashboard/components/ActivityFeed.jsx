import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActivityFeed = () => {
  const activities = [
    {
      id: 1,
      type: 'interview_completed',
      title: 'Interview Completed',
      description: 'Sarah Johnson - Frontend Developer position',
      timestamp: '2 minutes ago',
      icon: 'CheckCircle',
      color: 'success',
      actionLabel: 'View Analysis',
      actionPath: '/interview-analytics'
    },
    {
      id: 2,
      type: 'candidate_scored',
      title: 'AI Analysis Complete',
      description: 'Michael Chen scored 8.7/10 with high confidence indicators',
      timestamp: '15 minutes ago',
      icon: 'Brain',
      color: 'primary',
      actionLabel: 'View Profile',
      actionPath: '/candidate-profiles'
    },
    {
      id: 3,
      type: 'interview_scheduled',
      title: 'Interview Scheduled',
      description: 'Emma Davis - UX Designer position for tomorrow 2:00 PM',
      timestamp: '1 hour ago',
      icon: 'Calendar',
      color: 'secondary',
      actionLabel: 'View Schedule',
      actionPath: '/interview-scheduling'
    },
    {
      id: 4,
      type: 'emotion_alert',
      title: 'Emotion Pattern Alert',
      description: 'Unusual stress patterns detected in recent interviews',
      timestamp: '2 hours ago',
      icon: 'AlertTriangle',
      color: 'warning',
      actionLabel: 'View Analytics',
      actionPath: '/interview-analytics'
    },
    {
      id: 5,
      type: 'report_generated',
      title: 'Weekly Report Ready',
      description: 'Hiring analytics report for Sept 8-14, 2025 is available',
      timestamp: '3 hours ago',
      icon: 'FileText',
      color: 'accent',
      actionLabel: 'View Report',
      actionPath: '/reports-dashboard'
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      primary: 'bg-primary/10 text-primary border-primary/20',
      secondary: 'bg-secondary/10 text-secondary border-secondary/20',
      accent: 'bg-accent/10 text-accent border-accent/20',
      success: 'bg-success/10 text-success border-success/20',
      warning: 'bg-warning/10 text-warning border-warning/20'
    };
    return colors?.[color] || colors?.primary;
  };

  return (
    <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-foreground">Recent Activity</h2>
        <Button variant="ghost" size="sm" iconName="RefreshCw" iconPosition="left">
          Refresh
        </Button>
      </div>
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {activities?.map((activity) => (
          <div
            key={activity?.id}
            className="flex items-start space-x-4 p-4 rounded-lg bg-surface/30 border border-border/50 hover:bg-surface/50 transition-all duration-250 group"
          >
            <div className={`
              w-10 h-10 rounded-lg border flex items-center justify-center flex-shrink-0
              ${getColorClasses(activity?.color)}
            `}>
              <Icon name={activity?.icon} size={18} />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground text-sm mb-1">
                    {activity?.title}
                  </h3>
                  <p className="text-text-secondary text-sm mb-2 line-clamp-2">
                    {activity?.description}
                  </p>
                  <span className="text-xs text-text-secondary font-mono">
                    {activity?.timestamp}
                  </span>
                </div>
                
                <Button
                  variant="ghost"
                  size="xs"
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-250 ml-2"
                >
                  {activity?.actionLabel}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-border/50">
        <Button variant="outline" fullWidth iconName="ArrowRight" iconPosition="right">
          View All Activities
        </Button>
      </div>
    </div>
  );
};

export default ActivityFeed;