import React, { useState } from 'react';
import {
  Sparkles,
  Bot,
  BrainCircuit,
  Boxes,
  Cpu,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Zap,
  Code2,
  Target,
  Map,
  FileText,
  Flame,
  Database,
  GraduationCap,
  Check,
  Briefcase,
  ChevronRight,
  ShieldCheck,
  Star,
} from 'lucide-react';
import {
  CareerProfile,
  Project,
  SkillCategory,
  NavigationTab,
} from '../../types';
import {
  initialRoadmap,
  initialJobs,
} from '../../data/profileData';

interface OverviewTabProps {
  profile: CareerProfile;
  projects: Project[];
  skillCategories: SkillCategory[];
  onSelectTab: (tab: NavigationTab) => void;
  onOpenProjectModal: (project: Project) => void;
  onAskTwin: (query: string) => void;
  onOpenRecruiterModal: () => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  profile,
  projects,
  skillCategories,
  onSelectTab,
  onOpenProjectModal,
  onAskTwin,
  onOpenRecruiterModal,
}) => {
  // State for interactive tab elements
  const [selectedSkillCategory, setSelectedSkillCategory] = useState<string>(
    skillCategories[0]?.id || 'core_java'
  );
  const [projectFilter, setProjectFilter] = useState<string>('all');
  const [activeRecommendationIdx, setActiveRecommendationIdx] = useState<number>(0);

  const hireHubProject = projects.find((p) => p.id === 'hirehub-job-portal') || projects[0];

  // Filtered projects
  const filteredProjects = projects.filter((p) => {
    if (projectFilter === 'all') return true;
    if (projectFilter === 'featured') return p.featured;
    if (projectFilter === 'backend')
      return p.category === 'Java Backend' || p.category === 'Spring Boot';
    return true;
  });

  // Current active skill category details
  const activeCategoryObj =
    skillCategories.find((c) => c.id === selectedSkillCategory) || skillCategories[0];

  // Dynamic Greeting based on client hour
  const currentHour = new Date().getHours();
  const greeting =
    currentHour < 12 ? 'Good morning' : currentHour < 18 ? 'Good afternoon' : 'Good evening';

  // AI Career Recommendations List
  const recommendations = [
    {
      id: 1,
      type: 'High Impact Project',
      icon: <CheckCircle2 size={16} />,
      iconColor: 'var(--emerald-400)',
      borderColor: 'rgba(16, 185, 129, 0.35)',
      title: 'Highlight HireHub Architecture & MySQL Indexing',
      description:
        'Your HireHub Job Portal demonstrates production-grade Spring Boot & JWT patterns. In technical interviews, emphasize your 65% latency reduction achieved via composite MySQL indexing on job searches.',
      actionPrompt:
        'Tell me how to explain the HireHub Job Portal architecture and MySQL composite index optimization in a backend interview.',
      tag: 'Portfolio Defense',
    },
    {
      id: 2,
      type: 'Placement DSA Sprint',
      icon: <Flame size={16} />,
      iconColor: '#818cf8',
      borderColor: 'rgba(99, 102, 241, 0.35)',
      title: 'Strengthen Graph BFS/DFS & 2D Dynamic Programming',
      description:
        'You have solved 280+ problems across LeetCode & GFG. Completing 5 additional medium-difficulty Graph and DP problems will bring your problem-solving readiness for Tier-1 product assessments to 100%.',
      actionPrompt:
        'What are the most frequent Dynamic Programming and Graph interview patterns asked in Java backend placement rounds?',
      tag: 'DSA Assessment',
    },
    {
      id: 3,
      type: 'Spring Framework Tip',
      icon: <Zap size={16} />,
      iconColor: 'var(--cyan-400)',
      borderColor: 'rgba(6, 182, 212, 0.35)',
      title: 'Review Spring Bean Lifecycle & Scope Annotations',
      description:
        'Be prepared to articulate the differences between Singleton and Prototype scopes, @Component vs @Service vs @Repository, and how Spring Boot avoids circular dependency issues with setter injection.',
      actionPrompt:
        'Explain Spring Boot Bean lifecycle, component scanning, and dependency injection nuances for a technical interview round.',
      tag: 'Core Frameworks',
    },
    {
      id: 4,
      type: 'System Design Trajectory',
      icon: <Boxes size={16} />,
      iconColor: '#c084fc',
      borderColor: 'rgba(168, 85, 247, 0.35)',
      title: 'Containerize Backend Services with Docker',
      description:
        'Writing a multi-stage Dockerfile and docker-compose script for Spring Boot and MySQL will significantly boost your Low-Level System Design & DevOps credibility for Cloud roles.',
      actionPrompt:
        'How do I write a production multi-stage Dockerfile for a Spring Boot 3 Java application with MySQL?',
      tag: 'DevOps & LLD',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
      {/* 1. HERO BANNER: Welcome Message & Career Readiness */}
      <section
        className="glass-panel"
        style={{
          padding: '2.5rem',
          position: 'relative',
          overflow: 'hidden',
          background:
            'linear-gradient(135deg, rgba(17, 24, 39, 0.96) 0%, rgba(13, 17, 28, 0.98) 100%)',
          border: '1px solid rgba(99, 102, 241, 0.35)',
          boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.7)',
        }}
      >
        {/* Ambient Glows */}
        <div
          style={{
            position: 'absolute',
            top: '-70px',
            right: '-40px',
            width: '360px',
            height: '360px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(99, 102, 241, 0.25) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-60px',
            left: '20%',
            width: '300px',
            height: '300px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.18) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '2.5rem',
            position: 'relative',
            zIndex: 1,
          }}
        >
          {/* Left: Welcome Message for Poovarasan M */}
          <div style={{ flex: 1, minWidth: '320px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                marginBottom: '1rem',
                flexWrap: 'wrap',
              }}
            >
              <span className="badge badge-emerald">
                <span className="status-pip" style={{ width: '6px', height: '6px' }} />
                {profile.status}
              </span>
              <span className="badge badge-indigo">
                <Sparkles size={12} />
                {profile.twinVersion}
              </span>
              <span className="badge badge-cyan">
                <GraduationCap size={13} />
                {profile.degree} (8.4 CGPA)
              </span>
            </div>

            <h1
              style={{
                fontSize: '2.5rem',
                fontWeight: 800,
                letterSpacing: '-0.025em',
                lineHeight: 1.2,
                marginBottom: '0.5rem',
              }}
            >
              {greeting},{' '}
              <span className="gradient-text" style={{ fontWeight: 800 }}>
                {profile.name}
              </span>{' '}
              👋
            </h1>

            <p
              style={{
                fontSize: '1.1rem',
                fontWeight: 600,
                color: 'var(--cyan-400)',
                marginBottom: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                flexWrap: 'wrap',
              }}
            >
              <span>Goal: {profile.careerGoal}</span>
              <span style={{ color: 'var(--text-dim)' }}>•</span>
              <span style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                {profile.location}
              </span>
              <span style={{ color: 'var(--text-dim)' }}>•</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--emerald-400)' }}>
                Target: ₹6.0L - ₹12.0L LPA
              </span>
            </p>

            <p
              style={{
                fontSize: '0.95rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.65,
                maxWidth: '680px',
                marginBottom: '1.75rem',
              }}
            >
              {profile.summary}
            </p>

            {/* Quick CTAs in Hero */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <button
                onClick={() => onSelectTab('twin')}
                className="btn-primary"
                style={{
                  padding: '0.75rem 1.4rem',
                  fontSize: '0.92rem',
                  boxShadow: '0 8px 20px rgba(99, 102, 241, 0.35)',
                }}
              >
                <Bot size={18} />
                <span>Ask AI Career Twin</span>
              </button>

              <button
                onClick={() => onSelectTab('interview')}
                className="btn-secondary"
                style={{
                  padding: '0.75rem 1.25rem',
                  borderColor: 'rgba(99, 102, 241, 0.4)',
                }}
              >
                <BrainCircuit size={18} color="#818cf8" />
                <span>Simulate Mock Interview</span>
              </button>

              <button
                onClick={onOpenRecruiterModal}
                className="btn-secondary"
                style={{ padding: '0.75rem 1.25rem' }}
              >
                <ShieldCheck size={18} color="var(--emerald-400)" />
                <span>Recruiter Dossier</span>
              </button>
            </div>
          </div>

          {/* Right: Career Readiness Score Card */}
          <div
            style={{
              background: 'rgba(10, 14, 26, 0.92)',
              border: '1px solid rgba(99, 102, 241, 0.4)',
              borderRadius: '24px',
              padding: '2rem 2.25rem',
              textAlign: 'center',
              minWidth: '270px',
              boxShadow:
                '0 15px 35px rgba(0, 0, 0, 0.6), 0 0 30px rgba(99, 102, 241, 0.18)',
            }}
          >
            <div
              style={{
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '0.5rem',
              }}
            >
              Career Readiness Index
            </div>

            <div
              style={{
                fontSize: '3.6rem',
                fontWeight: 800,
                fontFamily: 'var(--font-mono)',
                background:
                  'linear-gradient(135deg, #34d399 0%, #22d3ee 50%, #818cf8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                lineHeight: 1.1,
              }}
            >
              {profile.alignmentScore}%
            </div>

            <div
              style={{
                fontSize: '0.82rem',
                color: 'var(--emerald-400)',
                fontWeight: 600,
                marginTop: '0.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem',
              }}
            >
              <TrendingUp size={16} />
              <span>Placement Ready: High Match</span>
            </div>

            {/* Score Breakdown Bars */}
            <div
              style={{
                marginTop: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem',
                textAlign: 'left',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.74rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span>Java & Spring Boot</span>
                  <span style={{ color: 'var(--cyan-400)', fontWeight: 600 }}>92%</span>
                </div>
                <div
                  style={{
                    height: '5px',
                    background: 'rgba(255,255,255,0.08)',
                    borderRadius: '3px',
                    overflow: 'hidden',
                    marginTop: '3px',
                  }}
                >
                  <div
                    style={{
                      width: '92%',
                      height: '100%',
                      background: 'linear-gradient(90deg, #06b6d4, #22d3ee)',
                    }}
                  />
                </div>
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.74rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span>DSA & Problem Solving</span>
                  <span style={{ color: '#818cf8', fontWeight: 600 }}>88%</span>
                </div>
                <div
                  style={{
                    height: '5px',
                    background: 'rgba(255,255,255,0.08)',
                    borderRadius: '3px',
                    overflow: 'hidden',
                    marginTop: '3px',
                  }}
                >
                  <div
                    style={{
                      width: '88%',
                      height: '100%',
                      background: 'linear-gradient(90deg, #6366f1, #818cf8)',
                    }}
                  />
                </div>
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.74rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span>MySQL & Relational DBMS</span>
                  <span style={{ color: 'var(--emerald-400)', fontWeight: 600 }}>90%</span>
                </div>
                <div
                  style={{
                    height: '5px',
                    background: 'rgba(255,255,255,0.08)',
                    borderRadius: '3px',
                    overflow: 'hidden',
                    marginTop: '3px',
                  }}
                >
                  <div
                    style={{
                      width: '90%',
                      height: '100%',
                      background: 'linear-gradient(90deg, #10b981, #34d399)',
                    }}
                  />
                </div>
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.74rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span>System Design & Architecture</span>
                  <span style={{ color: '#f59e0b', fontWeight: 600 }}>78%</span>
                </div>
                <div
                  style={{
                    height: '5px',
                    background: 'rgba(255,255,255,0.08)',
                    borderRadius: '3px',
                    overflow: 'hidden',
                    marginTop: '3px',
                  }}
                >
                  <div
                    style={{
                      width: '78%',
                      height: '100%',
                      background: 'linear-gradient(90deg, #d97706, #f59e0b)',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. AI CAREER RECOMMENDATIONS & QUICK ACTIONS */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '1.75rem',
        }}
      >
        {/* AI Career Recommendation Card */}
        <div
          className="glass-panel"
          style={{
            padding: '2rem',
            background:
              'linear-gradient(135deg, rgba(23, 30, 52, 0.88) 0%, rgba(13, 17, 30, 0.85) 100%)',
            border: '1px solid rgba(6, 182, 212, 0.35)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1.25rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div
                  style={{
                    padding: '8px',
                    borderRadius: '10px',
                    background: 'rgba(6, 182, 212, 0.15)',
                    color: 'var(--cyan-400)',
                    display: 'flex',
                  }}
                >
                  <Sparkles size={20} />
                </div>
                <div>
                  <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                    AI Career Recommendations
                  </h2>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Personalized insights for Java Backend Placements
                  </span>
                </div>
              </div>

              {/* Step dots */}
              <div style={{ display: 'flex', gap: '5px' }}>
                {recommendations.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveRecommendationIdx(idx)}
                    style={{
                      width: idx === activeRecommendationIdx ? '18px' : '6px',
                      height: '6px',
                      borderRadius: '3px',
                      background:
                        idx === activeRecommendationIdx
                          ? 'var(--cyan-400)'
                          : 'rgba(255, 255, 255, 0.2)',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      padding: 0,
                    }}
                    title={`Recommendation ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Current Featured Recommendation Box */}
            {(() => {
              const rec = recommendations[activeRecommendationIdx];
              return (
                <div
                  style={{
                    background: 'rgba(11, 15, 27, 0.75)',
                    border: `1px solid ${rec.borderColor}`,
                    borderRadius: '14px',
                    padding: '1.25rem',
                    marginBottom: '1rem',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '0.6rem',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: rec.iconColor,
                        fontWeight: 700,
                        fontSize: '0.85rem',
                      }}
                    >
                      {rec.icon}
                      <span>{rec.type}</span>
                    </div>
                    <span className="badge badge-indigo" style={{ fontSize: '0.68rem' }}>
                      {rec.tag}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: '1rem',
                      fontWeight: 700,
                      color: '#ffffff',
                      marginBottom: '0.45rem',
                    }}
                  >
                    {rec.title}
                  </h3>

                  <p
                    style={{
                      fontSize: '0.88rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.55,
                      marginBottom: '1rem',
                    }}
                  >
                    {rec.description}
                  </p>

                  <button
                    onClick={() => onAskTwin(rec.actionPrompt)}
                    className="btn-primary"
                    style={{
                      width: '100%',
                      padding: '0.65rem',
                      fontSize: '0.85rem',
                      justifyContent: 'center',
                    }}
                  >
                    <Bot size={15} />
                    <span>Ask AI Twin to Explain This</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              );
            })()}
          </div>

          {/* Quick interactive prompt pills */}
          <div>
            <span
              style={{
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
                fontWeight: 600,
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '0.5rem',
              }}
            >
              Suggested Discussion Starters:
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              <button
                onClick={() =>
                  onAskTwin(
                    'What are the most commonly tested Spring Boot and Java concurrency interview questions?'
                  )
                }
                className="badge badge-cyan"
                style={{ cursor: 'pointer', border: 'none', padding: '5px 10px' }}
              >
                ⚡ Java Concurrency Prep
              </button>
              <button
                onClick={() =>
                  onAskTwin(
                    'Evaluate my current profile against a Junior Backend Engineer role at Zoho.'
                  )
                }
                className="badge badge-emerald"
                style={{ cursor: 'pointer', border: 'none', padding: '5px 10px' }}
              >
                🏢 Zoho Placement Fit
              </button>
              <button
                onClick={() =>
                  onAskTwin(
                    'Show me an optimal Java implementation of LRU Cache with explanation.'
                  )
                }
                className="badge badge-indigo"
                style={{ cursor: 'pointer', border: 'none', padding: '5px 10px' }}
              >
                🧩 LRU Cache Java Code
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div
          className="glass-panel"
          style={{
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1.25rem',
              }}
            >
              <div>
                <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                  Quick Actions
                </h2>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Placement & Preparation Shortcuts
                </span>
              </div>
              <span className="badge badge-purple">
                <Zap size={12} /> 8 Modules
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                gap: '0.85rem',
              }}
            >
              <button
                onClick={() => onSelectTab('twin')}
                className="glass-card"
                style={{
                  padding: '0.9rem',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem',
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    padding: '7px',
                    borderRadius: '8px',
                    background: 'rgba(99, 102, 241, 0.18)',
                    color: '#818cf8',
                    width: 'fit-content',
                  }}
                >
                  <Bot size={18} />
                </div>
                <span style={{ fontSize: '0.86rem', fontWeight: 600, color: '#ffffff' }}>
                  Chat with Twin
                </span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Interactive AI queries
                </span>
              </button>

              <button
                onClick={() => onSelectTab('interview')}
                className="glass-card"
                style={{
                  padding: '0.9rem',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem',
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    padding: '7px',
                    borderRadius: '8px',
                    background: 'rgba(6, 182, 212, 0.18)',
                    color: 'var(--cyan-400)',
                    width: 'fit-content',
                  }}
                >
                  <BrainCircuit size={18} />
                </div>
                <span style={{ fontSize: '0.86rem', fontWeight: 600, color: '#ffffff' }}>
                  Mock Interview
                </span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Java & System Q&A
                </span>
              </button>

              <button
                onClick={() => onSelectTab('dsa')}
                className="glass-card"
                style={{
                  padding: '0.9rem',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem',
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    padding: '7px',
                    borderRadius: '8px',
                    background: 'rgba(16, 185, 129, 0.18)',
                    color: 'var(--emerald-400)',
                    width: 'fit-content',
                  }}
                >
                  <Code2 size={18} />
                </div>
                <span style={{ fontSize: '0.86rem', fontWeight: 600, color: '#ffffff' }}>
                  DSA Tracker
                </span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  280+ Problems
                </span>
              </button>

              <button
                onClick={() => onSelectTab('projects')}
                className="glass-card"
                style={{
                  padding: '0.9rem',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem',
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    padding: '7px',
                    borderRadius: '8px',
                    background: 'rgba(245, 158, 11, 0.18)',
                    color: 'var(--amber-400)',
                    width: 'fit-content',
                  }}
                >
                  <Boxes size={18} />
                </div>
                <span style={{ fontSize: '0.86rem', fontWeight: 600, color: '#ffffff' }}>
                  Projects ({projects.length})
                </span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  HireHub & Microservices
                </span>
              </button>

              <button
                onClick={() => onSelectTab('roadmap')}
                className="glass-card"
                style={{
                  padding: '0.9rem',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem',
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    padding: '7px',
                    borderRadius: '8px',
                    background: 'rgba(168, 85, 247, 0.18)',
                    color: '#c084fc',
                    width: 'fit-content',
                  }}
                >
                  <Map size={18} />
                </div>
                <span style={{ fontSize: '0.86rem', fontWeight: 600, color: '#ffffff' }}>
                  Roadmap
                </span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  7 Career Milestones
                </span>
              </button>

              <button
                onClick={() => onSelectTab('skill-gap')}
                className="glass-card"
                style={{
                  padding: '0.9rem',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem',
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    padding: '7px',
                    borderRadius: '8px',
                    background: 'rgba(239, 68, 68, 0.18)',
                    color: '#f87171',
                    width: 'fit-content',
                  }}
                >
                  <Target size={18} />
                </div>
                <span style={{ fontSize: '0.86rem', fontWeight: 600, color: '#ffffff' }}>
                  Skill Gap
                </span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Target benchmark
                </span>
              </button>

              <button
                onClick={() => onSelectTab('resume')}
                className="glass-card"
                style={{
                  padding: '0.9rem',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem',
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    padding: '7px',
                    borderRadius: '8px',
                    background: 'rgba(59, 130, 246, 0.18)',
                    color: '#60a5fa',
                    width: 'fit-content',
                  }}
                >
                  <FileText size={18} />
                </div>
                <span style={{ fontSize: '0.86rem', fontWeight: 600, color: '#ffffff' }}>
                  Resume View
                </span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  ATS-optimized
                </span>
              </button>

              <button
                onClick={() => onSelectTab('jobs')}
                className="glass-card"
                style={{
                  padding: '0.9rem',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem',
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    padding: '7px',
                    borderRadius: '8px',
                    background: 'rgba(16, 185, 129, 0.18)',
                    color: 'var(--emerald-400)',
                    width: 'fit-content',
                  }}
                >
                  <Briefcase size={18} />
                </div>
                <span style={{ fontSize: '0.86rem', fontWeight: 600, color: '#ffffff' }}>
                  Job Board ({initialJobs.length})
                </span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Zoho, CTS, TCS
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. KEY METRICS TELEMETRY GRID */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.25rem',
        }}
      >
        <div
          className="glass-card"
          onClick={() => onSelectTab('dsa')}
          style={{ cursor: 'pointer' }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '0.75rem',
            }}
          >
            <span
              style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}
            >
              DSA Problems Solved
            </span>
            <div
              style={{
                padding: '6px',
                borderRadius: '8px',
                background: 'rgba(99, 102, 241, 0.15)',
                color: '#818cf8',
              }}
            >
              <Code2 size={18} />
            </div>
          </div>
          <div style={{ fontSize: '2.1rem', fontWeight: 800, color: '#ffffff' }}>
            {profile.dsaSolvedCount}+
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--emerald-400)', marginTop: '0.25rem' }}>
            LeetCode Rating: 1650+ • 18d Streak 🔥
          </div>
        </div>

        <div
          className="glass-card"
          onClick={() => onOpenProjectModal(hireHubProject)}
          style={{ cursor: 'pointer' }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '0.75rem',
            }}
          >
            <span
              style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}
            >
              Flagship Project
            </span>
            <div
              style={{
                padding: '6px',
                borderRadius: '8px',
                background: 'rgba(6, 182, 212, 0.15)',
                color: 'var(--cyan-400)',
              }}
            >
              <Boxes size={18} />
            </div>
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#ffffff' }}>
            HireHub Portal
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--cyan-400)', marginTop: '0.25rem' }}>
            Spring Boot + MySQL + 42+ APIs
          </div>
        </div>

        <div
          className="glass-card"
          onClick={() => onSelectTab('skills')}
          style={{ cursor: 'pointer' }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '0.75rem',
            }}
          >
            <span
              style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}
            >
              Database Query Latency
            </span>
            <div
              style={{
                padding: '6px',
                borderRadius: '8px',
                background: 'rgba(16, 185, 129, 0.15)',
                color: 'var(--emerald-400)',
              }}
            >
              <Database size={18} />
            </div>
          </div>
          <div style={{ fontSize: '2.1rem', fontWeight: 800, color: '#ffffff' }}>
            &lt; 25ms
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Optimized with MySQL composite index
          </div>
        </div>

        <div
          className="glass-card"
          onClick={() => onSelectTab('analytics')}
          style={{ cursor: 'pointer' }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '0.75rem',
            }}
          >
            <span
              style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}
            >
              AI Twin Inquiries Handled
            </span>
            <div
              style={{
                padding: '6px',
                borderRadius: '8px',
                background: 'rgba(245, 158, 11, 0.15)',
                color: 'var(--amber-400)',
              }}
            >
              <Bot size={18} />
            </div>
          </div>
          <div style={{ fontSize: '2.1rem', fontWeight: 800, color: '#ffffff' }}>
            {profile.inquiriesHandled}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--emerald-400)', marginTop: '0.25rem' }}>
            Active Recruiter & Technical sessions
          </div>
        </div>
      </section>

      {/* 4. PROJECTS SECTION (Flagship Showcase & Multi-Project Grid) */}
      <section>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1.25rem',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Boxes size={20} color="var(--primary-500)" />
              <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                Featured Engineering Projects
              </h2>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>
              Full-cycle Java backend implementation with Spring Boot, MySQL & Spring Security.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {/* Filter buttons */}
            <div
              style={{
                display: 'flex',
                background: 'rgba(15, 23, 42, 0.8)',
                padding: '3px',
                borderRadius: '8px',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <button
                onClick={() => setProjectFilter('all')}
                style={{
                  padding: '4px 10px',
                  fontSize: '0.76rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: projectFilter === 'all' ? 'var(--primary-600)' : 'transparent',
                  color: projectFilter === 'all' ? '#ffffff' : 'var(--text-muted)',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                All ({projects.length})
              </button>
              <button
                onClick={() => setProjectFilter('featured')}
                style={{
                  padding: '4px 10px',
                  fontSize: '0.76rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: projectFilter === 'featured' ? 'var(--primary-600)' : 'transparent',
                  color: projectFilter === 'featured' ? '#ffffff' : 'var(--text-muted)',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                Featured
              </button>
              <button
                onClick={() => setProjectFilter('backend')}
                style={{
                  padding: '4px 10px',
                  fontSize: '0.76rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: projectFilter === 'backend' ? 'var(--primary-600)' : 'transparent',
                  color: projectFilter === 'backend' ? '#ffffff' : 'var(--text-muted)',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                Backend/Spring
              </button>
            </div>

            <button
              onClick={() => onSelectTab('projects')}
              className="btn-ghost"
              style={{ fontSize: '0.85rem', color: 'var(--cyan-400)' }}
            >
              <span>Full Portfolio</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Flagship Highlight Banner */}
        <div
          className="glass-panel"
          style={{
            padding: '2.25rem',
            background:
              'linear-gradient(135deg, rgba(17, 24, 42, 0.94) 0%, rgba(13, 17, 30, 0.94) 100%)',
            border: '1px solid rgba(99, 102, 241, 0.35)',
            marginBottom: '1.5rem',
            cursor: 'pointer',
            transition: 'border-color 0.2s ease',
          }}
          onClick={() => onOpenProjectModal(hireHubProject)}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: '1rem',
              marginBottom: '1rem',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '0.5rem',
                  flexWrap: 'wrap',
                }}
              >
                <span className="badge badge-emerald">
                  <Star size={11} /> Primary Flagship
                </span>
                <span className="badge badge-indigo">Java 17 & Spring Boot</span>
                <span className="badge badge-cyan">MySQL 8.0 & JPA</span>
                <span className="badge badge-purple">JWT + RBAC Security</span>
              </div>
              <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                {hireHubProject.title}
              </h3>
              <p
                style={{
                  fontSize: '0.94rem',
                  color: 'var(--cyan-400)',
                  marginTop: '4px',
                  maxWidth: '750px',
                }}
              >
                {hireHubProject.subtitle}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                className="btn-primary"
                style={{ fontSize: '0.85rem', padding: '0.55rem 1.15rem' }}
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenProjectModal(hireHubProject);
                }}
              >
                <span>Architecture Deep Dive</span>
                <ArrowRight size={15} />
              </button>
              <button
                className="btn-secondary"
                style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}
                onClick={(e) => {
                  e.stopPropagation();
                  onAskTwin(
                    `Explain the architecture, database schema, and security flow of ${hireHubProject.title}.`
                  );
                }}
              >
                <Bot size={15} />
                <span>Ask Twin</span>
              </button>
            </div>
          </div>

          <p
            style={{
              fontSize: '0.92rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              marginBottom: '1.5rem',
              maxWidth: '850px',
            }}
          >
            {hireHubProject.description}
          </p>

          {/* Key Metrics Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: '0.85rem',
              marginBottom: '1.5rem',
            }}
          >
            {hireHubProject.metrics.map((m, idx) => (
              <div
                key={idx}
                style={{
                  background: 'rgba(11, 15, 27, 0.75)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '10px',
                  padding: '0.85rem 1rem',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: '1.35rem',
                    fontWeight: 800,
                    color: 'var(--cyan-400)',
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {m.value}
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '3px' }}>
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Tech Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {hireHubProject.technologies.map((tech, idx) => (
              <span
                key={idx}
                style={{
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-mono)',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  background: 'rgba(99, 102, 241, 0.1)',
                  border: '1px solid rgba(99, 102, 241, 0.25)',
                  color: '#a5b4fc',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Additional Projects Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {filteredProjects
            .filter((p) => p.id !== 'hirehub-job-portal')
            .slice(0, 3)
            .map((proj) => (
              <div
                key={proj.id}
                className="glass-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '1.5rem',
                  cursor: 'pointer',
                }}
                onClick={() => onOpenProjectModal(proj)}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.75rem',
                    }}
                  >
                    <span className="badge badge-cyan" style={{ fontSize: '0.7rem' }}>
                      {proj.category}
                    </span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      {proj.metrics[0]?.value}
                    </span>
                  </div>

                  <h4
                    style={{
                      fontSize: '1.15rem',
                      fontWeight: 700,
                      color: '#ffffff',
                      marginBottom: '0.4rem',
                    }}
                  >
                    {proj.title}
                  </h4>

                  <p
                    style={{
                      fontSize: '0.84rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.5,
                      marginBottom: '1rem',
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {proj.description}
                  </p>
                </div>

                <div>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.35rem',
                      marginBottom: '1rem',
                    }}
                  >
                    {proj.technologies.slice(0, 4).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        style={{
                          fontSize: '0.7rem',
                          padding: '2px 7px',
                          borderRadius: '4px',
                          background: 'rgba(255, 255, 255, 0.05)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                    {proj.technologies.length > 4 && (
                      <span
                        style={{
                          fontSize: '0.7rem',
                          padding: '2px 7px',
                          borderRadius: '4px',
                          background: 'rgba(255, 255, 255, 0.05)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        +{proj.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      borderTop: '1px solid var(--border-subtle)',
                      paddingTop: '0.75rem',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.78rem',
                        color: 'var(--cyan-400)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                      }}
                    >
                      <span>Explore details</span>
                      <ChevronRight size={14} />
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAskTwin(`Explain key design decisions in ${proj.title}.`);
                      }}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#818cf8',
                        fontSize: '0.75rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                      }}
                    >
                      <Bot size={13} />
                      <span>Ask Twin</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* 5. SKILLS PROGRESS & LEARNING ROADMAP DUAL SECTION */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '1.75rem',
        }}
      >
        {/* Skills Progress Card with Category Switcher */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1.25rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div
                style={{
                  padding: '7px',
                  borderRadius: '8px',
                  background: 'rgba(99, 102, 241, 0.15)',
                  color: '#818cf8',
                }}
              >
                <Cpu size={18} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                  Skills Progress
                </h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Core Java, Frameworks & Database Proficiency
                </span>
              </div>
            </div>
            <button
              onClick={() => onSelectTab('skills')}
              className="btn-ghost"
              style={{ fontSize: '0.8rem', color: 'var(--cyan-400)' }}
            >
              <span>Full Matrix</span>
              <ArrowRight size={14} />
            </button>
          </div>

          {/* Category Selector Tabs */}
          <div
            style={{
              display: 'flex',
              gap: '0.4rem',
              overflowX: 'auto',
              paddingBottom: '0.5rem',
              marginBottom: '1.25rem',
            }}
          >
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedSkillCategory(cat.id)}
                style={{
                  padding: '5px 11px',
                  fontSize: '0.75rem',
                  borderRadius: '8px',
                  border:
                    selectedSkillCategory === cat.id
                      ? '1px solid var(--primary-500)'
                      : '1px solid var(--border-subtle)',
                  background:
                    selectedSkillCategory === cat.id
                      ? 'rgba(99, 102, 241, 0.2)'
                      : 'rgba(15, 23, 42, 0.6)',
                  color: selectedSkillCategory === cat.id ? '#ffffff' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  fontWeight: selectedSkillCategory === cat.id ? 600 : 400,
                  transition: 'all 0.15s ease',
                }}
              >
                {cat.name.split(' ')[0]}
              </button>
            ))}
          </div>

          {/* Active Category Skills List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {activeCategoryObj.skills.map((skill) => (
              <div
                key={skill.id}
                style={{
                  background: 'rgba(11, 15, 27, 0.6)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '10px',
                  padding: '0.85rem 1rem',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.4rem',
                  }}
                >
                  <span style={{ fontWeight: 600, color: '#ffffff', fontSize: '0.88rem' }}>
                    {skill.name}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span
                      style={{
                        fontSize: '0.78rem',
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--cyan-400)',
                        fontWeight: 600,
                      }}
                    >
                      {skill.level}%
                    </span>
                    <button
                      onClick={() =>
                        onAskTwin(
                          `Test my understanding of ${skill.name} with an interview level question.`
                        )
                      }
                      title="Test skill with AI Twin"
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                        display: 'flex',
                        padding: 0,
                      }}
                    >
                      <Bot size={14} />
                    </button>
                  </div>
                </div>

                {/* Progress bar */}
                <div
                  style={{
                    height: '6px',
                    background: 'rgba(255, 255, 255, 0.08)',
                    borderRadius: '9999px',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${skill.level}%`,
                      height: '100%',
                      background:
                        skill.level >= 90
                          ? 'linear-gradient(90deg, #10b981, #34d399)'
                          : skill.level >= 80
                          ? 'linear-gradient(90deg, #6366f1, #22d3ee)'
                          : 'linear-gradient(90deg, #f59e0b, #fbbf24)',
                      borderRadius: '9999px',
                    }}
                  />
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '0.4rem',
                  }}
                >
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {skill.description}
                  </span>
                  <span style={{ fontSize: '0.68rem', color: '#818cf8', whiteSpace: 'nowrap' }}>
                    {skill.years} yrs exp
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Progress & Milestones */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1.25rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div
                style={{
                  padding: '7px',
                  borderRadius: '8px',
                  background: 'rgba(6, 182, 212, 0.15)',
                  color: 'var(--cyan-400)',
                }}
              >
                <Map size={18} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                  Learning Progress & Milestones
                </h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Structured Placement Preparation Roadmap
                </span>
              </div>
            </div>
            <button
              onClick={() => onSelectTab('roadmap')}
              className="btn-ghost"
              style={{ fontSize: '0.8rem', color: 'var(--cyan-400)' }}
            >
              <span>Full Roadmap</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {initialRoadmap.slice(0, 5).map((milestone) => (
              <div
                key={milestone.id}
                style={{
                  background: 'rgba(17, 24, 39, 0.65)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '10px',
                  padding: '0.9rem 1rem',
                  cursor: 'pointer',
                  transition: 'border-color 0.15s ease',
                }}
                onClick={() =>
                  onAskTwin(
                    `Give me a study checklist and review questions for milestone: "${milestone.title}".`
                  )
                }
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.4rem',
                  }}
                >
                  <span style={{ fontWeight: 600, color: '#ffffff', fontSize: '0.86rem' }}>
                    {milestone.title}
                  </span>
                  <span
                    className={
                      milestone.status === 'Completed'
                        ? 'badge badge-emerald'
                        : 'badge badge-amber'
                    }
                    style={{ fontSize: '0.68rem' }}
                  >
                    {milestone.progress}% {milestone.status}
                  </span>
                </div>

                {/* Progress Bar */}
                <div
                  style={{
                    height: '4px',
                    background: 'rgba(255, 255, 255, 0.08)',
                    borderRadius: '2px',
                    overflow: 'hidden',
                    marginBottom: '0.45rem',
                  }}
                >
                  <div
                    style={{
                      width: `${milestone.progress}%`,
                      height: '100%',
                      background:
                        milestone.status === 'Completed' ? 'var(--emerald-400)' : '#f59e0b',
                    }}
                  />
                </div>

                <p style={{ fontSize: '0.76rem', color: 'var(--text-muted)', margin: 0 }}>
                  {milestone.description}
                </p>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '0.5rem',
                  }}
                >
                  <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                    {milestone.skillsCovered.slice(0, 2).map((sc, scIdx) => (
                      <span
                        key={scIdx}
                        style={{
                          fontSize: '0.68rem',
                          background: 'rgba(255, 255, 255, 0.05)',
                          padding: '1px 6px',
                          borderRadius: '4px',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {sc}
                      </span>
                    ))}
                  </div>
                  <span style={{ fontSize: '0.7rem', color: '#818cf8' }}>Ask Twin →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. DSA PROGRESS & INTERVIEW READINESS DUAL SECTION */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '1.75rem',
        }}
      >
        {/* DSA Progress Detail Card */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1.25rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div
                style={{
                  padding: '7px',
                  borderRadius: '8px',
                  background: 'rgba(16, 185, 129, 0.15)',
                  color: 'var(--emerald-400)',
                }}
              >
                <Code2 size={18} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                  DSA Progress & Problem Breakdown
                </h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  LeetCode, GFG & Placement Sheets (280+ Solved)
                </span>
              </div>
            </div>
            <button
              onClick={() => onSelectTab('dsa')}
              className="btn-ghost"
              style={{ fontSize: '0.8rem', color: 'var(--cyan-400)' }}
            >
              <span>Solve More</span>
              <ArrowRight size={14} />
            </button>
          </div>

          {/* Difficulty Counters */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '0.75rem',
              marginBottom: '1.25rem',
            }}
          >
            <div
              style={{
                background: 'rgba(16, 185, 129, 0.12)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                borderRadius: '12px',
                padding: '0.9rem',
                textAlign: 'center',
              }}
            >
              <span
                style={{
                  fontSize: '0.72rem',
                  color: 'var(--emerald-400)',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                }}
              >
                Easy
              </span>
              <div
                style={{
                  fontSize: '1.6rem',
                  fontWeight: 800,
                  color: '#ffffff',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                120
              </div>
              <span style={{ fontSize: '0.68rem', color: 'var(--text-dim)' }}>Fundamentals</span>
            </div>

            <div
              style={{
                background: 'rgba(245, 158, 11, 0.12)',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                borderRadius: '12px',
                padding: '0.9rem',
                textAlign: 'center',
              }}
            >
              <span
                style={{
                  fontSize: '0.72rem',
                  color: 'var(--amber-400)',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                }}
              >
                Medium
              </span>
              <div
                style={{
                  fontSize: '1.6rem',
                  fontWeight: 800,
                  color: '#ffffff',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                135
              </div>
              <span style={{ fontSize: '0.68rem', color: 'var(--text-dim)' }}>Core Placement</span>
            </div>

            <div
              style={{
                background: 'rgba(239, 68, 68, 0.12)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                borderRadius: '12px',
                padding: '0.9rem',
                textAlign: 'center',
              }}
            >
              <span
                style={{
                  fontSize: '0.72rem',
                  color: '#f87171',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                }}
              >
                Hard
              </span>
              <div
                style={{
                  fontSize: '1.6rem',
                  fontWeight: 800,
                  color: '#ffffff',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                25
              </div>
              <span style={{ fontSize: '0.68rem', color: 'var(--text-dim)' }}>Advanced</span>
            </div>
          </div>

          {/* Topic Progress Breakdown */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.76rem',
                  color: 'var(--text-secondary)',
                  marginBottom: '2px',
                }}
              >
                <span>Arrays, Strings & Sliding Window</span>
                <span style={{ color: 'var(--emerald-400)', fontWeight: 600 }}>95% Solved</span>
              </div>
              <div
                style={{
                  height: '4px',
                  background: 'rgba(255, 255, 255, 0.06)',
                  borderRadius: '2px',
                  overflow: 'hidden',
                }}
              >
                <div style={{ width: '95%', height: '100%', background: 'var(--emerald-400)' }} />
              </div>
            </div>

            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.76rem',
                  color: 'var(--text-secondary)',
                  marginBottom: '2px',
                }}
              >
                <span>Binary Trees & BST (Traversals & LCA)</span>
                <span style={{ color: 'var(--cyan-400)', fontWeight: 600 }}>90% Solved</span>
              </div>
              <div
                style={{
                  height: '4px',
                  background: 'rgba(255, 255, 255, 0.06)',
                  borderRadius: '2px',
                  overflow: 'hidden',
                }}
              >
                <div style={{ width: '90%', height: '100%', background: 'var(--cyan-400)' }} />
              </div>
            </div>

            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.76rem',
                  color: 'var(--text-secondary)',
                  marginBottom: '2px',
                }}
              >
                <span>Graphs & BFS / DFS Matrix Traversals</span>
                <span style={{ color: '#818cf8', fontWeight: 600 }}>82% Solved</span>
              </div>
              <div
                style={{
                  height: '4px',
                  background: 'rgba(255, 255, 255, 0.06)',
                  borderRadius: '2px',
                  overflow: 'hidden',
                }}
              >
                <div style={{ width: '82%', height: '100%', background: '#818cf8' }} />
              </div>
            </div>

            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.76rem',
                  color: 'var(--text-secondary)',
                  marginBottom: '2px',
                }}
              >
                <span>Dynamic Programming (0/1 Knapsack & Grid)</span>
                <span style={{ color: '#f59e0b', fontWeight: 600 }}>78% Solved</span>
              </div>
              <div
                style={{
                  height: '4px',
                  background: 'rgba(255, 255, 255, 0.06)',
                  borderRadius: '2px',
                  overflow: 'hidden',
                }}
              >
                <div style={{ width: '78%', height: '100%', background: '#f59e0b' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Interview Readiness Matrix */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1.25rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div
                style={{
                  padding: '7px',
                  borderRadius: '8px',
                  background: 'rgba(99, 102, 241, 0.15)',
                  color: '#818cf8',
                }}
              >
                <BrainCircuit size={18} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                  Interview Readiness Matrix
                </h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Technical & HR Rounds Evaluation
                </span>
              </div>
            </div>
            <button
              onClick={() => onSelectTab('interview')}
              className="btn-ghost"
              style={{ fontSize: '0.8rem', color: 'var(--cyan-400)' }}
            >
              <span>Start Simulator</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {[
              {
                subject: 'Core Java & OOPs Concepts',
                status: 'Ready',
                score: '95%',
                color: 'badge-emerald',
                prompt:
                  'Conduct a mock interview on Core Java OOPs, abstract classes vs interfaces, and Java 8 memory model.',
              },
              {
                subject: 'Spring Boot REST Architecture',
                status: 'Ready',
                score: '92%',
                color: 'badge-emerald',
                prompt:
                  'Ask me 3 tough questions on Spring Boot REST API design, exception handling, and transaction management.',
              },
              {
                subject: 'MySQL Schema & Complex Joins',
                status: 'Ready',
                score: '90%',
                color: 'badge-emerald',
                prompt:
                  'Simulate a database interview with SQL query optimization and indexing questions.',
              },
              {
                subject: 'DSA Problem-Solving Rounds',
                status: 'Ready',
                score: '88%',
                color: 'badge-cyan',
                prompt:
                  'Give me a placement coding problem involving sliding window or binary tree traversal in Java.',
              },
              {
                subject: 'Low-Level System Design (LLD)',
                status: 'In Progress',
                score: '78%',
                color: 'badge-amber',
                prompt:
                  'Guide me through designing a Low-Level Object Oriented Parking Lot or Job Portal system in Java.',
              },
              {
                subject: 'HR & Behavioral Questions (STAR)',
                status: 'Ready',
                score: '90%',
                color: 'badge-emerald',
                prompt:
                  'Ask me an HR behavioral question like "Tell me about a challenging bug you fixed" using the STAR method.',
              },
            ].map((round, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.65rem 0.85rem',
                  background: 'rgba(17, 24, 39, 0.55)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '10px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Check size={14} color="var(--emerald-400)" />
                  <span
                    style={{
                      fontSize: '0.84rem',
                      color: 'var(--text-primary)',
                      fontWeight: 500,
                    }}
                  >
                    {round.subject}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span
                    style={{
                      fontSize: '0.76rem',
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--cyan-400)',
                      fontWeight: 600,
                    }}
                  >
                    {round.score}
                  </span>
                  <button
                    onClick={() => onAskTwin(round.prompt)}
                    className={`badge ${round.color}`}
                    style={{
                      fontSize: '0.65rem',
                      cursor: 'pointer',
                      border: 'none',
                    }}
                    title="Practice this topic with AI Twin"
                  >
                    {round.status} ⚡
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. RECENT CAMPUS PLACEMENT & JOB OPPORTUNITIES SNIPPET */}
      <section
        className="glass-panel"
        style={{
          padding: '1.75rem 2rem',
          background: 'rgba(13, 17, 28, 0.75)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1rem',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <Briefcase size={18} color="var(--emerald-400)" />
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                Target Campus Placement Drives
              </h3>
              <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Matched against Poovarasan M's Java & Spring Boot competencies
              </span>
            </div>
          </div>

          <button
            onClick={() => onSelectTab('jobs')}
            className="btn-ghost"
            style={{ fontSize: '0.8rem', color: 'var(--cyan-400)' }}
          >
            <span>View All Opportunities ({initialJobs.length})</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1rem',
          }}
        >
          {initialJobs.slice(0, 3).map((job) => (
            <div
              key={job.id}
              style={{
                background: 'rgba(17, 24, 39, 0.6)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '10px',
                padding: '1rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.4rem',
                  }}
                >
                  <span style={{ fontWeight: 700, color: '#ffffff', fontSize: '0.9rem' }}>
                    {job.company}
                  </span>
                  <span className="badge badge-emerald" style={{ fontSize: '0.68rem' }}>
                    {job.matchScore}% Match
                  </span>
                </div>
                <div
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--cyan-400)',
                    fontWeight: 500,
                    marginBottom: '0.35rem',
                  }}
                >
                  {job.title}
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {job.location} • {job.salaryRange}
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: '0.85rem',
                  paddingTop: '0.5rem',
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                <span className="badge badge-indigo" style={{ fontSize: '0.65rem' }}>
                  {job.status}
                </span>
                <button
                  onClick={() =>
                    onAskTwin(
                      `How should I prepare specifically for the ${job.company} ${job.title} interview with my profile?`
                    )
                  }
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#818cf8',
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                  }}
                >
                  <Bot size={13} />
                  <span>Prep for {job.company}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
