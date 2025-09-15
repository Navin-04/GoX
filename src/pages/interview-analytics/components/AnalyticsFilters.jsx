import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const AnalyticsFilters = ({ className = '', onFiltersChange }) => {
  const [filters, setFilters] = useState({
    dateRange: 'last-7-days',
    interviewType: 'all',
    position: 'all',
    department: 'all',
    scoreRange: { min: 0, max: 100 },
    emotionFilters: [],
    behaviorFilters: [],
    confidenceLevel: 'all'
  });

  const [isExpanded, setIsExpanded] = useState(false);

  const dateRangeOptions = [
    { value: 'today', label: 'Today' },
    { value: 'last-7-days', label: 'Last 7 Days' },
    { value: 'last-30-days', label: 'Last 30 Days' },
    { value: 'last-3-months', label: 'Last 3 Months' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const interviewTypeOptions = [
    { value: 'all', label: 'All Interview Types' },
    { value: 'technical', label: 'Technical Interviews' },
    { value: 'behavioral', label: 'Behavioral Interviews' },
    { value: 'cultural-fit', label: 'Cultural Fit' },
    { value: 'final-round', label: 'Final Round' }
  ];

  const positionOptions = [
    { value: 'all', label: 'All Positions' },
    { value: 'senior-developer', label: 'Senior Developer' },
    { value: 'full-stack-engineer', label: 'Full Stack Engineer' },
    { value: 'frontend-developer', label: 'Frontend Developer' },
    { value: 'backend-developer', label: 'Backend Developer' },
    { value: 'devops-engineer', label: 'DevOps Engineer' },
    { value: 'product-manager', label: 'Product Manager' }
  ];

  const departmentOptions = [
    { value: 'all', label: 'All Departments' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'product', label: 'Product' },
    { value: 'design', label: 'Design' },
    { value: 'data-science', label: 'Data Science' },
    { value: 'marketing', label: 'Marketing' }
  ];

  const confidenceLevelOptions = [
    { value: 'all', label: 'All Confidence Levels' },
    { value: 'high', label: 'High (85%+)' },
    { value: 'medium', label: 'Medium (70-84%)' },
    { value: 'low', label: 'Low (<70%)' }
  ];

  const emotionFilterOptions = [
    { value: 'confidence', label: 'High Confidence' },
    { value: 'stress', label: 'Stress Indicators' },
    { value: 'engagement', label: 'High Engagement' },
    { value: 'authenticity', label: 'Authenticity Markers' },
    { value: 'enthusiasm', label: 'Enthusiasm Peaks' }
  ];

  const behaviorFilterOptions = [
    { value: 'eye-contact', label: 'Strong Eye Contact' },
    { value: 'posture', label: 'Good Posture' },
    { value: 'gestures', label: 'Effective Gestures' },
    { value: 'voice-clarity', label: 'Clear Speech' },
    { value: 'response-time', label: 'Quick Response' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange?.(newFilters);
  };

  const handleEmotionFilterChange = (value, checked) => {
    const newEmotionFilters = checked
      ? [...filters?.emotionFilters, value]
      : filters?.emotionFilters?.filter(f => f !== value);
    
    handleFilterChange('emotionFilters', newEmotionFilters);
  };

  const handleBehaviorFilterChange = (value, checked) => {
    const newBehaviorFilters = checked
      ? [...filters?.behaviorFilters, value]
      : filters?.behaviorFilters?.filter(f => f !== value);
    
    handleFilterChange('behaviorFilters', newBehaviorFilters);
  };

  const resetFilters = () => {
    const defaultFilters = {
      dateRange: 'last-7-days',
      interviewType: 'all',
      position: 'all',
      department: 'all',
      scoreRange: { min: 0, max: 100 },
      emotionFilters: [],
      behaviorFilters: [],
      confidenceLevel: 'all'
    };
    setFilters(defaultFilters);
    onFiltersChange?.(defaultFilters);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters?.dateRange !== 'last-7-days') count++;
    if (filters?.interviewType !== 'all') count++;
    if (filters?.position !== 'all') count++;
    if (filters?.department !== 'all') count++;
    if (filters?.scoreRange?.min > 0 || filters?.scoreRange?.max < 100) count++;
    if (filters?.emotionFilters?.length > 0) count++;
    if (filters?.behaviorFilters?.length > 0) count++;
    if (filters?.confidenceLevel !== 'all') count++;
    return count;
  };

  return (
    <div className={`bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <Icon name="Filter" size={20} className="text-background" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Analytics Filters</h3>
            <p className="text-sm text-text-secondary font-mono">
              Refine your analysis scope
              {getActiveFiltersCount() > 0 && (
                <span className="ml-2 text-primary">
                  ({getActiveFiltersCount()} active)
                </span>
              )}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={resetFilters}
            iconName="RotateCcw"
            iconPosition="left"
          >
            Reset
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
          >
            {isExpanded ? 'Less' : 'More'} Filters
          </Button>
        </div>
      </div>
      {/* Basic Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Select
          label="Date Range"
          options={dateRangeOptions}
          value={filters?.dateRange}
          onChange={(value) => handleFilterChange('dateRange', value)}
        />
        <Select
          label="Interview Type"
          options={interviewTypeOptions}
          value={filters?.interviewType}
          onChange={(value) => handleFilterChange('interviewType', value)}
        />
        <Select
          label="Position"
          options={positionOptions}
          value={filters?.position}
          onChange={(value) => handleFilterChange('position', value)}
          searchable
        />
        <Select
          label="Department"
          options={departmentOptions}
          value={filters?.department}
          onChange={(value) => handleFilterChange('department', value)}
        />
      </div>
      {/* Expanded Filters */}
      {isExpanded && (
        <div className="space-y-6 pt-6 border-t border-border/50">
          {/* Score Range */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground">Score Range</h4>
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Minimum Score"
                type="number"
                min={0}
                max={100}
                value={filters?.scoreRange?.min}
                onChange={(e) => handleFilterChange('scoreRange', {
                  ...filters?.scoreRange,
                  min: parseInt(e?.target?.value) || 0
                })}
                placeholder="0"
              />
              <Input
                label="Maximum Score"
                type="number"
                min={0}
                max={100}
                value={filters?.scoreRange?.max}
                onChange={(e) => handleFilterChange('scoreRange', {
                  ...filters?.scoreRange,
                  max: parseInt(e?.target?.value) || 100
                })}
                placeholder="100"
              />
            </div>
          </div>

          {/* Confidence Level */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground">Analysis Confidence</h4>
            <Select
              options={confidenceLevelOptions}
              value={filters?.confidenceLevel}
              onChange={(value) => handleFilterChange('confidenceLevel', value)}
              placeholder="Select confidence level"
            />
          </div>

          {/* Emotion Filters */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground">Emotion Indicators</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {emotionFilterOptions?.map((option) => (
                <Checkbox
                  key={option?.value}
                  label={option?.label}
                  checked={filters?.emotionFilters?.includes(option?.value)}
                  onChange={(e) => handleEmotionFilterChange(option?.value, e?.target?.checked)}
                />
              ))}
            </div>
          </div>

          {/* Behavior Filters */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground">Behavioral Patterns</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {behaviorFilterOptions?.map((option) => (
                <Checkbox
                  key={option?.value}
                  label={option?.label}
                  checked={filters?.behaviorFilters?.includes(option?.value)}
                  onChange={(e) => handleBehaviorFilterChange(option?.value, e?.target?.checked)}
                />
              ))}
            </div>
          </div>
        </div>
      )}
      {/* Quick Filter Presets */}
      <div className="flex items-center justify-between mt-6 pt-6 border-t border-border/50">
        <div className="flex items-center space-x-2">
          <Icon name="Zap" size={16} className="text-primary" />
          <span className="text-sm text-text-secondary font-mono">Quick Presets:</span>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              const preset = {
                ...filters,
                interviewType: 'technical',
                scoreRange: { min: 80, max: 100 },
                emotionFilters: ['confidence', 'engagement']
              };
              setFilters(preset);
              onFiltersChange?.(preset);
            }}
          >
            High Performers
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              const preset = {
                ...filters,
                emotionFilters: ['stress'],
                behaviorFilters: ['response-time'],
                confidenceLevel: 'low'
              };
              setFilters(preset);
              onFiltersChange?.(preset);
            }}
          >
            Areas of Concern
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              const preset = {
                ...filters,
                dateRange: 'today',
                interviewType: 'all',
                confidenceLevel: 'high'
              };
              setFilters(preset);
              onFiltersChange?.(preset);
            }}
          >
            Today's Best
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsFilters;