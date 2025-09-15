import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InterviewHistoryCard = ({ interviews }) => {
  const [expandedInterview, setExpandedInterview] = useState(null);

  const getInterviewTypeIcon = (type) => {
    const icons = {
      'Technical': 'Code',
      'HR': 'Users',
      'Behavioral': 'MessageCircle',
      'Final': 'Crown'
    };
    return icons?.[type] || 'Video';
  };

  const getScoreColor = (score) => {
    if (score >= 8) return 'text-success';
    if (score >= 6) return 'text-warning';
    return 'text-destructive';
  };

  const getEmotionColor = (emotion) => {
    const colors = {
      'Confident': 'text-success',
      'Nervous': 'text-warning',
      'Calm': 'text-primary',
      'Excited': 'text-accent',
      'Stressed': 'text-destructive'
    };
    return colors?.[emotion] || 'text-text-secondary';
  };

  const toggleExpanded = (interviewId) => {
    setExpandedInterview(expandedInterview === interviewId ? null : interviewId);
  };

  return (
    <div className="glass rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Icon name="History" size={20} className="text-primary" />
          Interview History
        </h2>
        <div className="text-sm text-text-secondary">
          {interviews?.length} interviews completed
        </div>
      </div>
      <div className="space-y-4">
        {interviews?.map((interview) => (
          <div key={interview?.id} className="border border-border/50 rounded-lg overflow-hidden">
            <div className="p-4 bg-surface/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name={getInterviewTypeIcon(interview?.type)} size={18} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{interview?.type} Interview</h3>
                    <div className="flex items-center gap-4 text-sm text-text-secondary">
                      <span>{interview?.date}</span>
                      <span>{interview?.duration}</span>
                      <span>with {interview?.interviewer}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className={`text-lg font-bold ${getScoreColor(interview?.score)}`}>
                      {interview?.score}/10
                    </div>
                    <div className="text-xs text-text-secondary">Overall Score</div>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleExpanded(interview?.id)}
                    className="w-8 h-8"
                  >
                    <Icon 
                      name={expandedInterview === interview?.id ? "ChevronUp" : "ChevronDown"} 
                      size={16} 
                    />
                  </Button>
                </div>
              </div>
            </div>

            {expandedInterview === interview?.id && (
              <div className="p-4 border-t border-border/50">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                  {/* AI Analysis */}
                  <div className="space-y-3">
                    <h4 className="font-medium text-foreground flex items-center gap-2">
                      <Icon name="Brain" size={16} className="text-secondary" />
                      AI Analysis
                    </h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-text-secondary">Confidence</span>
                        <span className="text-sm font-medium text-foreground">{interview?.analysis?.confidence}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-text-secondary">Communication</span>
                        <span className="text-sm font-medium text-foreground">{interview?.analysis?.communication}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-text-secondary">Technical Skills</span>
                        <span className="text-sm font-medium text-foreground">{interview?.analysis?.technical}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Emotions Detected */}
                  <div className="space-y-3">
                    <h4 className="font-medium text-foreground flex items-center gap-2">
                      <Icon name="Heart" size={16} className="text-accent" />
                      Emotions
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {interview?.emotions?.map((emotion, index) => (
                        <span
                          key={index}
                          className={`px-2 py-1 rounded-full text-xs font-medium bg-surface/50 ${getEmotionColor(emotion)}`}
                        >
                          {emotion}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Highlights */}
                  <div className="space-y-3">
                    <h4 className="font-medium text-foreground flex items-center gap-2">
                      <Icon name="Lightbulb" size={16} className="text-warning" />
                      Key Highlights
                    </h4>
                    <ul className="space-y-1">
                      {interview?.highlights?.map((highlight, index) => (
                        <li key={index} className="text-sm text-text-secondary flex items-start gap-2">
                          <Icon name="ArrowRight" size={12} className="text-primary mt-1 flex-shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Feedback */}
                <div className="pt-4 border-t border-border/50">
                  <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                    <Icon name="MessageSquare" size={16} className="text-primary" />
                    Interviewer Feedback
                  </h4>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {interview?.feedback}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm" iconName="Play">
                    Watch Recording
                  </Button>
                  <Button variant="ghost" size="sm" iconName="Download">
                    Download Report
                  </Button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default InterviewHistoryCard;