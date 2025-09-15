import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ComparisonToolsCard = ({ currentCandidate, availableCandidates }) => {
  const [selectedCandidates, setSelectedCandidates] = useState([]);
  const [comparisonView, setComparisonView] = useState('overview');

  const candidateOptions = availableCandidates?.map(candidate => ({
    value: candidate?.id,
    label: `${candidate?.name} - ${candidate?.position}`
  }));

  const comparisonMetrics = [
    { key: 'overallScore', label: 'Overall Score', type: 'score' },
    { key: 'technicalSkills', label: 'Technical Skills', type: 'score' },
    { key: 'communication', label: 'Communication', type: 'score' },
    { key: 'experience', label: 'Experience', type: 'text' },
    { key: 'education', label: 'Education', type: 'text' },
    { key: 'interviewCount', label: 'Interviews', type: 'number' }
  ];

  const handleCandidateSelect = (candidateIds) => {
    const candidates = availableCandidates?.filter(c => candidateIds?.includes(c?.id));
    setSelectedCandidates(candidates);
  };

  const getScoreColor = (score) => {
    if (score >= 8) return 'text-success';
    if (score >= 6) return 'text-warning';
    return 'text-destructive';
  };

  const getComparisonIcon = (current, other) => {
    if (current > other) return { icon: 'TrendingUp', color: 'text-success' };
    if (current < other) return { icon: 'TrendingDown', color: 'text-destructive' };
    return { icon: 'Minus', color: 'text-text-secondary' };
  };

  const renderMetricComparison = (metric, candidates) => {
    return (
      <div key={metric?.key} className="p-4 bg-surface/30 rounded-lg border border-border/50">
        <h4 className="font-medium text-foreground mb-3">{metric?.label}</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Current Candidate */}
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Icon name="User" size={20} className="text-primary" />
            </div>
            <p className="text-xs text-text-secondary mb-1">{currentCandidate?.name}</p>
            {metric?.type === 'score' ? (
              <p className={`text-lg font-bold ${getScoreColor(currentCandidate?.[metric?.key])}`}>
                {currentCandidate?.[metric?.key]}/10
              </p>
            ) : (
              <p className="text-sm text-foreground">{currentCandidate?.[metric?.key]}</p>
            )}
          </div>

          {/* Comparison Candidates */}
          {candidates?.slice(0, 2)?.map((candidate, index) => {
            const comparison = metric?.type === 'score' 
              ? getComparisonIcon(currentCandidate?.[metric?.key], candidate?.[metric?.key])
              : null;

            return (
              <div key={candidate?.id} className="text-center">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Icon name="Users" size={20} className="text-secondary" />
                </div>
                <p className="text-xs text-text-secondary mb-1">{candidate?.name}</p>
                <div className="flex items-center justify-center gap-2">
                  {metric?.type === 'score' ? (
                    <>
                      <p className={`text-lg font-bold ${getScoreColor(candidate?.[metric?.key])}`}>
                        {candidate?.[metric?.key]}/10
                      </p>
                      {comparison && (
                        <Icon name={comparison?.icon} size={16} className={comparison?.color} />
                      )}
                    </>
                  ) : (
                    <p className="text-sm text-foreground">{candidate?.[metric?.key]}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="glass rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Icon name="BarChart3" size={20} className="text-primary" />
          Candidate Comparison
        </h2>
        <div className="flex items-center gap-2">
          <Button
            variant={comparisonView === 'overview' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setComparisonView('overview')}
          >
            Overview
          </Button>
          <Button
            variant={comparisonView === 'detailed' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setComparisonView('detailed')}
          >
            Detailed
          </Button>
        </div>
      </div>
      {/* Candidate Selection */}
      <div className="mb-6">
        <Select
          label="Select candidates to compare"
          placeholder="Choose up to 2 candidates"
          options={candidateOptions}
          value={selectedCandidates?.map(c => c?.id)}
          onChange={handleCandidateSelect}
          multiple
          searchable
          className="mb-4"
        />
      </div>
      {selectedCandidates?.length === 0 ? (
        <div className="text-center py-8">
          <Icon name="BarChart3" size={48} className="text-text-secondary mx-auto mb-4" />
          <p className="text-text-secondary">Select candidates to start comparison</p>
          <p className="text-sm text-text-secondary mt-2">
            Compare skills, scores, and interview performance
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {comparisonView === 'overview' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {comparisonMetrics?.slice(0, 4)?.map(metric => 
                renderMetricComparison(metric, selectedCandidates)
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {comparisonMetrics?.map(metric => 
                renderMetricComparison(metric, selectedCandidates)
              )}
            </div>
          )}

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-3 pt-4 border-t border-border/50">
            <Button variant="outline" size="sm" iconName="FileText">
              Generate Report
            </Button>
            <Button variant="outline" size="sm" iconName="Share">
              Share Comparison
            </Button>
            <Button variant="outline" size="sm" iconName="Download">
              Export Data
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ComparisonToolsCard;