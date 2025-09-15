import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const KeyInsightsPanel = ({ className = '' }) => {
  const insights = [
    {
      id: 1,
      type: 'strength',
      title: 'Exceptional Technical Communication',
      description: `Candidate demonstrated superior ability to explain complex technical concepts with clarity and confidence. Voice analysis shows consistent tone and pacing throughout technical discussions.`,
      confidence: 94,
      timestamp: '12:30 - 15:45',
      icon: 'TrendingUp',
      color: 'text-success',
      bgColor: 'bg-success/10',
      borderColor: 'border-success/20'
    },
    {
      id: 2,
      type: 'concern',
      title: 'Stress Response During Problem-Solving',
      description: `Elevated stress indicators detected during algorithmic problem-solving segment. Facial micro-expressions suggest uncertainty, though candidate recovered well.`,
      confidence: 87,
      timestamp: '08:15 - 10:30',
      icon: 'AlertTriangle',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      borderColor: 'border-warning/20'
    },
    {
      id: 3,
      type: 'strength',
      title: 'Strong Cultural Fit Indicators',
      description: `Behavioral analysis reveals high alignment with company values. Engagement levels peaked during team collaboration discussions, showing genuine enthusiasm.`,
      confidence: 91,
      timestamp: '16:00 - 18:30',
      icon: 'Users',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/20'
    },
    {
      id: 4,
      type: 'neutral',
      title: 'Average Leadership Presence',
      description: `Leadership-related responses show moderate confidence levels. Voice authority metrics align with industry averages for mid-level positions.`,
      confidence: 76,
      timestamp: '19:00 - 20:45',
      icon: 'Crown',
      color: 'text-text-secondary',
      bgColor: 'bg-surface/30',
      borderColor: 'border-border/50'
    }
  ];

  const overallScore = {
    recommendation: 'Strong Hire',
    score: 87,
    confidence: 92,
    reasoning: `Candidate demonstrates exceptional technical skills with strong communication abilities. Minor stress responses during problem-solving are within normal ranges and show good recovery patterns.`
  };

  const getScoreColor = (score) => {
    if (score >= 85) return 'text-success';
    if (score >= 70) return 'text-primary';
    if (score >= 55) return 'text-warning';
    return 'text-accent';
  };

  const getScoreBg = (score) => {
    if (score >= 85) return 'bg-success/10';
    if (score >= 70) return 'bg-primary/10';
    if (score >= 55) return 'bg-warning/10';
    return 'bg-accent/10';
  };

  return (
    <div className={`bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-accent to-warning rounded-lg flex items-center justify-center">
            <Icon name="Lightbulb" size={20} className="text-background" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">AI-Generated Insights</h3>
            <p className="text-sm text-text-secondary font-mono">Key findings and recommendations</p>
          </div>
        </div>
        <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
          Export Report
        </Button>
      </div>
      {/* Overall Recommendation */}
      <div className={`${getScoreBg(overallScore?.score)} border border-primary/20 rounded-lg p-4 mb-6`}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <Icon name="Award" size={16} className="text-background" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-foreground">{overallScore?.recommendation}</h4>
              <p className="text-sm text-text-secondary font-mono">Final recommendation</p>
            </div>
          </div>
          <div className="text-right">
            <div className={`text-2xl font-bold ${getScoreColor(overallScore?.score)}`}>
              {overallScore?.score}%
            </div>
            <div className="text-xs text-text-secondary font-mono">
              {overallScore?.confidence}% confidence
            </div>
          </div>
        </div>
        <p className="text-sm text-foreground leading-relaxed">
          {overallScore?.reasoning}
        </p>
      </div>
      {/* Individual Insights */}
      <div className="space-y-4">
        <h4 className="text-md font-semibold text-foreground mb-4">Detailed Analysis</h4>
        {insights?.map((insight) => (
          <div
            key={insight?.id}
            className={`${insight?.bgColor} border ${insight?.borderColor} rounded-lg p-4 transition-all duration-250 hover:shadow-glow-sm`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start space-x-3">
                <div className={`w-8 h-8 ${insight?.bgColor} border ${insight?.borderColor} rounded-lg flex items-center justify-center mt-1`}>
                  <Icon name={insight?.icon} size={16} className={insight?.color} />
                </div>
                <div className="flex-1">
                  <h5 className="text-md font-semibold text-foreground mb-1">
                    {insight?.title}
                  </h5>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {insight?.description}
                  </p>
                </div>
              </div>
              <div className="text-right ml-4">
                <div className={`text-lg font-bold ${insight?.color}`}>
                  {insight?.confidence}%
                </div>
                <div className="text-xs text-text-secondary font-mono">
                  confidence
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={14} className="text-text-secondary" />
                <span className="text-xs text-text-secondary font-mono">
                  {insight?.timestamp}
                </span>
              </div>
              <Button variant="ghost" size="sm" iconName="Play" iconPosition="left">
                Review Segment
              </Button>
            </div>
          </div>
        ))}
      </div>
      {/* Action Buttons */}
      <div className="flex items-center justify-between mt-6 pt-6 border-t border-border/50">
        <div className="flex items-center space-x-2">
          <Icon name="Brain" size={16} className="text-primary" />
          <span className="text-sm text-text-secondary font-mono">
            Analysis completed in 2.3 seconds
          </span>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm" iconName="RefreshCw" iconPosition="left">
            Re-analyze
          </Button>
          <Button variant="default" size="sm" iconName="Share" iconPosition="left">
            Share Insights
          </Button>
        </div>
      </div>
    </div>
  );
};

export default KeyInsightsPanel;