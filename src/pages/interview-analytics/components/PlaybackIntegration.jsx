import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PlaybackIntegration = ({ className = '' }) => {
  // Example transcript data (replace with real transcript if available)
  const transcriptText = `Interview Transcript\n\nIntroduction & Background\nStrong self-introduction, career goals discussion.\n\nTechnical Problem Solving\nProblem complexity realization, solution breakthrough, code explanation.\n\nBehavioral Questions\nPersonal challenge story, team collaboration example.\n\nQuestions & Wrap-up\nCompany culture inquiry, next steps discussion.`;

  const handleTranscriptDownload = () => {
    const blob = new Blob([transcriptText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'interview_transcript.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [selectedSegment, setSelectedSegment] = useState(null);

  const interviewSegments = [
    {
      id: 1,
      title: 'Introduction & Background',
      startTime: '00:00',
      endTime: '05:30',
      duration: 330,
      insights: ['High confidence', 'Good eye contact', 'Clear articulation'],
      emotionPeaks: [
        { time: '02:15', type: 'confidence', value: 92, description: 'Strong self-introduction' },
        { time: '04:30', type: 'enthusiasm', value: 88, description: 'Discussing career goals' }
      ],
      thumbnail: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=200&fit=crop'
    },
    {
      id: 2,
      title: 'Technical Problem Solving',
      startTime: '05:30',
      endTime: '15:45',
      duration: 615,
      insights: ['Initial stress spike', 'Good recovery', 'Methodical approach'],
      emotionPeaks: [
        { time: '07:20', type: 'stress', value: 75, description: 'Problem complexity realization' },
        { time: '12:10', type: 'confidence', value: 85, description: 'Solution breakthrough' },
        { time: '14:30', type: 'satisfaction', value: 90, description: 'Code explanation' }
      ],
      thumbnail: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=300&h=200&fit=crop'
    },
    {
      id: 3,
      title: 'Behavioral Questions',
      startTime: '15:45',
      endTime: '22:30',
      duration: 405,
      insights: ['Authentic responses', 'Good storytelling', 'Leadership potential'],
      emotionPeaks: [
        { time: '17:45', type: 'authenticity', value: 94, description: 'Personal challenge story' },
        { time: '20:15', type: 'passion', value: 89, description: 'Team collaboration example' }
      ],
      thumbnail: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=300&h=200&fit=crop'
    },
    {
      id: 4,
      title: 'Questions & Wrap-up',
      startTime: '22:30',
      endTime: '25:00',
      duration: 150,
      insights: ['Thoughtful questions', 'Strong closing', 'Mutual interest'],
      emotionPeaks: [
        { time: '23:45', type: 'curiosity', value: 87, description: 'Company culture inquiry' },
        { time: '24:30', type: 'optimism', value: 91, description: 'Next steps discussion' }
      ],
      thumbnail: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=300&h=200&fit=crop'
    }
  ];

  const totalDuration = 1500; // 25 minutes in seconds

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins?.toString()?.padStart(2, '0')}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSegmentClick = (segment) => {
    setSelectedSegment(segment);
    setCurrentTime(segment?.id * 300); // Approximate start time
  };

  const handleSeek = (time) => {
    setCurrentTime(time);
  };

  const getEmotionColor = (type) => {
    const colors = {
      confidence: 'text-primary',
      stress: 'text-accent',
      enthusiasm: 'text-secondary',
      satisfaction: 'text-success',
      authenticity: 'text-warning',
      passion: 'text-primary',
      curiosity: 'text-secondary',
      optimism: 'text-success'
    };
    return colors?.[type] || 'text-foreground';
  };

  const getEmotionIcon = (type) => {
    const icons = {
      confidence: 'TrendingUp',
      stress: 'AlertTriangle',
      enthusiasm: 'Zap',
      satisfaction: 'CheckCircle',
      authenticity: 'Heart',
      passion: 'Flame',
      curiosity: 'HelpCircle',
      optimism: 'Sun'
    };
    return icons?.[type] || 'Circle';
  };

  return (
    <div className={`bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-success to-primary rounded-lg flex items-center justify-center">
            <Icon name="Play" size={20} className="text-background" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Interview Playback</h3>
            <p className="text-sm text-text-secondary font-mono">Review with analytical insights</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
          <span className="text-xs text-accent font-mono">Recording Available</span>
        </div>
      </div>
      {/* Video Player Mock */}
      <div className="bg-surface/30 rounded-lg p-4 mb-6 border border-border/50">
        <div className="aspect-video bg-background/50 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&h=450&fit=crop"
            alt="Interview Recording"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
            <Button
              variant="default"
              size="lg"
              onClick={handlePlayPause}
              iconName={isPlaying ? "Pause" : "Play"}
              className="shadow-glow"
            >
              {isPlaying ? 'Pause' : 'Play'} Interview
            </Button>
          </div>
          {selectedSegment && (
            <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm rounded-lg p-2 border border-primary/20">
              <div className="text-sm font-medium text-primary">{selectedSegment?.title}</div>
              <div className="text-xs text-text-secondary font-mono">
                {selectedSegment?.startTime} - {selectedSegment?.endTime}
              </div>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm font-mono text-text-secondary">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(totalDuration)}</span>
          </div>
          <div className="w-full bg-surface/50 rounded-full h-2 relative">
            <div 
              className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentTime / totalDuration) * 100}%` }}
            ></div>
            {/* Segment markers */}
            {interviewSegments?.map((segment, index) => (
              <div
                key={segment?.id}
                className="absolute top-0 w-1 h-2 bg-accent rounded-full cursor-pointer hover:bg-accent/80"
                style={{ left: `${(index * 25)}%` }}
                onClick={() => handleSeek(index * 375)}
              ></div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" iconName="SkipBack">
              -10s
            </Button>
            <Button variant="ghost" size="sm" onClick={handlePlayPause} iconName={isPlaying ? "Pause" : "Play"}>
              {isPlaying ? 'Pause' : 'Play'}
            </Button>
            <Button variant="ghost" size="sm" iconName="SkipForward">
              +10s
            </Button>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" iconName="Volume2">
              Volume
            </Button>
            <Button variant="ghost" size="sm" iconName="Settings">
              Settings
            </Button>
            <Button variant="ghost" size="sm" iconName="Maximize">
              Fullscreen
            </Button>
          </div>
        </div>
      </div>
      {/* Interview Segments */}
      <div className="space-y-4">
        <h4 className="text-md font-semibold text-foreground mb-4">Interview Segments</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {interviewSegments?.map((segment) => (
            <div
              key={segment?.id}
              className={`bg-surface/30 border rounded-lg p-4 cursor-pointer transition-all duration-250 hover:shadow-glow-sm ${
                selectedSegment?.id === segment?.id 
                  ? 'border-primary/50 bg-primary/5' :'border-border/50 hover:border-primary/30'
              }`}
              onClick={() => handleSegmentClick(segment)}
            >
              <div className="flex items-start space-x-3">
                <img
                  src={segment?.thumbnail}
                  alt={segment?.title}
                  className="w-16 h-12 rounded object-cover border border-border/50"
                />
                <div className="flex-1">
                  <h5 className="text-sm font-semibold text-foreground mb-1">
                    {segment?.title}
                  </h5>
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-xs text-primary font-mono">
                      {segment?.startTime} - {segment?.endTime}
                    </span>
                    <span className="text-xs text-text-secondary font-mono">
                      ({Math.floor(segment?.duration / 60)}m {segment?.duration % 60}s)
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {segment?.insights?.map((insight, index) => (
                      <span
                        key={index}
                        className="text-xs bg-primary/10 text-primary px-2 py-1 rounded font-mono"
                      >
                        {insight}
                      </span>
                    ))}
                  </div>
                </div>
                <Button variant="ghost" size="sm" iconName="Play" />
              </div>

              {/* Emotion Peaks */}
              {segment?.emotionPeaks?.length > 0 && (
                <div className="mt-3 pt-3 border-t border-border/30">
                  <div className="text-xs text-text-secondary font-mono mb-2">Key Moments:</div>
                  <div className="space-y-1">
                    {segment?.emotionPeaks?.map((peak, index) => (
                      <div key={index} className="flex items-center justify-between text-xs">
                        <div className="flex items-center space-x-2">
                          <Icon 
                            name={getEmotionIcon(peak?.type)} 
                            size={12} 
                            className={getEmotionColor(peak?.type)} 
                          />
                          <span className="text-text-secondary font-mono">{peak?.time}</span>
                          <span className="text-foreground">{peak?.description}</span>
                        </div>
                        <span className={`font-bold ${getEmotionColor(peak?.type)}`}>
                          {peak?.value}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Export Options */}
      <div className="flex items-center justify-between mt-6 pt-6 border-t border-border/50">
        <div className="flex items-center space-x-2">
          <Icon name="Video" size={16} className="text-primary" />
          <span className="text-sm text-text-secondary font-mono">
            Full recording: 25:00 minutes
          </span>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
            Download Video
          </Button>
          <Button variant="outline" size="sm" iconName="Share" iconPosition="left">
            Share Clips
          </Button>
          <Button 
            variant="default" 
            size="sm" 
            iconName="FileText" 
            iconPosition="left"
            onClick={handleTranscriptDownload}
          >
            Generate Transcript
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PlaybackIntegration;