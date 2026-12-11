import React, { useState, useEffect } from 'react';
import {
  X,
  Save,
  RotateCcw,
  FileText,
  Code2,
  Boxes,
  GraduationCap,
  Award,
  Plus,
  Trash2,
  Check,
  Target,
} from 'lucide-react';
import { ResumeData, ResumeProjectItem } from '../../types';
import { initialResumeData } from '../../data/profileData';
import { sanitizeResumeData } from '../../utils/resumeFormatter';

interface ResumeEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeData: ResumeData;
  onSave: (updatedData: ResumeData) => void;
}

type TabKey = 'summary' | 'skills' | 'projects' | 'education' | 'achievements';

export const ResumeEditModal: React.FC<ResumeEditModalProps> = ({
  isOpen,
  onClose,
  resumeData,
  onSave,
}) => {
  const [activeTab, setActiveTab] = useState<TabKey>('summary');
  const [formData, setFormData] = useState<ResumeData>(() => sanitizeResumeData(resumeData, initialResumeData));
  const [newAchievement, setNewAchievement] = useState<string>('');
  const [saveNotification, setSaveNotification] = useState<boolean>(false);

  // Synchronize internal form state when modal opens or resumeData prop changes
  useEffect(() => {
    if (isOpen) {
      setFormData(sanitizeResumeData(resumeData, initialResumeData));
      setSaveNotification(false);
    }
  }, [isOpen, resumeData]);

  if (!isOpen) return null;

  const handleTextChange = (field: keyof ResumeData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSkillChange = (category: keyof ResumeData['skills'], value: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: {
        ...prev.skills,
        [category]: value,
      },
    }));
  };

  const handleEducationChange = (field: keyof ResumeData['education'], value: string) => {
    setFormData((prev) => ({
      ...prev,
      education: {
        ...prev.education,
        [field]: value,
      },
    }));
  };

  // Project management
  const handleProjectFieldChange = (index: number, field: keyof ResumeProjectItem, value: string) => {
    setFormData((prev) => {
      const updatedProjects = [...prev.projects];
      updatedProjects[index] = {
        ...updatedProjects[index],
        [field]: value,
      };
      return { ...prev, projects: updatedProjects };
    });
  };

  const handleProjectBulletChange = (projectIndex: number, bulletIndex: number, value: string) => {
    setFormData((prev) => {
      const updatedProjects = [...prev.projects];
      const updatedBullets = [...updatedProjects[projectIndex].bullets];
      updatedBullets[bulletIndex] = value;
      updatedProjects[projectIndex] = {
        ...updatedProjects[projectIndex],
        bullets: updatedBullets,
      };
      return { ...prev, projects: updatedProjects };
    });
  };

  const handleAddProjectBullet = (projectIndex: number) => {
    setFormData((prev) => {
      const updatedProjects = [...prev.projects];
      const updatedBullets = [...updatedProjects[projectIndex].bullets, 'New key project contribution or measurable outcome'];
      updatedProjects[projectIndex] = {
        ...updatedProjects[projectIndex],
        bullets: updatedBullets,
      };
      return { ...prev, projects: updatedProjects };
    });
  };

  const handleRemoveProjectBullet = (projectIndex: number, bulletIndex: number) => {
    setFormData((prev) => {
      const updatedProjects = [...prev.projects];
      const updatedBullets = updatedProjects[projectIndex].bullets.filter((_, i) => i !== bulletIndex);
      updatedProjects[projectIndex] = {
        ...updatedProjects[projectIndex],
        bullets: updatedBullets,
      };
      return { ...prev, projects: updatedProjects };
    });
  };

  const handleAddProject = () => {
    const newProj: ResumeProjectItem = {
      id: `project-${Date.now()}`,
      title: 'New Java / Spring Boot Project',
      technologies: 'Java 17, Spring Boot, MySQL, REST APIs',
      bullets: [
        'Engineered high-performance backend endpoints with structured exception handling.',
        'Optimized database queries and repository layer transactions.',
      ],
      link: 'https://github.com/poovarasan',
    };
    setFormData((prev) => ({
      ...prev,
      projects: [...prev.projects, newProj],
    }));
  };

  const handleRemoveProject = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index),
    }));
  };

  // Achievements management
  const handleAddAchievement = () => {
    if (!newAchievement.trim()) return;
    setFormData((prev) => ({
      ...prev,
      achievements: [...prev.achievements, newAchievement.trim()],
    }));
    setNewAchievement('');
  };

  const handleRemoveAchievement = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      achievements: prev.achievements.filter((_, i) => i !== index),
    }));
  };

  const handleAchievementChange = (index: number, value: string) => {
    setFormData((prev) => {
      const updated = [...prev.achievements];
      updated[index] = value;
      return { ...prev, achievements: updated };
    });
  };

  const handleResetToVerified = () => {
    if (window.confirm('Reset all resume sections to verified default data? Any custom edits will be reverted.')) {
      setFormData(initialResumeData);
    }
  };

  const handleSave = () => {
    const cleanData = sanitizeResumeData(formData, initialResumeData);
    onSave(cleanData);
    setSaveNotification(true);
    setTimeout(() => {
      setSaveNotification(false);
      onClose();
    }, 450);
  };

  const tabButtons: { id: TabKey; label: string; icon: React.ReactNode }[] = [
    { id: 'summary', label: 'Summary & Goal', icon: <FileText size={15} /> },
    { id: 'skills', label: 'Technical Skills', icon: <Code2 size={15} /> },
    { id: 'projects', label: `Projects (${formData.projects.length})`, icon: <Boxes size={15} /> },
    { id: 'education', label: 'Education', icon: <GraduationCap size={15} /> },
    { id: 'achievements', label: `Achievements (${formData.achievements.length})`, icon: <Award size={15} /> },
  ];

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(3, 7, 18, 0.82)',
        backdropFilter: 'blur(8px)',
        zIndex: 1050,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem',
      }}
      onClick={onClose}
    >
      <div
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '920px',
          maxHeight: '90vh',
          background: 'linear-gradient(135deg, rgba(17, 24, 39, 0.98) 0%, rgba(13, 17, 28, 0.99) 100%)',
          border: '1px solid rgba(99, 102, 241, 0.4)',
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.85)',
          borderRadius: '16px',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 1. Modal Header */}
        <div
          style={{
            padding: '1.25rem 1.75rem',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'rgba(15, 23, 42, 0.65)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="badge badge-indigo">Resume Editor</span>
              <span className="badge badge-emerald">Persisted in LocalStorage</span>
            </div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', margin: '4px 0 0 0' }}>
              Edit Resume & Career Dossier
            </h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '2px 0 0 0' }}>
              Updates instantly reflect across Modern Tech View, ATS Classic Clean Document, and Raw Markdown.
            </p>
          </div>

          <button
            onClick={onClose}
            className="btn-ghost"
            style={{ padding: '0.4rem', borderRadius: '8px', color: 'var(--text-muted)' }}
            title="Close editor"
          >
            <X size={20} />
          </button>
        </div>

        {/* 2. Navigation Tabs */}
        <div
          style={{
            display: 'flex',
            gap: '0.4rem',
            padding: '0.65rem 1.75rem',
            borderBottom: '1px solid var(--border-subtle)',
            background: 'rgba(15, 23, 42, 0.4)',
            overflowX: 'auto',
          }}
        >
          {tabButtons.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 14px',
                borderRadius: '8px',
                fontSize: '0.82rem',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                background: activeTab === tab.id ? 'var(--primary-600)' : 'transparent',
                color: activeTab === tab.id ? '#ffffff' : 'var(--text-muted)',
              }}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* 3. Modal Body Scrollable Area */}
        <div
          style={{
            padding: '1.75rem',
            overflowY: 'auto',
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
          }}
        >
          {/* TAB 1: SUMMARY & GOALS */}
          {activeTab === 'summary' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.name}
                    onChange={(e) => handleTextChange('name', e.target.value)}
                    placeholder="Full name"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    Professional Headline
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.headline}
                    onChange={(e) => handleTextChange('headline', e.target.value)}
                    placeholder="e.g. Aspiring Java Backend Developer"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--cyan-400)', marginBottom: '4px' }}>
                    <Target size={13} style={{ display: 'inline', marginRight: '4px' }} />
                    Target Career Goal
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.careerGoal}
                    onChange={(e) => handleTextChange('careerGoal', e.target.value)}
                    placeholder="e.g. Java Backend Developer"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    Location
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.location}
                    onChange={(e) => handleTextChange('location', e.target.value)}
                    placeholder="City, State, Country"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="input-field"
                    value={formData.email}
                    onChange={(e) => handleTextChange('email', e.target.value)}
                    placeholder="Email"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    Phone Number
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.phone}
                    onChange={(e) => handleTextChange('phone', e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    GitHub Profile URL
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.githubUrl}
                    onChange={(e) => handleTextChange('githubUrl', e.target.value)}
                    placeholder="https://github.com/..."
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    LinkedIn Profile URL
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.linkedinUrl}
                    onChange={(e) => handleTextChange('linkedinUrl', e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#ffffff', marginBottom: '6px' }}>
                  Professional Summary & Career Objective
                </label>
                <textarea
                  className="input-field"
                  rows={4}
                  value={formData.summary}
                  onChange={(e) => handleTextChange('summary', e.target.value)}
                  placeholder="Summarize your technical foundation, motivation, and target role..."
                  style={{ width: '100%', resize: 'vertical', lineHeight: 1.55 }}
                />
              </div>
            </div>
          )}

          {/* TAB 2: TECHNICAL SKILLS */}
          {activeTab === 'skills' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="badge badge-indigo" style={{ alignSelf: 'flex-start' }}>
                Grouped Technical Stack for ATS and Recruiter Scans
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--cyan-400)', marginBottom: '4px' }}>
                  Programming Languages
                </label>
                <input
                  type="text"
                  className="input-field"
                  value={formData.skills.programming}
                  onChange={(e) => handleSkillChange('programming', e.target.value)}
                  placeholder="e.g. Java 17 (OOPs, Collections, Multithreading), JavaScript"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#c084fc', marginBottom: '4px' }}>
                  Backend Frameworks & Technologies
                </label>
                <input
                  type="text"
                  className="input-field"
                  value={formData.skills.backend}
                  onChange={(e) => handleSkillChange('backend', e.target.value)}
                  placeholder="e.g. Spring Boot, Spring MVC, Spring Data JPA, Hibernate ORM, Spring Security (JWT)"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--emerald-400)', marginBottom: '4px' }}>
                  Databases & Storage
                </label>
                <input
                  type="text"
                  className="input-field"
                  value={formData.skills.database}
                  onChange={(e) => handleSkillChange('database', e.target.value)}
                  placeholder="e.g. MySQL, Relational Schema Design, Normalization, B-Tree Indexing, ACID"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#60a5fa', marginBottom: '4px' }}>
                  API Engineering & Architecture
                </label>
                <input
                  type="text"
                  className="input-field"
                  value={formData.skills.apiArchitecture}
                  onChange={(e) => handleSkillChange('apiArchitecture', e.target.value)}
                  placeholder="e.g. RESTful APIs, DTO Pattern, JSON, Postman Automated Testing, Swagger / OpenAPI 3"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--amber-400)', marginBottom: '4px' }}>
                  DSA & Computer Science Fundamentals
                </label>
                <input
                  type="text"
                  className="input-field"
                  value={formData.skills.dsaCsCore}
                  onChange={(e) => handleSkillChange('dsaCsCore', e.target.value)}
                  placeholder="e.g. Data Structures & Algorithms (280+ LeetCode Solved), DBMS, OS, Computer Networks"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#38bdf8', marginBottom: '4px' }}>
                  Web & Frontend
                </label>
                <input
                  type="text"
                  className="input-field"
                  value={formData.skills.webFrontend}
                  onChange={(e) => handleSkillChange('webFrontend', e.target.value)}
                  placeholder="e.g. HTML5, CSS3, JavaScript, Responsive Web Design"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#a78bfa', marginBottom: '4px' }}>
                  Developer Tools, DevOps & Testing
                </label>
                <input
                  type="text"
                  className="input-field"
                  value={formData.skills.toolsDevOps}
                  onChange={(e) => handleSkillChange('toolsDevOps', e.target.value)}
                  placeholder="e.g. Git, GitHub, Maven, Docker Basics, Linux Shell, JUnit 5, Mockito"
                />
              </div>
            </div>
          )}

          {/* TAB 3: PROJECTS */}
          {activeTab === 'projects' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Manage featured engineering projects and detailed technical bullet points:
                </span>
                <button
                  type="button"
                  onClick={handleAddProject}
                  className="btn-secondary"
                  style={{ fontSize: '0.78rem', padding: '4px 10px', color: 'var(--cyan-400)' }}
                >
                  <Plus size={14} />
                  <span>Add Project</span>
                </button>
              </div>

              {formData.projects.map((project, pIdx) => (
                <div
                  key={project.id || pIdx}
                  style={{
                    background: 'rgba(15, 23, 42, 0.75)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '10px',
                    padding: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1 }}>
                      <span className="badge badge-indigo">#{pIdx + 1}</span>
                      <input
                        type="text"
                        className="input-field"
                        style={{ fontWeight: 700, fontSize: '0.95rem', color: '#ffffff' }}
                        value={project.title}
                        onChange={(e) => handleProjectFieldChange(pIdx, 'title', e.target.value)}
                        placeholder="Project Title"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveProject(pIdx)}
                      className="btn-ghost"
                      style={{ color: '#ef4444', padding: '4px 8px' }}
                      title="Delete project"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-dim)', marginBottom: '3px' }}>
                        Technologies Used
                      </label>
                      <input
                        type="text"
                        className="input-field"
                        value={project.technologies}
                        onChange={(e) => handleProjectFieldChange(pIdx, 'technologies', e.target.value)}
                        placeholder="e.g. Java 17, Spring Boot, MySQL, JWT"
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-dim)', marginBottom: '3px' }}>
                        Project URL / Repository
                      </label>
                      <input
                        type="text"
                        className="input-field"
                        value={project.link || ''}
                        onChange={(e) => handleProjectFieldChange(pIdx, 'link', e.target.value)}
                        placeholder="https://github.com/..."
                      />
                    </div>
                  </div>

                  {/* Bullet points */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <label style={{ fontSize: '0.76rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                        Achievement & Metric Bullet Points ({project.bullets.length})
                      </label>
                      <button
                        type="button"
                        onClick={() => handleAddProjectBullet(pIdx)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--cyan-400)',
                          fontSize: '0.74rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '3px',
                        }}
                      >
                        <Plus size={12} /> Add Bullet Point
                      </button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {project.bullets.map((bullet, bIdx) => (
                        <div key={bIdx} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ color: 'var(--text-dim)', fontSize: '0.75rem' }}>•</span>
                          <input
                            type="text"
                            className="input-field"
                            style={{ fontSize: '0.8rem', flex: 1 }}
                            value={bullet}
                            onChange={(e) => handleProjectBulletChange(pIdx, bIdx, e.target.value)}
                            placeholder="Describe architecture, responsibility, or metric..."
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveProjectBullet(pIdx, bIdx)}
                            className="btn-ghost"
                            style={{ color: 'var(--text-dim)', padding: '2px 6px' }}
                            title="Remove bullet"
                          >
                            <X size={13} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 4: EDUCATION */}
          {activeTab === 'education' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    Degree & Specialization
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.education.degree}
                    onChange={(e) => handleEducationChange('degree', e.target.value)}
                    placeholder="Degree Name"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    Institution / University
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.education.institution}
                    onChange={(e) => handleEducationChange('institution', e.target.value)}
                    placeholder="College / University Name"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    Location
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.education.location}
                    onChange={(e) => handleEducationChange('location', e.target.value)}
                    placeholder="City, State"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    Study Period / Graduation
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.education.period}
                    onChange={(e) => handleEducationChange('period', e.target.value)}
                    placeholder="e.g. 2021 - 2025"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--emerald-400)', marginBottom: '4px' }}>
                    Grade / Cumulative CGPA
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.education.grade}
                    onChange={(e) => handleEducationChange('grade', e.target.value)}
                    placeholder="e.g. 8.4 CGPA"
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  Key Coursework & Subjects
                </label>
                <textarea
                  className="input-field"
                  rows={3}
                  value={formData.education.coursework}
                  onChange={(e) => handleEducationChange('coursework', e.target.value)}
                  placeholder="e.g. Data Structures & Algorithms, OOP in Java, DBMS, Computer Networks, Operating Systems"
                  style={{ width: '100%', resize: 'vertical' }}
                />
              </div>
            </div>
          )}

          {/* TAB 5: ACHIEVEMENTS */}
          {activeTab === 'achievements' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Verified achievements, competitive programming metrics, and coding symposiums:
                </span>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="text"
                  className="input-field"
                  value={newAchievement}
                  onChange={(e) => setNewAchievement(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddAchievement();
                    }
                  }}
                  placeholder="Type an achievement (e.g. Finalist in Hackathon, 280+ Problems Solved)..."
                  style={{ flex: 1 }}
                />
                <button
                  type="button"
                  onClick={handleAddAchievement}
                  className="btn-primary"
                  style={{ fontSize: '0.82rem', padding: '0.5rem 1rem' }}
                >
                  <Plus size={14} /> Add
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {formData.achievements.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      background: 'rgba(15, 23, 42, 0.7)',
                      padding: '0.6rem 0.85rem',
                      borderRadius: '8px',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <span style={{ color: 'var(--amber-400)', fontSize: '0.9rem' }}>🏆</span>
                    <input
                      type="text"
                      className="input-field"
                      style={{ flex: 1, fontSize: '0.82rem' }}
                      value={item}
                      onChange={(e) => handleAchievementChange(idx, e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveAchievement(idx)}
                      className="btn-ghost"
                      style={{ color: '#ef4444', padding: '3px 6px' }}
                      title="Remove achievement"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 4. Modal Footer Actions */}
        <div
          style={{
            padding: '1.25rem 1.75rem',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'rgba(15, 23, 42, 0.75)',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}
        >
          <button
            type="button"
            onClick={handleResetToVerified}
            className="btn-ghost"
            style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}
          >
            <RotateCcw size={14} />
            <span>Reset to Verified Data</span>
          </button>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
              style={{ fontSize: '0.84rem', padding: '0.55rem 1.25rem' }}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="btn-primary"
              style={{
                fontSize: '0.84rem',
                padding: '0.55rem 1.5rem',
                background: saveNotification
                  ? '#10b981'
                  : 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
                fontWeight: 700,
              }}
            >
              {saveNotification ? <Check size={16} /> : <Save size={16} />}
              <span>{saveNotification ? 'Changes Saved!' : 'Save Changes'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
