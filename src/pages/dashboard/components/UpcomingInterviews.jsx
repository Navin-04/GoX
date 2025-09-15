import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UpcomingInterviews = () => {
  const navigate = useNavigate();

  const upcomingInterviews = [
    {
      id: 1,
      candidateName: 'Emma Davis',
      position: 'UX Designer',
      time: '2:00 PM',
      date: 'Today',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      status: 'confirmed',
      duration: '45 min',
      type: 'Technical Interview'
    },
    {
      id: 2,
      candidateName: 'James Wilson',
      position: 'Full Stack Developer',
      time: '4:30 PM',
      date: 'Today',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      status: 'pending',
      duration: '60 min',
      type: 'System Design'
    },
    {
      id: 3,
      candidateName: 'Lisa Chen',
      position: 'Product Manager',
      time: '10:00 AM',
      date: 'Tomorrow',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      status: 'confirmed',
      duration: '30 min',
      type: 'Behavioral Interview'
    },
    {
      id: 4,
      candidateName: 'David Rodriguez',
      position: 'Data Scientist',
      time: '2:15 PM',
      date: 'Tomorrow',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      status: 'confirmed',
      duration: '90 min',
      type: 'Technical Deep Dive'
    }
  ];

  const getStatusColor = (status) => {
    return status === 'confirmed' ? 'text-success' : 'text-warning';
  };

  const getStatusIcon = (status) => {
    return status === 'confirmed' ? 'CheckCircle' : 'Clock';
  };

  const handleJoinInterview = (interviewId) => {
    navigate('/virtual-interview-room');
  };

  const handleViewSchedule = () => {
    navigate('/interview-scheduling');
  };

  return (
    <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-foreground">Upcoming Interviews</h2>
        <Button 
          variant="ghost" 
          size="sm" 
          iconName="Calendar" 
          iconPosition="left"
          onClick={handleViewSchedule}
        >
          View All
        </Button>
      </div>
      <div className="space-y-4">
        {upcomingInterviews?.map((interview) => (
          <div
            key={interview?.id}
            className="flex items-center space-x-4 p-4 rounded-lg bg-surface/30 border border-border/50 hover:bg-surface/50 transition-all duration-250 group"
          >
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <img
                src={interview?.avatar}
                alt={interview?.candidateName}
                className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
                onError={(e) => {
                  e.target.src = '/assets/images/no_image.png';
                }}
              />
              <div className={`
                absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-background
                ${interview?.status === 'confirmed' ? 'bg-success' : 'bg-warning'}
              `} />
            </div>

            {/* Interview Details */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-foreground text-sm mb-1">
                    {interview?.candidateName}
                  </h3>
                  <p className="text-text-secondary text-xs mb-1">
                    {interview?.position} • {interview?.type}
                  </p>
                  <div className="flex items-center space-x-3 text-xs">
                    <span className="text-primary font-mono">
                      {interview?.date} at {interview?.time}
                    </span>
                    <span className="text-text-secondary">
                      {interview?.duration}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <div className={`flex items-center space-x-1 ${getStatusColor(interview?.status)}`}>
                    <Icon name={getStatusIcon(interview?.status)} size={14} />
                    <span className="text-xs font-medium capitalize">
                      {interview?.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="flex-shrink-0">
              {interview?.date === 'Today' ? (
                <Button
                  variant="default"
                  size="sm"
                  iconName="Video"
                  iconPosition="left"
                  onClick={() => handleJoinInterview(interview?.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-250"
                >
                  Join
                </Button>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Calendar"
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-250"
                >
                  Reschedule
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border/50">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">
            {upcomingInterviews?.length} interviews scheduled
          </span>
          <Button 
            variant="outline" 
            size="sm" 
            iconName="Plus" 
            iconPosition="left"
            onClick={() => navigate('/interview-scheduling')}
          >
            Schedule New
          </Button>
        </div>
      </div>
    </div>
  );
};

export default UpcomingInterviews;