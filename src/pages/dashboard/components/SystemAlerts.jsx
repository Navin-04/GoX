import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SystemAlerts = () => {
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState({
    warning: true,
    info: true,
    success: true,
    error: true,
    minPriority: 'low',
  });

  const handleSettingsChange = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveSettings = () => {
    setShowSettings(false);
    // Optionally: persist settings or filter alerts here
  };
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'warning',
      title: 'High Stress Patterns Detected',
      message: 'Multiple candidates showing elevated stress levels in recent interviews. Consider reviewing interview environment.',
      timestamp: '5 minutes ago',
      priority: 'high',
      actionRequired: true
    },
    {
      id: 2,
      type: 'info',
      title: 'System Update Available',
      message: 'New AI emotion detection model v2.1 is ready for deployment with improved accuracy.',
      timestamp: '1 hour ago',
      priority: 'medium',
      actionRequired: false
    },
    {
      id: 3,
      type: 'success',
      title: 'Weekly Backup Completed',
      message: 'All interview data and analytics have been successfully backed up to secure cloud storage.',
      timestamp: '2 hours ago',
      priority: 'low',
      actionRequired: false
    },
    {
      id: 4,
      type: 'error',
      title: 'Camera Calibration Issue',
      message: 'Interview room #3 camera requires recalibration for optimal biometric analysis.',
      timestamp: '3 hours ago',
      priority: 'high',
      actionRequired: true
    }
  ]);

  const getAlertStyles = (type) => {
    const styles = {
      warning: {
        bg: 'bg-warning/10',
        border: 'border-warning/20',
        icon: 'AlertTriangle',
        iconColor: 'text-warning'
      },
      info: {
        bg: 'bg-primary/10',
        border: 'border-primary/20',
        icon: 'Info',
        iconColor: 'text-primary'
      },
      success: {
        bg: 'bg-success/10',
        border: 'border-success/20',
        icon: 'CheckCircle',
        iconColor: 'text-success'
      },
      error: {
        bg: 'bg-destructive/10',
        border: 'border-destructive/20',
        icon: 'AlertCircle',
        iconColor: 'text-destructive'
      }
    };
    return styles?.[type] || styles?.info;
  };

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'text-destructive',
      medium: 'text-warning',
      low: 'text-success'
    };
    return colors?.[priority] || colors?.medium;
  };

  const dismissAlert = (alertId) => {
    setAlerts(alerts?.filter(alert => alert?.id !== alertId));
  };

  const handleAction = (alert) => {
    // Handle specific actions based on alert type
    console.log('Handling action for alert:', alert?.title);
  };

  return (
    <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-foreground">System Alerts</h2>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-destructive rounded-full animate-pulse" />
          <span className="text-sm text-text-secondary">
            {alerts?.filter(a => a?.actionRequired)?.length} require attention
          </span>
        </div>
      </div>
      <div className="space-y-3 max-h-80 overflow-y-auto">
        {alerts?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="CheckCircle" size={48} className="text-success mx-auto mb-3" />
            <p className="text-text-secondary">All systems running smoothly</p>
          </div>
        ) : (
          alerts?.map((alert) => {
            const styles = getAlertStyles(alert?.type);
            return (
              <div
                key={alert?.id}
                className={`
                  ${styles?.bg} ${styles?.border} border rounded-lg p-4 
                  transition-all duration-250 hover:shadow-lg group
                `}
              >
                <div className="flex items-start space-x-3">
                  <div className={`
                    w-8 h-8 rounded-lg ${styles?.bg} border ${styles?.border}
                    flex items-center justify-center flex-shrink-0
                  `}>
                    <Icon name={styles?.icon} size={16} className={styles?.iconColor} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-foreground text-sm">
                        {alert?.title}
                      </h3>
                      <div className="flex items-center space-x-2">
                        <span className={`text-xs font-medium ${getPriorityColor(alert?.priority)}`}>
                          {alert?.priority?.toUpperCase()}
                        </span>
                        <Button
                          variant="ghost"
                          size="xs"
                          iconName="X"
                          onClick={() => dismissAlert(alert?.id)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity duration-250"
                        />
                      </div>
                    </div>
                    
                    <p className="text-text-secondary text-sm mb-3 line-clamp-2">
                      {alert?.message}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-text-secondary font-mono">
                        {alert?.timestamp}
                      </span>
                      
                      {alert?.actionRequired && (
                        <Button
                          variant="outline"
                          size="xs"
                          onClick={() => handleAction(alert)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity duration-250"
                        >
                          Take Action
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
      {alerts?.length > 0 && (
        <>
          <div className="mt-4 pt-4 border-t border-border/50">
            <Button 
              variant="ghost" 
              fullWidth 
              iconName="Settings" 
              iconPosition="left"
              onClick={() => setShowSettings(true)}
            >
              Alert Settings
            </Button>
          </div>
          {/* Alert Settings Modal */}
          {showSettings && (
            <React.Fragment>
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
                <div className="bg-card rounded-xl border border-border max-w-md w-full p-6 relative">
                  <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Icon name="Settings" size={20} className="text-primary" />
                    Alert Settings
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <input type="checkbox" checked={settings.warning} onChange={e => handleSettingsChange('warning', e.target.checked)} />
                      <span className="text-sm text-warning">Show Warnings</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" checked={settings.info} onChange={e => handleSettingsChange('info', e.target.checked)} />
                      <span className="text-sm text-info">Show Info Alerts</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" checked={settings.success} onChange={e => handleSettingsChange('success', e.target.checked)} />
                      <span className="text-sm text-success">Show Success Alerts</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" checked={settings.error} onChange={e => handleSettingsChange('error', e.target.checked)} />
                      <span className="text-sm text-destructive">Show Error Alerts</span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">Minimum Priority</label>
                      <select className="w-full p-2 rounded border border-border bg-surface text-foreground" value={settings.minPriority} onChange={e => handleSettingsChange('minPriority', e.target.value)}>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 mt-6">
                    <Button variant="outline" onClick={() => setShowSettings(false)}>Cancel</Button>
                    <Button variant="primary" onClick={handleSaveSettings}>Save</Button>
                  </div>
                </div>
              </div>
            </React.Fragment>
          )}
        </>
      )}
    </div>
  );
};

export default SystemAlerts;