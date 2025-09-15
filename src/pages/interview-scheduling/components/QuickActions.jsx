import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const QuickActions = ({ onQuickSchedule, recentCandidates = [] }) => {
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const quickTemplates = [
    {
      id: 'screening_15',
      name: 'Quick Screening',
      duration: '15 min',
      type: 'screening',
      description: 'Basic qualification check',
      icon: 'UserCheck',
      color: 'primary'
    },
    {
      id: 'technical_60',
      name: 'Technical Interview',
      duration: '60 min',
      type: 'technical',
      description: 'Coding and technical skills',
      icon: 'Code',
      color: 'secondary'
    },
    {
      id: 'behavioral_45',
      name: 'Behavioral Assessment',
      duration: '45 min',
      type: 'behavioral',
      description: 'Culture fit evaluation',
      icon: 'MessageCircle',
      color: 'accent'
    },
    {
      id: 'final_90',
      name: 'Final Round',
      duration: '90 min',
      type: 'final',
      description: 'Decision-making interview',
      icon: 'Award',
      color: 'success'
    }
  ];

  const mockRecentCandidates = [
    {
      id: 'cand_001',
      name: 'Sarah Johnson',
      role: 'Frontend Developer',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      lastInteraction: '2 days ago',
      status: 'pending_interview'
    },
    {
      id: 'cand_002',
      name: 'Michael Chen',
      role: 'Backend Engineer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      lastInteraction: '1 week ago',
      status: 'screening_passed'
    },
    {
      id: 'cand_003',
      name: 'Emily Rodriguez',
      role: 'Full Stack Developer',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      lastInteraction: '3 days ago',
      status: 'technical_scheduled'
    }
  ];

  const allRecentCandidates = recentCandidates?.length > 0 ? recentCandidates : mockRecentCandidates;

  const getColorClasses = (color) => {
    switch (color) {
      case 'primary':
        return 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/20';
      case 'secondary':
        return 'bg-secondary/10 text-secondary border-secondary/20 hover:bg-secondary/20';
      case 'accent':
        return 'bg-accent/10 text-accent border-accent/20 hover:bg-accent/20';
      case 'success':
        return 'bg-success/10 text-success border-success/20 hover:bg-success/20';
      default:
        return 'bg-muted/10 text-text-secondary border-border hover:bg-muted/20';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending_interview':
        return 'bg-warning/20 text-warning';
      case 'screening_passed':
        return 'bg-success/20 text-success';
      case 'technical_scheduled':
        return 'bg-primary/20 text-primary';
      default:
        return 'bg-muted/20 text-text-secondary';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'pending_interview':
        return 'Pending';
      case 'screening_passed':
        return 'Passed';
      case 'technical_scheduled':
        return 'Scheduled';
      default:
        return 'Unknown';
    }
  };

  const handleQuickSchedule = (template, candidate = null) => {
    const quickScheduleData = {
      template,
      candidate,
      timestamp: new Date()?.toISOString()
    };
    
    onQuickSchedule(quickScheduleData);
  };

  return (
    <div className="space-y-6">
      {/* Quick Templates */}
      <div className="bg-card rounded-xl border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Quick Templates</h3>
            <p className="text-sm text-text-secondary mt-1">
              Fast-track interview scheduling
            </p>
          </div>
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Zap" size={20} className="text-accent" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quickTemplates?.map(template => (
            <div
              key={template?.id}
              onClick={() => setSelectedTemplate(template?.id === selectedTemplate ? null : template?.id)}
              className={`
                p-4 rounded-lg border cursor-pointer transition-all duration-200 h-full flex flex-col justify-between relative
                ${selectedTemplate === template?.id 
                  ? getColorClasses(template?.color) + ' shadow-glow-sm' 
                  : 'bg-background border-border hover:border-primary/30 hover:bg-primary/5'
                }
              `}
            >
              <div className="flex flex-col items-center justify-center mb-3 flex-1">
                <div className={`
                  w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 mb-2
                  ${selectedTemplate === template?.id 
                    ? `bg-${template?.color}/20` 
                    : 'bg-muted/20'
                  }
                `}>
                  <Icon 
                    name={template?.icon} 
                    size={18} 
                    className={selectedTemplate === template?.id ? `text-${template?.color}` : 'text-text-secondary'} 
                  />
                </div>
                <h4 className="font-medium text-foreground text-sm leading-tight mb-1 text-center">{template?.name}</h4>
                <p className="text-xs text-text-secondary line-clamp-2 text-center">{template?.description}</p>
              </div>
              <span className="absolute bottom-3 right-3 text-xs font-mono text-text-secondary bg-muted/20 px-2 py-1 rounded">
                {template?.duration}
              </span>
              {selectedTemplate === template?.id && (
                <div className="pt-3 border-t border-border/50">
                  <Button
                    size="sm"
                    onClick={(e) => {
                      e?.stopPropagation();
                      handleQuickSchedule(template);
                    }}
                    iconName="Calendar"
                    iconPosition="left"
                    className="w-full text-xs"
                  >
                    Use Template
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Recent Candidates */}
      <div className="bg-card rounded-xl border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Recent Candidates</h3>
            <p className="text-sm text-text-secondary mt-1">
              Schedule with previous candidates
            </p>
          </div>
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Users" size={20} className="text-primary" />
          </div>
        </div>

        <div className="space-y-3">
          {allRecentCandidates?.map(candidate => (
            <div
              key={candidate?.id}
              className="flex items-center justify-between p-3 bg-background rounded-lg border border-border hover:border-primary/30 transition-colors duration-200"
            >
              <div className="flex items-center space-x-3 flex-1 min-w-0">
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted/20 flex-shrink-0">
                  <img
                    src={candidate?.avatar}
                    alt={candidate?.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = '/assets/images/no_image.png';
                    }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground text-sm mb-1 truncate">{candidate?.name}</h4>
                  <p className="text-xs text-text-secondary mb-1 truncate">{candidate?.role}</p>
                  <p className="text-xs text-text-secondary font-mono">
                    {candidate?.lastInteraction}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2 flex-shrink-0 ml-3">
                <span className={`
                  text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap
                  ${getStatusColor(candidate?.status)}
                `}>
                  {getStatusLabel(candidate?.status)}
                </span>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickSchedule(null, candidate)}
                  iconName="Calendar"
                  iconPosition="left"
                  className="text-xs px-2 py-1 h-7"
                >
                  Schedule
                </Button>
              </div>
            </div>
          ))}

          {allRecentCandidates?.length === 0 && (
            <div className="text-center py-8 text-text-secondary">
              <Icon name="Users" size={48} className="mx-auto mb-3 opacity-50" />
              <p>No recent candidates found</p>
            </div>
          )}
        </div>
      </div>
      {/* Bulk Actions */}
      <div className="bg-card rounded-xl border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Bulk Actions</h3>
            <p className="text-sm text-text-secondary mt-1">
              Manage multiple interviews at once
            </p>
          </div>
          <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
            <Icon name="Settings" size={20} className="text-secondary" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div
            onClick={() => handleQuickSchedule({ type: 'bulk_screening' })}
            className="p-3 rounded-lg border border-border/50 hover:border-primary/30 transition-all duration-200 cursor-pointer bg-background hover:bg-primary/5"
          >
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Icon name="UserCheck" size={16} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-foreground text-sm truncate">Bulk Screening</div>
                <div className="text-xs text-text-secondary truncate">Schedule multiple screenings</div>
              </div>
            </div>
          </div>

          <div
            onClick={() => handleQuickSchedule({ type: 'interview_series' })}
            className="p-3 rounded-lg border border-border/50 hover:border-primary/30 transition-all duration-200 cursor-pointer bg-background hover:bg-primary/5"
          >
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Icon name="Calendar" size={16} className="text-secondary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-foreground text-sm truncate">Interview Series</div>
                <div className="text-xs text-text-secondary truncate">Multi-round scheduling</div>
              </div>
            </div>
          </div>

          <div
            onClick={() => handleQuickSchedule({ type: 'panel_interview' })}
            className="p-3 rounded-lg border border-border/50 hover:border-primary/30 transition-all duration-200 cursor-pointer bg-background hover:bg-primary/5"
          >
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Icon name="Users" size={16} className="text-accent" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-foreground text-sm truncate">Panel Interview</div>
                <div className="text-xs text-text-secondary truncate">Multiple interviewer setup</div>
              </div>
            </div>
          </div>

          <div
            onClick={() => handleQuickSchedule({ type: 'reschedule_batch' })}
            className="p-3 rounded-lg border border-border/50 hover:border-primary/30 transition-all duration-200 cursor-pointer bg-background hover:bg-primary/5"
          >
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Icon name="RefreshCw" size={16} className="text-warning" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-foreground text-sm truncate">Reschedule Batch</div>
                <div className="text-xs text-text-secondary truncate">Bulk rescheduling tool</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;