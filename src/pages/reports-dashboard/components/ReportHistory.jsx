import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ReportHistory = ({ onRegenerate, onShare }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');

  const reportHistory = [
    {
      id: 'rpt_001',
      name: 'Q3 Hiring Pipeline Analysis',
      template: 'hiring-pipeline',
      createdAt: '2024-09-14T10:30:00Z',
      createdBy: 'Sarah Johnson',
      format: 'pdf',
      size: '3.2 MB',
      downloads: 12,
      status: 'completed',
      filters: {
        dateRange: 'last-3-months',
        department: 'engineering',
        candidatePool: 'all'
      }
    },
    {
      id: 'rpt_002',
      name: 'Interview Performance Summary - August',
      template: 'interview-performance',
      createdAt: '2024-09-01T14:15:00Z',
      createdBy: 'Michael Chen',
      format: 'excel',
      size: '5.8 MB',
      downloads: 8,
      status: 'completed',
      filters: {
        dateRange: 'last-30-days',
        department: 'product',
        interviewType: 'technical'
      }
    },
    {
      id: 'rpt_003',
      name: 'AI Insights Compilation - July',
      template: 'ai-insights',
      createdAt: '2024-08-15T09:45:00Z',
      createdBy: 'Emily Davis',
      format: 'dashboard-link',
      size: '1.1 MB',
      downloads: 25,
      status: 'completed',
      filters: {
        dateRange: 'custom',
        candidatePool: 'interviewed',
        metrics: ['emotion-analysis', 'conversation-quality']
      }
    },
    {
      id: 'rpt_004',
      name: 'Custom Analytics Report',
      template: 'custom-builder',
      createdAt: '2024-09-13T16:20:00Z',
      createdBy: 'James Wilson',
      format: 'pdf',
      size: '2.7 MB',
      downloads: 3,
      status: 'generating',
      filters: {
        dateRange: 'last-7-days',
        department: 'design',
        scoreRange: 'excellent'
      }
    }
  ];

  const getStatusColor = (status) => {
    const colorMap = {
      'completed': 'text-success',
      'generating': 'text-warning',
      'failed': 'text-error'
    };
    return colorMap?.[status] || 'text-text-secondary';
  };

  const getStatusIcon = (status) => {
    const iconMap = {
      'completed': 'CheckCircle',
      'generating': 'Clock',
      'failed': 'XCircle'
    };
    return iconMap?.[status] || 'Circle';
  };

  const getFormatIcon = (format) => {
    const iconMap = {
      'pdf': 'FileText',
      'excel': 'Sheet',
      'dashboard-link': 'Link',
      'powerpoint': 'Presentation'
    };
    return iconMap?.[format] || 'File';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredReports = reportHistory?.filter(report =>
    report?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    report?.createdBy?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-secondary/20 rounded-lg flex items-center justify-center">
            <Icon name="History" size={18} className="text-secondary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Report History</h3>
            <p className="text-text-secondary text-sm">Previously generated reports</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <Input
            placeholder="Search reports..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
            className="w-64"
          />
          <Button
            variant="outline"
            size="sm"
            iconName="Filter"
            iconPosition="left"
          >
            Filter
          </Button>
        </div>
      </div>
      {/* Reports List */}
      <div className="space-y-4">
        {filteredReports?.map((report) => (
          <div
            key={report?.id}
            className="bg-surface/30 border border-border/50 rounded-lg p-4 hover:bg-surface/50 transition-all duration-200"
          >
            <div className="flex items-start justify-between">
              {/* Report Info */}
              <div className="flex items-start space-x-4 flex-1">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Icon name={getFormatIcon(report?.format)} size={20} className="text-primary" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-1">
                    <h4 className="font-medium text-foreground">{report?.name}</h4>
                    <div className={`flex items-center space-x-1 text-sm ${getStatusColor(report?.status)}`}>
                      <Icon name={getStatusIcon(report?.status)} size={14} />
                      <span className="capitalize">{report?.status}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-text-secondary mb-2">
                    <span>Created by {report?.createdBy}</span>
                    <span>•</span>
                    <span>{formatDate(report?.createdAt)}</span>
                    <span>•</span>
                    <span>{report?.size}</span>
                    <span>•</span>
                    <span>{report?.downloads} downloads</span>
                  </div>
                  
                  {/* Filter Tags */}
                  <div className="flex items-center space-x-2">
                    {Object.entries(report?.filters)?.slice(0, 3)?.map(([key, value]) => (
                      <span
                        key={key}
                        className="px-2 py-1 bg-surface text-xs text-text-secondary rounded-full border border-border/50"
                      >
                        {key}: {Array.isArray(value) ? value?.join(', ') : value}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-2 ml-4">
                {report?.status === 'completed' && (
                  <>
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Download"
                      className="text-text-secondary hover:text-primary"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Share"
                      onClick={() => onShare(report)}
                      className="text-text-secondary hover:text-primary"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="RotateCcw"
                      onClick={() => onRegenerate(report)}
                      className="text-text-secondary hover:text-primary"
                    />
                  </>
                )}
                
                {report?.status === 'generating' && (
                  <div className="flex items-center space-x-2 text-warning">
                    <div className="w-4 h-4 border-2 border-warning border-t-transparent rounded-full animate-spin" />
                    <span className="text-sm">Processing...</span>
                  </div>
                )}
                
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="MoreVertical"
                  className="text-text-secondary hover:text-primary"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Empty State */}
      {filteredReports?.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Search" size={32} className="text-text-secondary" />
          </div>
          <h4 className="text-lg font-semibold text-foreground mb-2">No reports found</h4>
          <p className="text-text-secondary">
            {searchTerm ? 'Try adjusting your search terms' : 'Generate your first report to see it here'}
          </p>
        </div>
      )}
      {/* Footer */}
      <div className="flex items-center justify-between pt-4 mt-6 border-t border-border">
        <div className="text-sm text-text-secondary">
          Showing {filteredReports?.length} of {reportHistory?.length} reports
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" iconName="ChevronLeft" disabled />
          <span className="text-sm text-text-secondary px-2">1 of 1</span>
          <Button variant="ghost" size="sm" iconName="ChevronRight" disabled />
        </div>
      </div>
    </div>
  );
};

export default ReportHistory;