import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AIAnalysisPanel = ({ isVisible, onToggle }) => {
  const [analysisData, setAnalysisData] = useState({
    emotion: 'confident',
    engagement: 85,
    sentiment: 'positive',
    keywords: ['React', 'JavaScript', 'Frontend', 'Experience'],
    confidence: 78,
    speechRate: 'normal'
  });

  const [realtimeMetrics, setRealtimeMetrics] = useState({
    eyeContact: 92,
    posture: 88,
    voiceClarity: 95,
    responseTime: 2.3
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setAnalysisData(prev => ({
        ...prev,
        engagement: Math.round(Math.max(60, Math.min(100, prev?.engagement + (Math.random() - 0.5) * 10))),
        confidence: Math.round(Math.max(50, Math.min(100, prev?.confidence + (Math.random() - 0.5) * 8)))
      }));

      setRealtimeMetrics(prev => ({
        ...prev,
        eyeContact: Math.round(Math.max(70, Math.min(100, prev?.eyeContact + (Math.random() - 0.5) * 5))),
        posture: Math.round(Math.max(70, Math.min(100, prev?.posture + (Math.random() - 0.5) * 6))),
        voiceClarity: Math.round(Math.max(80, Math.min(100, prev?.voiceClarity + (Math.random() - 0.5) * 4))),
        responseTime: Math.round((Math.max(1.5, Math.min(4.0, prev?.responseTime + (Math.random() - 0.5) * 0.5))) * 10) / 10
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getEmotionIcon = (emotion) => {
    const emotions = {
      confident: 'Smile',
      nervous: 'Frown',
      focused: 'Eye',
      excited: 'Zap'
    };
    return emotions?.[emotion] || 'User';
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-destructive';
  };

  if (!isVisible) return null;

  return (
    <div className="w-full lg:w-80 bg-card border-l border-border h-full overflow-y-auto">
      {/* Header */}
      <div className="p-4 border-b border-border bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <Icon name="Brain" size={16} className="text-background" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Zai AI Analysis</h3>
              <p className="text-xs text-text-secondary font-mono">Real-time interview insights</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            className="text-text-secondary hover:text-primary"
          >
            <Icon name="X" size={18} />
          </Button>
        </div>
        <div className="mt-2 flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
          <span className="text-xs text-success font-mono">AI Interviewer Active</span>
        </div>
      </div>
      <div className="p-4 space-y-6">
        {/* AI Interviewer Status */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-foreground flex items-center space-x-2">
            <Icon name="Bot" size={16} className="text-secondary" />
            <span>AI Interviewer Status</span>
          </h4>
          <div className="bg-gradient-to-r from-secondary/10 to-accent/10 rounded-lg p-3 border border-secondary/20">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center">
                <Icon name="Brain" size={20} className="text-background" />
              </div>
              <div>
                <p className="font-medium text-foreground">Zai AI Recruiter</p>
                <p className="text-xs text-text-secondary font-mono">Currently asking behavioral questions</p>
              </div>
            </div>
            <div className="mt-2 flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
              <span className="text-xs text-success font-mono">Processing candidate response</span>
            </div>
          </div>
        </div>

        {/* Real-time Emotion */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-foreground flex items-center space-x-2">
            <Icon name="Heart" size={16} className="text-accent" />
            <span>Current Emotion</span>
          </h4>
          <div className="bg-surface/50 rounded-lg p-3 border border-border">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Icon name={getEmotionIcon(analysisData?.emotion)} size={20} className="text-primary" />
              </div>
              <div>
                <p className="font-medium text-foreground capitalize">{analysisData?.emotion}</p>
                <p className="text-xs text-text-secondary font-mono">Detected 2s ago</p>
              </div>
            </div>
          </div>
        </div>

        {/* Engagement Metrics */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-foreground flex items-center space-x-2">
            <Icon name="Activity" size={16} className="text-secondary" />
            <span>Engagement Metrics</span>
          </h4>
          <div className="space-y-3">
            <div className="bg-surface/50 rounded-lg p-3 border border-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-text-secondary">Overall Engagement</span>
                <span className={`text-sm font-mono ${getScoreColor(analysisData?.engagement)}`}>
                  {Math.round(analysisData?.engagement)}%
                </span>
              </div>
              <div className="w-full bg-background rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500"
                  style={{ width: `${analysisData?.engagement}%` }}
                />
              </div>
            </div>

            <div className="bg-surface/50 rounded-lg p-3 border border-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-text-secondary">Confidence Level</span>
                <span className={`text-sm font-mono ${getScoreColor(analysisData?.confidence)}`}>
                  {Math.round(analysisData?.confidence)}%
                </span>
              </div>
              <div className="w-full bg-background rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-secondary to-accent h-2 rounded-full transition-all duration-500"
                  style={{ width: `${analysisData?.confidence}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Behavioral Analysis */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-foreground flex items-center space-x-2">
            <Icon name="Eye" size={16} className="text-accent" />
            <span>Behavioral Analysis</span>
          </h4>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-surface/50 rounded-lg p-2 border border-border text-center">
              <div className={`text-lg font-mono ${getScoreColor(realtimeMetrics?.eyeContact)}`}>
                {Math.round(realtimeMetrics?.eyeContact)}%
              </div>
              <div className="text-xs text-text-secondary">Eye Contact</div>
            </div>
            <div className="bg-surface/50 rounded-lg p-2 border border-border text-center">
              <div className={`text-lg font-mono ${getScoreColor(realtimeMetrics?.posture)}`}>
                {Math.round(realtimeMetrics?.posture)}%
              </div>
              <div className="text-xs text-text-secondary">Posture</div>
            </div>
            <div className="bg-surface/50 rounded-lg p-2 border border-border text-center">
              <div className={`text-lg font-mono ${getScoreColor(realtimeMetrics?.voiceClarity)}`}>
                {Math.round(realtimeMetrics?.voiceClarity)}%
              </div>
              <div className="text-xs text-text-secondary">Voice Clarity</div>
            </div>
            <div className="bg-surface/50 rounded-lg p-2 border border-border text-center">
              <div className="text-lg font-mono text-primary">
                {realtimeMetrics?.responseTime.toFixed(1)}s
              </div>
              <div className="text-xs text-text-secondary">Response Time</div>
            </div>
          </div>
        </div>

        {/* Keywords Detected */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-foreground flex items-center space-x-2">
            <Icon name="Hash" size={16} className="text-primary" />
            <span>Keywords Detected</span>
          </h4>
          <div className="flex flex-wrap gap-2">
            {analysisData?.keywords?.map((keyword, index) => (
              <span 
                key={index}
                className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full border border-primary/20 font-mono"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>

        {/* Sentiment Analysis */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-foreground flex items-center space-x-2">
            <Icon name="MessageCircle" size={16} className="text-secondary" />
            <span>Sentiment Analysis</span>
          </h4>
          <div className="bg-surface/50 rounded-lg p-3 border border-border">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
                <Icon name="TrendingUp" size={16} className="text-success" />
              </div>
              <div>
                <p className="font-medium text-success capitalize">{analysisData?.sentiment}</p>
                <p className="text-xs text-text-secondary font-mono">Overall tone</p>
              </div>
            </div>
          </div>
        </div>

        {/* AI Interview Insights */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-foreground flex items-center space-x-2">
            <Icon name="Lightbulb" size={16} className="text-warning" />
            <span>AI Interview Insights</span>
          </h4>
          <div className="bg-warning/10 rounded-lg p-3 border border-warning/20">
            <div className="space-y-2">
              <div className="flex items-start space-x-2">
                <Icon name="MessageSquare" size={14} className="text-warning mt-1" />
                <div>
                  <p className="text-sm font-medium text-foreground">Current Question</p>
                  <p className="text-xs text-text-secondary font-mono">
                    "Tell me about a time when you had to work with a difficult team member."
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <Icon name="Target" size={14} className="text-success mt-1" />
                <div>
                  <p className="text-sm font-medium text-foreground">AI Assessment</p>
                  <p className="text-xs text-text-secondary font-mono">
                    Looking for conflict resolution and communication skills
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-foreground flex items-center space-x-2">
            <Icon name="Lightbulb" size={16} className="text-warning" />
            <span>AI Recommendations</span>
          </h4>
          <div className="space-y-2">
            <div className="bg-warning/10 border border-warning/20 rounded-lg p-3">
              <p className="text-sm text-warning">
                Consider asking follow-up questions about React experience
              </p>
            </div>
            <div className="bg-success/10 border border-success/20 rounded-lg p-3">
              <p className="text-sm text-success">
                Candidate shows strong technical confidence
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAnalysisPanel;