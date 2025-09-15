import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const QuestionBankPanel = ({ isVisible, onToggle }) => {
  const [activeTab, setActiveTab] = useState('questions');
  const [searchQuery, setSearchQuery] = useState('');
  const [notes, setNotes] = useState('');
  const [criteriaScores, setCriteriaScores] = useState([0, 0, 0, 0, 0]);
  const [strongCandidate, setStrongCandidate] = useState(false);
  const [flagged, setFlagged] = useState(false);
  const [followUp, setFollowUp] = useState(false);

  const questionCategories = [
    {
      id: 'technical',
      name: 'Technical',
      icon: 'Code',
      questions: [
        {
          id: 1,
          question: "Explain the difference between React functional and class components.",
          difficulty: 'intermediate',
          category: 'React',
          estimatedTime: '5-7 min'
        },
        {
          id: 2,
          question: "How do you optimize React application performance?",
          difficulty: 'advanced',
          category: 'Performance',
          estimatedTime: '8-10 min'
        },
        {
          id: 3,
          question: "Describe your experience with state management libraries.",
          difficulty: 'intermediate',
          category: 'State Management',
          estimatedTime: '6-8 min'
        }
      ]
    },
    {
      id: 'behavioral',
      name: 'Behavioral',
      icon: 'Users',
      questions: [
        {
          id: 4,
          question: "Tell me about a challenging project you worked on recently.",
          difficulty: 'general',
          category: 'Experience',
          estimatedTime: '8-10 min'
        },
        {
          id: 5,
          question: "How do you handle tight deadlines and pressure?",
          difficulty: 'general',
          category: 'Work Style',
          estimatedTime: '5-7 min'
        },
        {
          id: 6,
          question: "Describe a time when you had to learn a new technology quickly.",
          difficulty: 'general',
          category: 'Learning',
          estimatedTime: '6-8 min'
        }
      ]
    }
  ];

  const evaluationCriteria = [
    {
      id: 1,
      criteria: 'Technical Knowledge',
      weight: 30,
      score: 0,
      notes: ''
    },
    {
      id: 2,
      criteria: 'Problem Solving',
      weight: 25,
      score: 0,
      notes: ''
    },
    {
      id: 3,
      criteria: 'Communication',
      weight: 20,
      score: 0,
      notes: ''
    },
    {
      id: 4,
      criteria: 'Cultural Fit',
      weight: 15,
      score: 0,
      notes: ''
    },
    {
      id: 5,
      criteria: 'Experience Relevance',
      weight: 10,
      score: 0,
      notes: ''
    }
  ];

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'text-success';
      case 'intermediate': return 'text-warning';
      case 'advanced': return 'text-destructive';
      default: return 'text-text-secondary';
    }
  };

  const filteredQuestions = questionCategories?.flatMap(category => 
    category?.questions?.filter(q => 
      q?.question?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      q?.category?.toLowerCase()?.includes(searchQuery?.toLowerCase())
    )
  );

  if (!isVisible) return null;

  return (
    <div className="w-80 bg-card border-l border-border h-full overflow-y-auto">
      {/* Header */}
      <div className="p-4 border-b border-border bg-surface/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon name="BookOpen" size={20} className="text-secondary" />
            <h3 className="font-semibold text-foreground">Interview Tools</h3>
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
      </div>
      {/* Tabs */}
      <div className="flex border-b border-border">
        <button
          onClick={() => setActiveTab('questions')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'questions' ?'text-primary border-b-2 border-primary bg-primary/5' :'text-text-secondary hover:text-foreground'
          }`}
        >
          Questions
        </button>
        <button
          onClick={() => setActiveTab('evaluation')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'evaluation' ?'text-primary border-b-2 border-primary bg-primary/5' :'text-text-secondary hover:text-foreground'
          }`}
        >
          Evaluation
        </button>
        <button
          onClick={() => setActiveTab('notes')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'notes' ?'text-primary border-b-2 border-primary bg-primary/5' :'text-text-secondary hover:text-foreground'
          }`}
        >
          Notes
        </button>
      </div>
      <div className="p-4">
        {/* Questions Tab */}
        {activeTab === 'questions' && (
          <div className="space-y-4">
            {/* Search */}
            <Input
              type="search"
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              className="mb-4"
            />

            {/* Question Categories */}
            <div className="space-y-4">
              {questionCategories?.map(category => (
                <div key={category?.id} className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Icon name={category?.icon} size={16} className="text-primary" />
                    <h4 className="font-medium text-foreground">{category?.name}</h4>
                  </div>
                  
                  <div className="space-y-2">
                    {category?.questions?.filter(q => 
                        q?.question?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                        q?.category?.toLowerCase()?.includes(searchQuery?.toLowerCase())
                      )?.map(question => (
                        <div 
                          key={question?.id}
                          className="bg-surface/50 rounded-lg p-3 border border-border hover:border-primary/20 transition-colors cursor-pointer"
                        >
                          <p className="text-sm text-foreground mb-2">{question?.question}</p>
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center space-x-2">
                              <span className={`font-mono ${getDifficultyColor(question?.difficulty)}`}>
                                {question?.difficulty}
                              </span>
                              <span className="text-text-secondary">•</span>
                              <span className="text-text-secondary">{question?.category}</span>
                            </div>
                            <span className="text-text-secondary font-mono">
                              {question?.estimatedTime}
                            </span>
                          </div>
                        </div>
                      ))
                    }
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Evaluation Tab */}
        {activeTab === 'evaluation' && (
          <div className="space-y-4">
            <div className="bg-surface/50 rounded-lg p-3 border border-border">
              <h4 className="font-medium text-foreground mb-3">Evaluation Criteria</h4>
              <div className="space-y-3">
                {evaluationCriteria?.map((criteria, idx) => (
                  <div key={criteria?.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-foreground">{criteria?.criteria}</span>
                      <span className="text-xs text-text-secondary font-mono">
                        Weight: {criteria?.weight}%
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      {[1, 2, 3, 4, 5]?.map(score => (
                        <button
                          key={score}
                          className={`w-8 h-8 rounded-full border-2 text-xs font-mono transition-colors focus:outline-none ${
                            score <= criteriaScores[idx]
                              ? 'bg-primary border-primary text-background' :'border-border text-text-secondary hover:border-primary/50'
                          }`}
                          onClick={() => {
                            const newScores = [...criteriaScores];
                            newScores[idx] = score;
                            setCriteriaScores(newScores);
                          }}
                          aria-label={`Mark ${criteria?.criteria} as ${score}`}
                        >
                          {score}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-2">
              <Button 
                variant={strongCandidate ? "primary" : "outline"} 
                className="w-full justify-start" 
                onClick={() => setStrongCandidate(v => !v)}
              >
                <Icon name="Star" size={16} className="mr-2" />
                {strongCandidate ? "Marked as Strong Candidate" : "Mark as Strong Candidate"}
              </Button>
              <Button 
                variant={flagged ? "primary" : "outline"} 
                className="w-full justify-start" 
                onClick={() => setFlagged(v => !v)}
              >
                <Icon name="Flag" size={16} className="mr-2" />
                {flagged ? "Flagged for Review" : "Flag for Review"}
              </Button>
              <Button 
                variant={followUp ? "primary" : "outline"} 
                className="w-full justify-start" 
                onClick={() => setFollowUp(v => !v)}
              >
                <Icon name="Clock" size={16} className="mr-2" />
                {followUp ? "Follow-up Scheduled" : "Schedule Follow-up"}
              </Button>
            </div>
          </div>
        )}

        {/* Notes Tab */}
        {activeTab === 'notes' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Interview Notes</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e?.target?.value)}
                placeholder="Add your notes here..."
                className="w-full h-40 px-3 py-2 bg-surface border border-border rounded-lg text-foreground placeholder-text-secondary resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            {/* Timestamp Notes */}
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-foreground">Timestamped Notes</h4>
              <div className="space-y-2">
                <div className="bg-surface/50 rounded-lg p-2 border border-border">
                  <div className="flex items-start justify-between">
                    <p className="text-sm text-foreground">Strong technical response about React hooks</p>
                    <span className="text-xs text-text-secondary font-mono">12:34</span>
                  </div>
                </div>
                <div className="bg-surface/50 rounded-lg p-2 border border-border">
                  <div className="flex items-start justify-between">
                    <p className="text-sm text-foreground">Good communication skills demonstrated</p>
                    <span className="text-xs text-text-secondary font-mono">15:22</span>
                  </div>
                </div>
              </div>
            </div>

            <Button variant="outline" className="w-full">
              <Icon name="Plus" size={16} className="mr-2" />
              Add Timestamp Note
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionBankPanel;