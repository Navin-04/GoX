import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InterviewHeader = ({ 
  interviewData, 
  onEndInterview, 
  onToggleAIPanel, 
  onToggleQuestionPanel,
  isAIPanelVisible,
  isQuestionPanelVisible 
}) => {
  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes?.toString()?.padStart(2, '0')}:${secs?.toString()?.padStart(2, '0')}`;
    }
    return `${minutes}:${secs?.toString()?.padStart(2, '0')}`;
  };

  return (
    <div className="bg-card border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Interview Info */}
        <div className="flex items-center space-x-6">
          <div>
            <h1 className="text-xl font-bold text-foreground">
              {interviewData?.position} Interview
            </h1>
            <div className="flex items-center space-x-4 mt-1">
              <div className="flex items-center space-x-2">
                <Icon name="User" size={16} className="text-primary" />
                <span className="text-sm text-text-secondary font-mono">
                  {interviewData?.candidateName}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Brain" size={16} className="text-secondary" />
                <span className="text-sm text-text-secondary font-mono">
                  {interviewData?.interviewer}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Calendar" size={16} className="text-accent" />
                <span className="text-sm text-text-secondary font-mono">
                  {interviewData?.date}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} className="text-warning" />
                <span className="text-sm text-text-secondary font-mono">
                  {formatDuration(interviewData?.duration)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3">
          {/* Panel Toggles */}
          <div className="flex items-center space-x-2 border-r border-border pr-3">
            <Button
              variant={isAIPanelVisible ? "default" : "outline"}
              size="sm"
              onClick={onToggleAIPanel}
              className="text-xs"
            >
              <Icon name="Brain" size={16} className="mr-2" />
              AI Analysis
            </Button>
            
            <Button
              variant={isQuestionPanelVisible ? "default" : "outline"}
              size="sm"
              onClick={onToggleQuestionPanel}
              className="text-xs"
            >
              <Icon name="BookOpen" size={16} className="mr-2" />
              Questions
            </Button>
          </div>

          {/* Interview Status */}
          <div className="flex items-center space-x-2 px-3 py-1 bg-success/10 border border-success/20 rounded-lg">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
            <span className="text-xs font-mono text-success">Live</span>
          </div>

          {/* End Interview */}
          <Button
            variant="destructive"
            size="sm"
            onClick={onEndInterview}
            className="text-xs"
          >
            <Icon name="PhoneOff" size={16} className="mr-2" />
            End Interview
          </Button>
        </div>
      </div>
      {/* Interview Progress */}
      <div className="mt-4 flex items-center space-x-4">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-text-secondary font-mono">Interview Progress</span>
            <span className="text-xs text-text-secondary font-mono">
              {Math.round((interviewData?.duration / interviewData?.plannedDuration) * 100)}%
            </span>
          </div>
          <div className="w-full bg-background rounded-full h-1">
            <div 
              className="bg-gradient-to-r from-primary to-secondary h-1 rounded-full transition-all duration-300"
              style={{ 
                width: `${Math.min(100, (interviewData?.duration / interviewData?.plannedDuration) * 100)}%` 
              }}
            />
          </div>
        </div>
        
        <div className="text-xs text-text-secondary font-mono">
          {formatDuration(interviewData?.duration)} / {formatDuration(interviewData?.plannedDuration)}
        </div>
      </div>
    </div>
  );
};

export default InterviewHeader;