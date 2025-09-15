import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CandidateHeader = ({ candidate, onScheduleInterview, onUpdateStatus, onSendMessage }) => {
  const getStatusColor = (status) => {
    const colors = {
      'Active': 'bg-success/10 text-success border-success/20',
      'Under Review': 'bg-warning/10 text-warning border-warning/20',
      'Interviewed': 'bg-primary/10 text-primary border-primary/20',
      'Rejected': 'bg-destructive/10 text-destructive border-destructive/20',
      'Hired': 'bg-accent/10 text-accent border-accent/20'
    };
    return colors?.[status] || 'bg-muted/10 text-text-secondary border-border';
  };

  return (
    <div className="glass rounded-xl p-6 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        {/* Candidate Info */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="relative">
            <Image
              src={candidate?.avatar}
              alt={candidate?.name}
              className="w-20 h-20 rounded-xl object-cover border-2 border-primary/20"
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full border-2 border-background flex items-center justify-center">
              <Icon name="Check" size={12} className="text-background" />
            </div>
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
              <h1 className="text-2xl font-bold text-foreground">{candidate?.name}</h1>
              <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(candidate?.status)}`}>
                {candidate?.status}
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-text-secondary">
              <div className="flex items-center gap-1">
                <Icon name="Briefcase" size={16} />
                <span>{candidate?.position}</span>
              </div>
              <div className="flex items-center gap-1">
                <Icon name="MapPin" size={16} />
                <span>{candidate?.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <Icon name="Calendar" size={16} />
                <span>Applied {candidate?.appliedDate}</span>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-2 mt-3">
              <div className="flex items-center gap-1 text-sm">
                <Icon name="Star" size={16} className="text-warning fill-current" />
                <span className="text-foreground font-medium">{candidate?.overallScore}</span>
                <span className="text-text-secondary">/10</span>
              </div>
              <div className="flex items-center gap-1 text-sm text-text-secondary">
                <Icon name="Clock" size={16} />
                <span>{candidate?.totalInterviews} interviews</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
          <Button
            variant="default"
            iconName="Calendar"
            iconPosition="left"
            onClick={onScheduleInterview}
            className="flex-1 sm:flex-none"
          >
            Schedule Interview
          </Button>
          
          <Button
            variant="outline"
            iconName="MessageSquare"
            iconPosition="left"
            onClick={onSendMessage}
            className="flex-1 sm:flex-none"
          >
            Message
          </Button>
          
          <Button
            variant="secondary"
            iconName="Edit"
            iconPosition="left"
            onClick={onUpdateStatus}
            className="flex-1 sm:flex-none"
          >
            Update Status
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CandidateHeader;