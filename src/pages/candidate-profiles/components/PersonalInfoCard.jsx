import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PersonalInfoCard = ({ candidate }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const personalDetails = [
    { label: 'Email', value: candidate?.email, icon: 'Mail', copyable: true },
    { label: 'Phone', value: candidate?.phone, icon: 'Phone', copyable: true },
    { label: 'LinkedIn', value: candidate?.linkedin, icon: 'Linkedin', copyable: true },
    { label: 'Experience', value: candidate?.experience, icon: 'Briefcase' },
    { label: 'Education', value: candidate?.education, icon: 'GraduationCap' },
    { label: 'Current Salary', value: candidate?.currentSalary, icon: 'DollarSign' },
    { label: 'Expected Salary', value: candidate?.expectedSalary, icon: 'TrendingUp' },
    { label: 'Notice Period', value: candidate?.noticePeriod, icon: 'Clock' }
  ];

  const handleCopy = (text) => {
    navigator.clipboard?.writeText(text);
  };

  return (
    <div className="glass rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Icon name="User" size={20} className="text-primary" />
          Personal Information
        </h2>
        <Button
          variant="ghost"
          size="sm"
          iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? 'Collapse' : 'Expand'}
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {personalDetails?.slice(0, isExpanded ? personalDetails?.length : 4)?.map((detail, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-surface/50 rounded-lg border border-border/50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name={detail?.icon} size={16} className="text-primary" />
              </div>
              <div>
                <p className="text-xs text-text-secondary font-mono uppercase tracking-wide">
                  {detail?.label}
                </p>
                <p className="text-sm font-medium text-foreground">
                  {detail?.value}
                </p>
              </div>
            </div>
            
            {detail?.copyable && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleCopy(detail?.value)}
                className="w-8 h-8 text-text-secondary hover:text-primary"
              >
                <Icon name="Copy" size={14} />
              </Button>
            )}
          </div>
        ))}
      </div>
      {!isExpanded && personalDetails?.length > 4 && (
        <div className="mt-4 text-center">
          <Button
            variant="ghost"
            size="sm"
            iconName="Plus"
            onClick={() => setIsExpanded(true)}
            className="text-text-secondary hover:text-primary"
          >
            Show {personalDetails?.length - 4} more details
          </Button>
        </div>
      )}
    </div>
  );
};

export default PersonalInfoCard;