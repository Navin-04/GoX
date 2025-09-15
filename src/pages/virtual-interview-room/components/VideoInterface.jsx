import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VideoInterface = ({ 
  isRecording, 
  onToggleRecording, 
  onToggleScreenShare, 
  isScreenSharing,
  onToggleAudio,
  onToggleVideo,
  isAudioEnabled,
  isVideoEnabled,
  connectionStatus 
}) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date?.toLocaleTimeString('en-US', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getConnectionStatusColor = () => {
    switch (connectionStatus) {
      case 'excellent': return 'text-success';
      case 'good': return 'text-warning';
      case 'poor': return 'text-destructive';
      default: return 'text-text-secondary';
    }
  };

  return (
    <div className="flex-1 bg-card rounded-xl border border-border overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-surface/50">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${getConnectionStatusColor()} animate-pulse`} />
            <span className="text-sm font-mono text-text-secondary">
              Connection: {connectionStatus}
            </span>
          </div>
          <div className="text-sm font-mono text-text-secondary">
            {formatTime(currentTime)}
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {isRecording && (
            <div className="flex items-center space-x-2 px-3 py-1 bg-destructive/10 border border-destructive/20 rounded-lg">
              <div className="w-2 h-2 bg-destructive rounded-full animate-pulse" />
              <span className="text-xs font-mono text-destructive">REC</span>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="text-text-secondary hover:text-primary"
          >
            <Icon name="Settings" size={18} />
          </Button>
        </div>
      </div>

      {/* Video Grid */}
      <div className="p-2 sm:p-4 h-[calc(100%-80px)]">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2 sm:gap-4 h-full">
          {/* Main Candidate Video */}
          <div className="md:col-span-1 xl:col-span-2 relative bg-background rounded-lg overflow-hidden border border-border min-h-[200px] sm:min-h-[300px]">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
            <div className="relative h-full flex items-center justify-center p-4">
              <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 bg-surface rounded-full flex items-center justify-center border-2 border-primary/20 shadow-lg">
                <Icon name="User" size={32} className="sm:text-4xl md:text-5xl lg:text-6xl text-primary" />
              </div>
            </div>
            
            {/* Candidate Info Overlay */}
            <div className="absolute bottom-2 left-2 right-2 sm:bottom-4 sm:left-4 sm:right-4">
              <div className="bg-background/90 backdrop-blur-sm rounded-lg p-2 sm:p-3 border border-border">
                <div className="flex items-center justify-between">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-foreground text-sm sm:text-base truncate">Sarah Chen</h3>
                    <p className="text-xs sm:text-sm text-text-secondary font-mono truncate">Senior Frontend Developer</p>
                  </div>
                  <div className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0 ml-2">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-success rounded-full" />
                    <span className="text-xs text-success font-mono">Active</span>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Analysis Overlay */}
            <div className="absolute top-2 right-2 sm:top-4 sm:right-4">
              <div className="bg-background/90 backdrop-blur-sm rounded-lg p-1.5 sm:p-2 border border-primary/20">
                <div className="flex items-center space-x-1 sm:space-x-2">
                  <Icon name="Brain" size={12} className="sm:text-base text-primary" />
                  <span className="text-xs font-mono text-primary">AI Active</span>
                </div>
              </div>
            </div>
          </div>

          {/* AI Interviewer Video */}
          <div className="relative bg-background rounded-lg overflow-hidden border border-border min-h-[200px] sm:min-h-[300px]">
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-accent/5" />
            <div className="relative h-full flex items-center justify-center p-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center border-2 border-secondary/20 shadow-glow">
                <Icon name="Brain" size={24} className="sm:text-3xl md:text-4xl lg:text-5xl text-background" />
              </div>
            </div>
            
            {/* AI Interviewer Info */}
            <div className="absolute bottom-2 left-2 right-2 sm:bottom-4 sm:left-4 sm:right-4">
              <div className="bg-background/90 backdrop-blur-sm rounded-lg p-2 border border-secondary/20">
                <div className="text-center">
                  <p className="text-sm sm:text-base font-medium text-foreground">Zai</p>
                  <p className="text-xs sm:text-sm text-secondary font-mono">AI Recruiter</p>
                </div>
              </div>
            </div>

            {/* AI Status Indicator */}
            <div className="absolute top-2 right-2 sm:top-4 sm:right-4">
              <div className="bg-secondary/20 backdrop-blur-sm rounded-lg p-1.5 sm:p-2 border border-secondary/30">
                <div className="flex items-center space-x-1 sm:space-x-2">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-secondary rounded-full animate-pulse" />
                  <span className="text-xs font-mono text-secondary">AI Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-2 sm:bottom-4 lg:bottom-6 left-1/2 transform -translate-x-1/2">
        <div className="flex items-center space-x-1 sm:space-x-2 bg-background/95 backdrop-blur-sm rounded-full p-1 sm:p-2 border border-border shadow-lg">
          <Button
            variant={isAudioEnabled ? "default" : "destructive"}
            size="icon"
            onClick={onToggleAudio}
            className="rounded-full w-8 h-8 sm:w-10 sm:h-10"
          >
            <Icon name={isAudioEnabled ? "Mic" : "MicOff"} size={14} className="sm:text-lg" />
          </Button>
          
          <Button
            variant={isVideoEnabled ? "default" : "destructive"}
            size="icon"
            onClick={onToggleVideo}
            className="rounded-full w-8 h-8 sm:w-10 sm:h-10"
          >
            <Icon name={isVideoEnabled ? "Video" : "VideoOff"} size={14} className="sm:text-lg" />
          </Button>
          
          <Button
            variant={isScreenSharing ? "secondary" : "outline"}
            size="icon"
            onClick={onToggleScreenShare}
            className="rounded-full w-8 h-8 sm:w-10 sm:h-10"
          >
            <Icon name="Monitor" size={14} className="sm:text-lg" />
          </Button>
          
          <Button
            variant={isRecording ? "destructive" : "outline"}
            size="icon"
            onClick={onToggleRecording}
            className="rounded-full w-8 h-8 sm:w-10 sm:h-10"
          >
            <Icon name={isRecording ? "Square" : "Circle"} size={14} className="sm:text-lg" />
          </Button>
          
          <Button
            variant="destructive"
            size="icon"
            className="rounded-full w-8 h-8 sm:w-10 sm:h-10 ml-1 sm:ml-2"
          >
            <Icon name="PhoneOff" size={14} className="sm:text-lg" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default VideoInterface;