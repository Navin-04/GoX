import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const SchedulingForm = ({ onScheduleInterview, selectedDate, selectedTime }) => {
  const [formData, setFormData] = useState({
    candidateId: '',
    interviewType: '',
    date: selectedDate || '',
    time: selectedTime || '',
    timezone: 'America/New_York',
    duration: '60',
    interviewers: [],
    templateId: '',
    aiAnalysis: {
      emotionDetection: true,
      conversationAnalysis: true,
      biometricMonitoring: false,
      sentimentTracking: true
    },
    notifications: {
      reminderTime: '24',
      emailNotifications: true,
      smsNotifications: false
    }
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const candidates = [
    { value: 'cand_001', label: 'Sarah Johnson - Frontend Developer', description: 'React, TypeScript, 3 years exp' },
    { value: 'cand_002', label: 'Michael Chen - Backend Engineer', description: 'Node.js, Python, 5 years exp' },
    { value: 'cand_003', label: 'Emily Rodriguez - Full Stack Developer', description: 'MERN Stack, 4 years exp' },
    { value: 'cand_004', label: 'David Kim - DevOps Engineer', description: 'AWS, Docker, Kubernetes, 6 years exp' },
    { value: 'cand_005', label: 'Jessica Thompson - UI/UX Designer', description: 'Figma, Adobe Creative Suite, 3 years exp' }
  ];

  const interviewTypes = [
    { value: 'screening', label: 'Initial Screening', description: 'Basic qualification assessment' },
    { value: 'technical', label: 'Technical Interview', description: 'Skills and coding evaluation' },
    { value: 'behavioral', label: 'Behavioral Interview', description: 'Culture fit and soft skills' },
    { value: 'final', label: 'Final Round', description: 'Decision-making interview' },
    { value: 'panel', label: 'Panel Interview', description: 'Multiple interviewer session' }
  ];

  const timezones = [
    { value: 'America/New_York', label: 'Eastern Time (ET)' },
    { value: 'America/Chicago', label: 'Central Time (CT)' },
    { value: 'America/Denver', label: 'Mountain Time (MT)' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
    { value: 'UTC', label: 'UTC' }
  ];

  const durations = [
    { value: '30', label: '30 minutes' },
    { value: '45', label: '45 minutes' },
    { value: '60', label: '1 hour' },
    { value: '90', label: '1.5 hours' },
    { value: '120', label: '2 hours' }
  ];

  const interviewTemplates = [
    { value: 'frontend_basic', label: 'Frontend Developer - Basic', description: 'HTML, CSS, JavaScript fundamentals' },
    { value: 'frontend_advanced', label: 'Frontend Developer - Advanced', description: 'React, Vue, Angular expertise' },
    { value: 'backend_basic', label: 'Backend Developer - Basic', description: 'Server-side programming basics' },
    { value: 'backend_advanced', label: 'Backend Developer - Advanced', description: 'Microservices, databases, APIs' },
    { value: 'fullstack', label: 'Full Stack Developer', description: 'End-to-end development skills' },
    { value: 'behavioral_standard', label: 'Behavioral Assessment', description: 'Soft skills and culture fit' }
  ];

  const availableInterviewers = [
    { value: 'int_001', label: 'Alex Thompson - Senior Developer', description: 'Technical Lead' },
    { value: 'int_002', label: 'Maria Garcia - HR Manager', description: 'Behavioral Assessment' },
    { value: 'int_003', label: 'John Smith - Engineering Manager', description: 'Team Lead' },
    { value: 'int_004', label: 'Lisa Wang - Product Manager', description: 'Product Strategy' }
  ];

  const reminderOptions = [
    { value: '1', label: '1 hour before' },
    { value: '2', label: '2 hours before' },
    { value: '24', label: '1 day before' },
    { value: '48', label: '2 days before' },
    { value: '168', label: '1 week before' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleNestedChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev?.[section],
        [field]: value
      }
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.candidateId) {
      newErrors.candidateId = 'Please select a candidate';
    }
    if (!formData?.interviewType) {
      newErrors.interviewType = 'Please select interview type';
    }
    if (!formData?.date) {
      newErrors.date = 'Please select interview date';
    }
    if (!formData?.time) {
      newErrors.time = 'Please select interview time';
    }
    if (!formData?.templateId) {
      newErrors.templateId = 'Please select interview template';
    }

    // Check if date is in the past
    if (formData?.date && formData?.time) {
      const selectedDateTime = new Date(`${formData.date}T${formData.time}`);
      const now = new Date();
      if (selectedDateTime < now) {
        newErrors.date = 'Interview date cannot be in the past';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const interviewData = {
        ...formData,
        id: `interview_${Date.now()}`,
        status: 'scheduled',
        createdAt: new Date()?.toISOString(),
        meetingLink: `https://go-x-recruiter.com/room/${Date.now()}`
      };
      
      onScheduleInterview(interviewData);
      
      // Reset form
      setFormData({
        candidateId: '',
        interviewType: '',
        date: '',
        time: '',
        timezone: 'America/New_York',
        duration: '60',
        interviewers: [],
        templateId: '',
        aiAnalysis: {
          emotionDetection: true,
          conversationAnalysis: true,
          biometricMonitoring: false,
          sentimentTracking: true
        },
        notifications: {
          reminderTime: '24',
          emailNotifications: true,
          smsNotifications: false
        }
      });
      
    } catch (error) {
      console.error('Error scheduling interview:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground">Schedule Interview</h2>
          <p className="text-sm text-text-secondary mt-1">
            Create a new AI-powered interview session
          </p>
        </div>
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Calendar" size={20} className="text-primary" />
        </div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
            <Icon name="User" size={18} className="text-primary" />
            <span>Basic Information</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Select Candidate"
              placeholder="Choose a candidate"
              options={candidates}
              value={formData?.candidateId}
              onChange={(value) => handleInputChange('candidateId', value)}
              error={errors?.candidateId}
              required
              searchable
            />
            
            <Select
              label="Interview Type"
              placeholder="Choose interview type"
              options={interviewTypes}
              value={formData?.interviewType}
              onChange={(value) => handleInputChange('interviewType', value)}
              error={errors?.interviewType}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Interview Date"
              type="date"
              value={formData?.date}
              onChange={(e) => handleInputChange('date', e?.target?.value)}
              error={errors?.date}
              required
              min={new Date()?.toISOString()?.split('T')?.[0]}
            />
            
            <Input
              label="Interview Time"
              type="time"
              value={formData?.time}
              onChange={(e) => handleInputChange('time', e?.target?.value)}
              error={errors?.time}
              required
            />
            
            <Select
              label="Duration"
              options={durations}
              value={formData?.duration}
              onChange={(value) => handleInputChange('duration', value)}
            />
          </div>

          <Select
            label="Timezone"
            options={timezones}
            value={formData?.timezone}
            onChange={(value) => handleInputChange('timezone', value)}
          />
        </div>

        {/* Interview Configuration */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
            <Icon name="Settings" size={18} className="text-primary" />
            <span>Interview Configuration</span>
          </h3>
          
          <Select
            label="Interview Template"
            placeholder="Choose a template"
            options={interviewTemplates}
            value={formData?.templateId}
            onChange={(value) => handleInputChange('templateId', value)}
            error={errors?.templateId}
            required
            searchable
          />
          
          <Select
            label="Additional Interviewers"
            placeholder="Add team members (optional)"
            options={availableInterviewers}
            value={formData?.interviewers}
            onChange={(value) => handleInputChange('interviewers', value)}
            multiple
            searchable
            clearable
          />
        </div>

        {/* AI Analysis Settings */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
            <Icon name="Brain" size={18} className="text-primary" />
            <span>AI Analysis Settings</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <Checkbox
                label="Emotion Detection"
                description="Analyze facial expressions and emotional responses"
                checked={formData?.aiAnalysis?.emotionDetection}
                onChange={(e) => handleNestedChange('aiAnalysis', 'emotionDetection', e?.target?.checked)}
              />
              
              <Checkbox
                label="Conversation Analysis"
                description="Real-time speech pattern and content analysis"
                checked={formData?.aiAnalysis?.conversationAnalysis}
                onChange={(e) => handleNestedChange('aiAnalysis', 'conversationAnalysis', e?.target?.checked)}
              />
            </div>
            
            <div className="space-y-3">
              <Checkbox
                label="Biometric Monitoring"
                description="Advanced physiological response tracking"
                checked={formData?.aiAnalysis?.biometricMonitoring}
                onChange={(e) => handleNestedChange('aiAnalysis', 'biometricMonitoring', e?.target?.checked)}
              />
              
              <Checkbox
                label="Sentiment Tracking"
                description="Monitor overall interview sentiment trends"
                checked={formData?.aiAnalysis?.sentimentTracking}
                onChange={(e) => handleNestedChange('aiAnalysis', 'sentimentTracking', e?.target?.checked)}
              />
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
            <Icon name="Bell" size={18} className="text-primary" />
            <span>Notification Settings</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Reminder Time"
              options={reminderOptions}
              value={formData?.notifications?.reminderTime}
              onChange={(value) => handleNestedChange('notifications', 'reminderTime', value)}
            />
            
            <div className="space-y-3">
              <Checkbox
                label="Email Notifications"
                description="Send email reminders to all participants"
                checked={formData?.notifications?.emailNotifications}
                onChange={(e) => handleNestedChange('notifications', 'emailNotifications', e?.target?.checked)}
              />
              
              <Checkbox
                label="SMS Notifications"
                description="Send text message reminders"
                checked={formData?.notifications?.smsNotifications}
                onChange={(e) => handleNestedChange('notifications', 'smsNotifications', e?.target?.checked)}
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex items-center justify-end space-x-4 pt-6 border-t border-border">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setFormData({
                candidateId: '',
                interviewType: '',
                date: '',
                time: '',
                timezone: 'America/New_York',
                duration: '60',
                interviewers: [],
                templateId: '',
                aiAnalysis: {
                  emotionDetection: true,
                  conversationAnalysis: true,
                  biometricMonitoring: false,
                  sentimentTracking: true
                },
                notifications: {
                  reminderTime: '24',
                  emailNotifications: true,
                  smsNotifications: false
                }
              });
              setErrors({});
            }}
          >
            Reset Form
          </Button>
          
          <Button
            type="submit"
            loading={isSubmitting}
            iconName="Calendar"
            iconPosition="left"
            className="min-w-[140px]"
          >
            {isSubmitting ? 'Scheduling...' : 'Schedule Interview'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default SchedulingForm;