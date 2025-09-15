import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const FilterPanel = ({ filters, onFiltersChange, onApplyFilters, onClearFilters }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [showAppliedPopup, setShowAppliedPopup] = useState(false);

  const dateRangeOptions = [
    { value: 'last-7-days', label: 'Last 7 days' },
    { value: 'last-30-days', label: 'Last 30 days' },
    { value: 'last-3-months', label: 'Last 3 months' },
    { value: 'last-6-months', label: 'Last 6 months' },
    { value: 'last-year', label: 'Last year' },
    { value: 'custom', label: 'Custom range' }
  ];

  const candidatePoolOptions = [
    { value: 'all', label: 'All candidates' },
    { value: 'active', label: 'Active candidates' },
    { value: 'shortlisted', label: 'Shortlisted' },
    { value: 'interviewed', label: 'Interviewed' },
    { value: 'hired', label: 'Hired' },
    { value: 'rejected', label: 'Rejected' }
  ];

  const interviewTypeOptions = [
    { value: 'all', label: 'All interview types' },
    { value: 'technical', label: 'Technical interviews' },
    { value: 'behavioral', label: 'Behavioral interviews' },
    { value: 'cultural-fit', label: 'Cultural fit interviews' },
    { value: 'final-round', label: 'Final round interviews' }
  ];

  const metricsOptions = [
    { value: 'emotion-analysis', label: 'Emotion analysis' },
    { value: 'conversation-quality', label: 'Conversation quality' },
    { value: 'technical-skills', label: 'Technical skills' },
    { value: 'communication', label: 'Communication' },
    { value: 'confidence-level', label: 'Confidence level' },
    { value: 'engagement-score', label: 'Engagement score' }
  ];

  const departmentOptions = [
    { value: 'all', label: 'All departments' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'product', label: 'Product' },
    { value: 'design', label: 'Design' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'sales', label: 'Sales' },
    { value: 'hr', label: 'Human Resources' }
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const handleApplyFiltersClick = () => {
    onApplyFilters();
    setShowAppliedPopup(true);
    setTimeout(() => setShowAppliedPopup(false), 1500);
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
            <Icon name="Filter" size={18} className="text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Report Filters</h3>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-text-secondary hover:text-primary"
        >
          <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={20} />
        </Button>
      </div>
      {/* Filter Content */}
      {isExpanded && (
        <div className="space-y-6">
          {/* Date Range */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Date Range"
              options={dateRangeOptions}
              value={filters?.dateRange}
              onChange={(value) => handleFilterChange('dateRange', value)}
              className="w-full"
            />
            
            {filters?.dateRange === 'custom' && (
              <div className="grid grid-cols-2 gap-2">
                <Input
                  type="date"
                  label="Start Date"
                  value={filters?.startDate}
                  onChange={(e) => handleFilterChange('startDate', e?.target?.value)}
                />
                <Input
                  type="date"
                  label="End Date"
                  value={filters?.endDate}
                  onChange={(e) => handleFilterChange('endDate', e?.target?.value)}
                />
              </div>
            )}
          </div>

          {/* Candidate Pool & Interview Type */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Candidate Pool"
              options={candidatePoolOptions}
              value={filters?.candidatePool}
              onChange={(value) => handleFilterChange('candidatePool', value)}
            />
            
            <Select
              label="Interview Type"
              options={interviewTypeOptions}
              value={filters?.interviewType}
              onChange={(value) => handleFilterChange('interviewType', value)}
            />
          </div>

          {/* Department & Position */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Department"
              options={departmentOptions}
              value={filters?.department}
              onChange={(value) => handleFilterChange('department', value)}
            />
            
            <Input
              label="Position/Role"
              placeholder="e.g., Senior Developer, Product Manager"
              value={filters?.position}
              onChange={(e) => handleFilterChange('position', e?.target?.value)}
            />
          </div>

          {/* Metrics Selection */}
          <div>
            <Select
              label="Specific Metrics"
              description="Select metrics to include in the report"
              options={metricsOptions}
              value={filters?.metrics}
              onChange={(value) => handleFilterChange('metrics', value)}
              multiple
              searchable
              clearable
            />
          </div>

          {/* Interviewer Filter */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Interviewer Name"
              placeholder="Filter by interviewer"
              value={filters?.interviewer}
              onChange={(e) => handleFilterChange('interviewer', e?.target?.value)}
            />
            
            <Select
              label="Score Range"
              options={[
                { value: 'all', label: 'All scores' },
                { value: 'excellent', label: 'Excellent (90-100)' },
                { value: 'good', label: 'Good (70-89)' },
                { value: 'average', label: 'Average (50-69)' },
                { value: 'below-average', label: 'Below Average (<50)' }
              ]}
              value={filters?.scoreRange}
              onChange={(value) => handleFilterChange('scoreRange', value)}
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-border">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center space-x-2 text-sm text-text-secondary">
                <Icon name="Info" size={16} />
                <span>Filters will be applied to all report sections</span>
              </div>
              <div className="flex items-center space-x-3 md:ml-auto">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClearFilters}
                  iconName="RotateCcw"
                  iconPosition="left"
                >
                  Clear All
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  onClick={handleApplyFiltersClick}
                  iconName="Check"
                  className="shadow-glow-sm"
                  aria-label="Apply Filters"
                />
      {showAppliedPopup && (
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 bg-success/90 text-background px-5 py-3 rounded-xl shadow-lg animate-fade-in">
          <span className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
          <span className="font-semibold">Applied</span>
        </div>
      )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterPanel;