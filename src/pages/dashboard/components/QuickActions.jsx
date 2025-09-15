import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    {
      id: 1,
      title: 'Schedule Interview',
      description: 'Set up new AI-powered interview session',
      icon: 'Calendar',
      color: 'primary',
      path: '/interview-scheduling',
      gradient: 'from-primary to-primary/70'
    },
    {
      id: 2,
      title: 'Join Interview',
      description: 'Enter virtual interview room',
      icon: 'Video',
      color: 'secondary',
      path: '/virtual-interview-room',
      gradient: 'from-secondary to-secondary/70'
    },
    {
      id: 3,
      title: 'View Analytics',
      description: 'Access AI insights and metrics',
      icon: 'BarChart3',
      color: 'accent',
      path: '/interview-analytics',
      gradient: 'from-accent to-accent/70'
    },
    {
      id: 4,
      title: 'Manage Candidates',
      description: 'Review candidate profiles and scores',
      icon: 'Users',
      color: 'success',
      path: '/candidate-profiles',
      gradient: 'from-success to-success/70'
    }
  ];

  const handleActionClick = (path) => {
    navigate(path);
  };

  return (
    <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-foreground">Quick Actions</h2>
        <Icon name="Zap" size={20} className="text-primary" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {actions?.map((action) => (
          <div
            key={action?.id}
            onClick={() => handleActionClick(action?.path)}
            className="group cursor-pointer relative overflow-hidden rounded-lg border border-border/50 hover:border-primary/50 transition-all duration-300 hover:scale-[1.02]"
          >
            <div className={`
              absolute inset-0 bg-gradient-to-br ${action?.gradient} opacity-5 
              group-hover:opacity-10 transition-opacity duration-300
            `} />
            
            <div className="relative p-4">
              <div className="flex items-start space-x-3">
                <div className={`
                  w-10 h-10 rounded-lg bg-gradient-to-br ${action?.gradient} 
                  flex items-center justify-center shadow-lg group-hover:shadow-xl 
                  transition-shadow duration-300
                `}>
                  <Icon name={action?.icon} size={20} className="text-white" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground text-sm mb-1 group-hover:text-primary transition-colors duration-250">
                    {action?.title}
                  </h3>
                  <p className="text-text-secondary text-xs line-clamp-2">
                    {action?.description}
                  </p>
                </div>

                <Icon 
                  name="ArrowRight" 
                  size={16} 
                  className="text-text-secondary group-hover:text-primary group-hover:translate-x-1 transition-all duration-250" 
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border/50">
        <Button 
          variant="outline" 
          fullWidth 
          iconName="Settings" 
          iconPosition="left"
          onClick={() => navigate('/reports-dashboard')}
        >
          Advanced Settings & Reports
        </Button>
      </div>
    </div>
  );
};

export default QuickActions;