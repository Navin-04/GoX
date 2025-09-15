import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationBar from '../../components/ui/NavigationBar';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import CandidateHeader from './components/CandidateHeader';
import PersonalInfoCard from './components/PersonalInfoCard';
import InterviewHistoryCard from './components/InterviewHistoryCard';
import SkillsAssessmentCard from './components/SkillsAssessmentCard';
import DocumentsCard from './components/DocumentsCard';
import NotesAndFeedbackCard from './components/NotesAndFeedbackCard';
import ComparisonToolsCard from './components/ComparisonToolsCard';

const CandidateProfiles = () => {
  const navigate = useNavigate();
  const [notes, setNotes] = useState([]);
  const [documents, setDocuments] = useState([]);

  // Initialize documents
  useEffect(() => {
    setDocuments(initialDocuments);
  }, []);

  // Handle document upload
  const handleDocumentUpload = (newDocument) => {
    setDocuments(prev => [newDocument, ...prev]);
  };

  // Mock candidate data
  const currentCandidate = {
    id: 1,
    name: "Sarah Chen",
    position: "Senior Frontend Developer",
    location: "San Francisco, CA",
    email: "sarah.chen@email.com",
    phone: "+1 (555) 123-4567",
    linkedin: "linkedin.com/in/sarahchen",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
    status: "Under Review",
    appliedDate: "Dec 8, 2024",
    overallScore: 8.5,
    totalInterviews: 3,
    experience: "5+ years",
    education: "BS Computer Science, Stanford",
    currentSalary: "$120,000",
    expectedSalary: "$140,000",
    noticePeriod: "2 weeks"
  };

  const interviewHistory = [
    {
      id: 1,
      type: "Technical",
      date: "Dec 10, 2024",
      duration: "45 mins",
      interviewer: "Alex Rodriguez",
      score: 8.5,
      analysis: {
        confidence: 85,
        communication: 90,
        technical: 88
      },
      emotions: ["Confident", "Calm", "Focused"],
      highlights: [
        "Excellent problem-solving approach",
        "Clear communication of technical concepts",
        "Strong React and TypeScript knowledge"
      ],
      feedback: `Sarah demonstrated excellent technical skills during the coding interview. Her approach to problem-solving was methodical and well-structured. She showed strong knowledge of React hooks, state management, and modern JavaScript patterns. Communication was clear throughout the session.`
    },
    {
      id: 2,
      type: "HR",
      date: "Dec 8, 2024",
      duration: "30 mins",
      interviewer: "Maria Santos",
      score: 8.0,
      analysis: {
        confidence: 80,
        communication: 95,
        technical: 75
      },
      emotions: ["Enthusiastic", "Professional", "Confident"],
      highlights: [
        "Strong cultural fit",
        "Excellent communication skills",
        "Clear career goals"
      ],
      feedback: `Sarah presented herself very professionally and showed genuine enthusiasm for the role. Her career goals align well with our company's growth trajectory. She asked thoughtful questions about team dynamics and company culture.`
    },
    {
      id: 3,
      type: "Behavioral",
      date: "Dec 12, 2024",
      duration: "40 mins",
      interviewer: "David Kim",
      score: 9.0,
      analysis: {
        confidence: 90,
        communication: 92,
        technical: 85
      },
      emotions: ["Confident", "Articulate", "Thoughtful"],
      highlights: [
        "Excellent leadership examples",
        "Strong problem-solving mindset",
        "Great team collaboration stories"
      ],
      feedback: `Outstanding behavioral interview. Sarah provided concrete examples of leadership and problem-solving. Her STAR method responses were well-structured and demonstrated real impact in previous roles.`
    }
  ];

  const skillsData = {
    technical: [
      {
        name: "React.js",
        level: "Expert",
        verified: true,
        description: "Advanced component architecture and state management",
        lastAssessed: "Dec 10, 2024"
      },
      {
        name: "TypeScript",
        level: "Advanced",
        verified: true,
        description: "Strong typing and interface design",
        lastAssessed: "Dec 10, 2024"
      },
      {
        name: "Node.js",
        level: "Intermediate",
        verified: false,
        description: "Backend API development experience",
        lastAssessed: "Nov 15, 2024"
      },
      {
        name: "GraphQL",
        level: "Intermediate",
        verified: true,
        description: "Query optimization and schema design",
        lastAssessed: "Dec 5, 2024"
      }
    ],
    soft: [
      {
        name: "Leadership",
        level: "Advanced",
        verified: true,
        description: "Led multiple cross-functional teams",
        lastAssessed: "Dec 12, 2024"
      },
      {
        name: "Communication",
        level: "Expert",
        verified: true,
        description: "Excellent verbal and written communication",
        lastAssessed: "Dec 12, 2024"
      },
      {
        name: "Problem Solving",
        level: "Expert",
        verified: true,
        description: "Analytical thinking and creative solutions",
        lastAssessed: "Dec 10, 2024"
      },
      {
        name: "Mentoring",
        level: "Advanced",
        verified: false,
        description: "Experience mentoring junior developers",
        lastAssessed: "Nov 20, 2024"
      }
    ],
    aiInsights: {
      recommendations: [
        "Consider for senior technical leadership roles",
        "Strong candidate for mentoring responsibilities",
        "Excellent fit for client-facing technical positions",
        "Would benefit from advanced system design challenges"
      ]
    }
  };

  const initialDocuments = [
    {
      id: 1,
      name: "Sarah_Chen_Resume_2024.pdf",
      type: "pdf",
      category: "Resume",
      size: 245760,
      uploadDate: "Dec 5, 2024",
      version: "2.1",
      isLatest: true
    },
    {
      id: 2,
      name: "Portfolio_Website.link",
      type: "link",
      category: "Portfolio",
      size: 0,
      uploadDate: "Dec 5, 2024",
      version: "1.0",
      isLatest: true
    },
    {
      id: 3,
      name: "Cover_Letter.pdf",
      type: "pdf",
      category: "Application",
      size: 156432,
      uploadDate: "Dec 5, 2024",
      version: "1.0",
      isLatest: true
    },
    {
      id: 4,
      name: "Technical_Assessment.pdf",
      type: "pdf",
      category: "Assessment",
      size: 892160,
      uploadDate: "Dec 10, 2024",
      version: "1.0",
      isLatest: true
    },
    {
      id: 5,
      name: "References.pdf",
      type: "pdf",
      category: "References",
      size: 123456,
      uploadDate: "Dec 5, 2024",
      version: "1.0",
      isLatest: true
    },
    {
      id: 6,
      name: "Certifications.pdf",
      type: "pdf",
      category: "Certificates",
      size: 567890,
      uploadDate: "Dec 3, 2024",
      version: "1.0",
      isLatest: true
    }
  ];

  const availableCandidates = [
    {
      id: 2,
      name: "Michael Johnson",
      position: "Senior Frontend Developer",
      overallScore: 7.8,
      technicalSkills: 8.2,
      communication: 7.5,
      experience: "4+ years",
      education: "BS Software Engineering",
      interviewCount: 2
    },
    {
      id: 3,
      name: "Emily Davis",
      position: "Senior Frontend Developer",
      overallScore: 8.9,
      technicalSkills: 9.1,
      communication: 8.7,
      experience: "6+ years",
      education: "MS Computer Science",
      interviewCount: 4
    },
    {
      id: 4,
      name: "James Wilson",
      position: "Senior Frontend Developer",
      overallScore: 7.2,
      technicalSkills: 7.8,
      communication: 6.9,
      experience: "3+ years",
      education: "BS Information Technology",
      interviewCount: 2
    }
  ];

  const initialNotes = [
    {
      id: 1,
      content: `Sarah showed exceptional technical depth during the React architecture discussion. Her understanding of component lifecycle and state management patterns is impressive. Recommended for senior-level positions.`,
      type: "technical",
      author: "Alex Rodriguez",
      timestamp: "2024-12-10T14:30:00Z",
      isPrivate: false
    },
    {
      id: 2,
      content: `Excellent cultural fit. Sarah's values align perfectly with our team dynamics. She asked insightful questions about work-life balance and professional development opportunities.`,
      type: "hr",
      author: "Maria Santos",
      timestamp: "2024-12-08T10:15:00Z",
      isPrivate: false
    },
    {
      id: 3,
      content: `Strong recommendation for hire. Sarah's leadership experience and problem-solving approach make her an ideal candidate for our senior developer role. Her STAR responses were well-structured and demonstrated real impact.`,
      type: "recommendation",
      author: "David Kim",
      timestamp: "2024-12-12T16:45:00Z",
      isPrivate: false
    }
  ];

  // Initialize notes with mock data
  React.useEffect(() => {
    setNotes(initialNotes);
  }, []);

  const handleScheduleInterview = () => {
    navigate('/interview-scheduling');
  };

  const handleUpdateStatus = () => {
    console.log('Update status clicked');
  };

  const handleSendMessage = () => {
    console.log('Send message clicked');
  };

  const handleAddNote = (note) => {
    setNotes(prev => [note, ...prev]);
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />
      
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <BreadcrumbTrail className="mb-6" />
          
          <CandidateHeader
            candidate={currentCandidate}
            onScheduleInterview={handleScheduleInterview}
            onUpdateStatus={handleUpdateStatus}
            onSendMessage={handleSendMessage}
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              <PersonalInfoCard candidate={currentCandidate} />
              <InterviewHistoryCard interviews={interviewHistory} />
              <SkillsAssessmentCard skills={skillsData} />
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <DocumentsCard documents={documents} onDocumentUpload={handleDocumentUpload} />
              <NotesAndFeedbackCard 
                notes={notes} 
                onAddNote={handleAddNote} 
              />
            </div>
          </div>

          {/* Full Width Comparison Tools */}
          <div className="mt-6">
            <ComparisonToolsCard
              currentCandidate={currentCandidate}
              availableCandidates={availableCandidates}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default CandidateProfiles;