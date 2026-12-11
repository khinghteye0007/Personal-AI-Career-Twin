import { useState, useEffect } from 'react';
import {
  initialProfile,
  initialProjects,
  initialSkills,
  initialDSAProblems,
  initialRoadmap,
  initialSkillGaps,
  initialJobs,
  initialTwinSettings,
  initialResumeData,
  sampleInitialMessages,
  generateTwinResponse,
} from './data/profileData';
import {
  NavigationTab,
  Project,
  TwinPersonaMode,
  ChatMessage,
  TwinSettings,
  CareerProfile,
  SkillCategory,
  DSAProblem,
  RoadmapMilestone,
  SkillGapItem,
  JobOpportunity,
  ResumeData,
} from './types';
import { Sidebar } from './components/layout/Sidebar';
import { Navbar } from './components/layout/Navbar';
import { OverviewTab } from './components/dashboard/OverviewTab';
import { AITwinChat } from './components/twin/AITwinChat';
import { ProfileTab } from './components/profile/ProfileTab';
import { SkillsTab } from './components/skills/SkillsTab';
import { ProjectsTab } from './components/projects/ProjectsTab';
import { ResumeTab } from './components/resume/ResumeTab';
import { SkillGapTab } from './components/skillgap/SkillGapTab';
import { RoadmapTab } from './components/roadmap/RoadmapTab';
import { DSATab } from './components/dsa/DSATab';
import { InterviewTab } from './components/interview/InterviewTab';
import { JobsTab } from './components/jobs/JobsTab';
import { AnalyticsTab } from './components/analytics/AnalyticsTab';
import { SettingsTab } from './components/settings/SettingsTab';
import { ProjectDetailModal } from './components/projects/ProjectDetailModal';
import { QuickCommandModal } from './components/common/QuickCommandModal';
import { RecruiterModal } from './components/common/RecruiterModal';

// Generic hook to persist state in localStorage across page reloads
function useLocalStorage<T>(key: string, initialValue: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn(`Error writing to localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavigationTab>('dashboard');
  const [profile, setProfile] = useLocalStorage<CareerProfile>('career_twin_profile', initialProfile);
  const [projects] = useState<Project[]>(initialProjects);
  const [skillCategories, setSkillCategories] = useLocalStorage<SkillCategory[]>('career_twin_skills', initialSkills);
  const [dsaProblems] = useLocalStorage<DSAProblem[]>('career_twin_dsa_problems', initialDSAProblems);
  const [roadmap, setRoadmap] = useLocalStorage<RoadmapMilestone[]>('career_twin_roadmap', initialRoadmap);
  const [skillGaps] = useLocalStorage<SkillGapItem[]>('career_twin_skill_gaps', initialSkillGaps);
  const [targetRoadmapStage, setTargetRoadmapStage] = useState<number | null>(null);
  const [jobs] = useLocalStorage<JobOpportunity[]>('career_twin_jobs', initialJobs);
  const [resumeData, setResumeData] = useLocalStorage<ResumeData>('career_twin_resume_data', initialResumeData);
  const [settings, setSettings] = useLocalStorage<TwinSettings>('career_twin_settings', initialTwinSettings);

  // Chat State
  const [messages, setMessages] = useLocalStorage<ChatMessage[]>('career_twin_messages', sampleInitialMessages);
  const [personaMode, setPersonaMode] = useState<TwinPersonaMode>('technical');
  const [isTyping, setIsTyping] = useState<boolean>(false);

  // Modals
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);
  const [isRecruiterModalOpen, setIsRecruiterModalOpen] = useState<boolean>(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  // Global Keyboard Shortcuts (Ctrl + K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSendMessage = (text: string) => {
    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // Realistic AI Twin response simulation (600ms - 900ms)
    setTimeout(() => {
      const twinRes = generateTwinResponse(text, personaMode);
      const twinMsg: ChatMessage = {
        id: `twin-${Date.now()}`,
        sender: 'twin',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: twinRes.text,
        personaMode,
        citations: twinRes.citations,
        codeSnippet: twinRes.codeSnippet,
      };

      setMessages((prev) => [...prev, twinMsg]);
      setIsTyping(false);

      // Increment inquiry counter in telemetry
      setProfile((p) => ({ ...p, inquiriesHandled: p.inquiriesHandled + 1 }));
    }, 750);
  };

  const handleClearChat = () => {
    setMessages(sampleInitialMessages);
  };

  const handleAskTwin = (query: string) => {
    setCurrentTab('twin');
    handleSendMessage(query);
  };

  const handleAskTwinAboutProject = (project: Project) => {
    setCurrentTab('twin');
    handleSendMessage(`Tell me about the architecture and key innovations in ${project.title}.`);
  };

  // Render current tab view
  const renderContent = () => {
    switch (currentTab) {
      case 'dashboard':
        return (
          <OverviewTab
            profile={profile}
            projects={projects}
            skillCategories={skillCategories}
            onSelectTab={setCurrentTab}
            onOpenProjectModal={setSelectedProject}
            onAskTwin={handleAskTwin}
            onOpenRecruiterModal={() => setIsRecruiterModalOpen(true)}
          />
        );
      case 'twin':
      case 'chat':
        return (
          <AITwinChat
            messages={messages}
            onSendMessage={handleSendMessage}
            onClearChat={handleClearChat}
            personaMode={personaMode}
            onChangePersonaMode={setPersonaMode}
            onSelectTab={setCurrentTab}
            onSelectProjectById={(id) => {
              const proj = projects.find((p) => p.id === id);
              if (proj) setSelectedProject(proj);
            }}
            isTyping={isTyping}
          />
        );
      case 'profile':
        return (
          <ProfileTab
            profile={profile}
            onSelectTab={setCurrentTab}
            onUpdateProfile={setProfile}
          />
        );
      case 'skills':
        return (
          <SkillsTab
            skillCategories={skillCategories}
            onUpdateSkillCategories={setSkillCategories}
            onSelectTab={setCurrentTab}
            onAskTwin={handleAskTwin}
          />
        );
      case 'projects':
        return (
          <ProjectsTab
            projects={projects}
            onOpenProjectModal={setSelectedProject}
            onSelectTab={setCurrentTab}
            onAskTwin={handleAskTwin}
          />
        );
      case 'resume':
        return (
          <ResumeTab
            profile={profile}
            resumeData={resumeData}
            onUpdateResumeData={setResumeData}
            onSelectTab={setCurrentTab}
            onAskTwin={handleAskTwin}
          />
        );
      case 'skill-gap':
        return (
          <SkillGapTab
            skillGaps={skillGaps}
            onSelectTab={setCurrentTab}
            onAskTwin={handleAskTwin}
            onViewRoadmapStage={(stageNum) => {
              setTargetRoadmapStage(stageNum);
              setCurrentTab('roadmap');
            }}
          />
        );
      case 'roadmap':
        return (
          <RoadmapTab
            roadmap={roadmap}
            onUpdateRoadmap={setRoadmap}
            onSelectTab={setCurrentTab}
            onAskTwin={handleAskTwin}
            targetStageNumber={targetRoadmapStage}
          />
        );
      case 'dsa':
        return (
          <DSATab
            problems={dsaProblems}
            onSelectTab={setCurrentTab}
            onAskTwin={handleAskTwin}
          />
        );
      case 'interview':
        return (
          <InterviewTab
            profile={profile}
            onSelectTab={setCurrentTab}
            onAskTwin={handleAskTwin}
          />
        );
      case 'jobs':
        return (
          <JobsTab
            jobs={jobs}
            onSelectTab={setCurrentTab}
            onAskTwin={handleAskTwin}
          />
        );
      case 'analytics':
        return (
          <AnalyticsTab
            onSelectTab={setCurrentTab}
            onAskTwin={handleAskTwin}
          />
        );
      case 'settings':
        return (
          <SettingsTab
            settings={settings}
            onSaveSettings={setSettings}
          />
        );
      default:
        return (
          <OverviewTab
            profile={profile}
            projects={projects}
            skillCategories={skillCategories}
            onSelectTab={setCurrentTab}
            onOpenProjectModal={setSelectedProject}
            onAskTwin={handleAskTwin}
            onOpenRecruiterModal={() => setIsRecruiterModalOpen(true)}
          />
        );
    }
  };

  const totalSkillsCount = skillCategories.reduce((acc, cat) => acc + cat.skills.length, 0);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-primary)' }}>
      {/* 1. Left Fixed Sidebar */}
      <Sidebar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        profile={profile}
        projectCount={projects.length}
        skillCount={totalSkillsCount}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      {/* 2. Main Work Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Top Navbar */}
        <Navbar
          profile={profile}
          currentTab={currentTab}
          onSelectTab={setCurrentTab}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
          onOpenRecruiterModal={() => setIsRecruiterModalOpen(true)}
          onToggleMobileSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
        />

        {/* Dynamic Content Viewport */}
        <main style={{ flex: 1, padding: '2rem 2.25rem', overflowY: 'auto' }}>
          {renderContent()}
        </main>
      </div>

      {/* Modals & Dialogs */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onAskTwinAboutProject={handleAskTwinAboutProject}
      />

      <QuickCommandModal
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectTab={setCurrentTab}
        onAskTwin={handleAskTwin}
        onOpenRecruiter={() => setIsRecruiterModalOpen(true)}
        projects={projects}
        skillCategories={skillCategories}
      />

      <RecruiterModal
        isOpen={isRecruiterModalOpen}
        onClose={() => setIsRecruiterModalOpen(false)}
        profile={profile}
        onStartInterview={() => setCurrentTab('twin')}
      />
    </div>
  );
}
