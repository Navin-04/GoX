import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ExportPanel = ({ selectedTemplate, onExport }) => {
  const [exportSettings, setExportSettings] = useState({
    format: 'pdf',
    includeCharts: true,
    includeRawData: false,
    includeInsights: true,
    brandedFormat: true,
    recipients: '',
    fileName: '',
    schedule: 'none'
  });

  const [isExporting, setIsExporting] = useState(false);

  const formatOptions = [
    { value: 'pdf', label: 'PDF Report', description: 'Professional formatted document' },
    { value: 'excel', label: 'Excel Spreadsheet', description: 'Raw data with charts' },
    { value: 'dashboard-link', label: 'Shareable Dashboard', description: 'Interactive web link' },
    { value: 'powerpoint', label: 'PowerPoint Presentation', description: 'Slide-ready format' }
  ];

  const scheduleOptions = [
    { value: 'none', label: 'One-time export' },
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'quarterly', label: 'Quarterly' }
  ];

  const handleSettingChange = (key, value) => {
    setExportSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleExport = async () => {
    setIsExporting(true);
    
    // Simulate export process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    onExport(exportSettings);
    setIsExporting(false);
  };

  const getFormatIcon = (format) => {
    const iconMap = {
      'pdf': 'FileText',
      'excel': 'Sheet',
      'dashboard-link': 'Link',
      'powerpoint': 'Presentation'
    };
    return iconMap?.[format] || 'Download';
  };

  const estimatedFileSize = () => {
    let size = 2.5; // Base size in MB
    if (exportSettings?.includeCharts) size += 1.2;
    if (exportSettings?.includeRawData) size += 3.8;
    if (exportSettings?.includeInsights) size += 0.8;
    return size?.toFixed(1);
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      {/* Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center">
          <Icon name="Download" size={18} className="text-accent" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Export Report</h3>
          <p className="text-text-secondary text-sm">Configure and download your report</p>
        </div>
      </div>
      {/* Export Format */}
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-3">Export Format</label>
          <div className="grid grid-cols-1 gap-3">
            {formatOptions?.map((format) => (
              <div
                key={format?.value}
                className={`
                  p-4 rounded-lg border cursor-pointer transition-all duration-200
                  ${exportSettings?.format === format?.value
                    ? 'border-primary bg-primary/10' :'border-border hover:border-primary/50 hover:bg-surface/50'
                  }
                `}
                onClick={() => handleSettingChange('format', format?.value)}
              >
                <div className="flex items-center space-x-3">
                  <div className={`
                    w-8 h-8 rounded-lg flex items-center justify-center
                    ${exportSettings?.format === format?.value
                      ? 'bg-primary text-background' :'bg-surface text-primary'
                    }
                  `}>
                    <Icon name={getFormatIcon(format?.value)} size={16} />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-foreground">{format?.label}</div>
                    <div className="text-xs text-text-secondary">{format?.description}</div>
                  </div>
                  {exportSettings?.format === format?.value && (
                    <Icon name="Check" size={16} className="text-primary" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Content Options */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-3">Include in Export</label>
          <div className="space-y-3">
            <Checkbox
              label="Charts and Visualizations"
              description="Include all graphs and data visualizations"
              checked={exportSettings?.includeCharts}
              onChange={(e) => handleSettingChange('includeCharts', e?.target?.checked)}
            />
            <Checkbox
              label="Raw Data Tables"
              description="Include detailed data tables and spreadsheets"
              checked={exportSettings?.includeRawData}
              onChange={(e) => handleSettingChange('includeRawData', e?.target?.checked)}
            />
            <Checkbox
              label="AI Insights & Recommendations"
              description="Include AI-generated insights and recommendations"
              checked={exportSettings?.includeInsights}
              onChange={(e) => handleSettingChange('includeInsights', e?.target?.checked)}
            />
            <Checkbox
              label="Branded Format"
              description="Apply company branding and professional formatting"
              checked={exportSettings?.brandedFormat}
              onChange={(e) => handleSettingChange('brandedFormat', e?.target?.checked)}
            />
          </div>
        </div>

        {/* File Settings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="File Name"
            placeholder="e.g., Q3_Interview_Report"
            value={exportSettings?.fileName}
            onChange={(e) => handleSettingChange('fileName', e?.target?.value)}
          />
          
          <div className="flex flex-col">
            <label className="text-sm font-medium text-foreground mb-2">Estimated Size</label>
            <div className="h-10 px-3 bg-surface border border-border rounded-lg flex items-center text-text-secondary">
              <Icon name="HardDrive" size={16} className="mr-2" />
              <span>{estimatedFileSize()} MB</span>
            </div>
          </div>
        </div>

        {/* Sharing Options */}
        <div>
          <Input
            label="Email Recipients (Optional)"
            description="Comma-separated email addresses for automatic sharing"
            placeholder="john@company.com, sarah@company.com"
            value={exportSettings?.recipients}
            onChange={(e) => handleSettingChange('recipients', e?.target?.value)}
          />
        </div>

        {/* Scheduling */}
        <div>
          <Select
            label="Export Schedule"
            description="Set up automated report generation"
            options={scheduleOptions}
            value={exportSettings?.schedule}
            onChange={(value) => handleSettingChange('schedule', value)}
          />
        </div>

        {/* Export Summary */}
        <div className="bg-surface/30 rounded-lg p-4 border border-border/50">
          <h4 className="font-medium text-foreground mb-2">Export Summary</h4>
          <div className="space-y-1 text-sm text-text-secondary">
            <div className="flex justify-between">
              <span>Format:</span>
              <span className="text-foreground">{formatOptions?.find(f => f?.value === exportSettings?.format)?.label}</span>
            </div>
            <div className="flex justify-between">
              <span>Template:</span>
              <span className="text-foreground">{selectedTemplate?.name || 'None selected'}</span>
            </div>
            <div className="flex justify-between">
              <span>Estimated Size:</span>
              <span className="text-foreground">{estimatedFileSize()} MB</span>
            </div>
            <div className="flex justify-between">
              <span>Schedule:</span>
              <span className="text-foreground">
                {scheduleOptions?.find(s => s?.value === exportSettings?.schedule)?.label}
              </span>
            </div>
          </div>
        </div>

        {/* Export Button */}
        <div className="pt-4 border-t border-border">
          <Button
            variant="default"
            size="lg"
            fullWidth
            loading={isExporting}
            disabled={!selectedTemplate || isExporting}
            onClick={handleExport}
            iconName={isExporting ? undefined : "Download"}
            iconPosition="left"
            className="shadow-glow"
          >
            {isExporting ? 'Generating Report...' : 'Export Report'}
          </Button>
          
          {exportSettings?.recipients && (
            <p className="text-xs text-text-secondary mt-2 text-center">
              Report will be automatically sent to specified recipients
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExportPanel;