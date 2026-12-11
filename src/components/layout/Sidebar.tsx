import React from 'react';
import {
  LayoutDashboard,
  Bot,
  User,
  Cpu,
  Boxes,
  FileText,
  Target,
  Map,
  Code2,
  BrainCircuit,
  Briefcase,
  BarChart3,
  Sliders,
  Sparkles,
  Github,
  Linkedin,
  Mail,
  Radio,
  MapPin,
} from 'lucide-react';
import { NavigationTab, CareerProfile } from '../../types';

interface SidebarProps {
  currentTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  profile: CareerProfile;
  projectCount: number;
  skillCount: number;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

interface NavItem {
  id: NavigationTab;
  label: string;
  icon: React.ReactNode;
  badge?: string;
  badgeColor?: string;
  description: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  profile,
  projectCount,
  skillCount,
  isMobileOpen,
  onCloseMobile,
}) => {
  const navItems: NavItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <LayoutDashboard size={18} />,
      description: 'Overview & career readiness metrics',
    },
    {
      id: 'twin',
      label: 'AI Career Twin',
      icon: <Bot size={18} />,
      badge: 'Interactive',
      badgeColor: 'var(--emerald-400)',
      description: 'Chat with grounded AI twin avatar',
    },
    {
      id: 'profile',
      label: 'My Profile',
      icon: <User size={18} />,
      badge: 'B.E CSE',
      badgeColor: '#a5b4fc',
      description: 'Education, bio & contact details',
    },
    {
      id: 'skills',
      label: 'Skills',
      icon: <Cpu size={18} />,
      badge: `${skillCount}`,
      description: 'Java, Spring Boot, MySQL & Web',
    },
    {
      id: 'projects',
      label: 'Projects',
      icon: <Boxes size={18} />,
      badge: `${projectCount}`,
      description: 'HireHub Job Portal & backend services',
    },
    {
      id: 'resume',
      label: 'Resume',
      icon: <FileText size={18} />,
      description: 'Interactive resume & dossier download',
    },
    {
      id: 'skill-gap',
      label: 'Skill Gap',
      icon: <Target size={18} />,
      badge: 'AI Analysis',
      badgeColor: 'var(--amber-400)',
      description: 'Java backend benchmark vs current level',
    },
    {
      id: 'roadmap',
      label: 'Learning Roadmap',
      icon: <Map size={18} />,
      description: 'Step-by-step Java developer journey',
    },
    {
      id: 'dsa',
      label: 'DSA Progress',
      icon: <Code2 size={18} />,
      badge: '280+',
      badgeColor: 'var(--cyan-400)',
      description: 'LeetCode & GFG problem tracker',
    },
    {
      id: 'interview',
      label: 'Interview Preparation',
      icon: <BrainCircuit size={18} />,
      badge: 'Q&A Bank',
      badgeColor: 'var(--emerald-400)',
      description: 'Java, Spring Boot, DSA & HR Q&A',
    },
    {
      id: 'jobs',
      label: 'Jobs',
      icon: <Briefcase size={18} />,
      badge: 'Placements',
      badgeColor: '#c084fc',
      description: 'Campus drives & backend opportunities',
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: <BarChart3 size={18} />,
      description: 'Learning velocity & readiness insights',
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: <Sliders size={18} />,
      description: 'AI Twin customization & preferences',
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(4px)',
            zIndex: 90,
          }}
        />
      )}

      <aside
        style={{
          width: 'var(--sidebar-width)',
          background: 'rgba(10, 13, 20, 0.96)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderRight: '1px solid var(--border-subtle)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100vh',
          position: 'sticky',
          top: 0,
          zIndex: 95,
          transition: 'transform 0.3s ease',
          flexShrink: 0,
          overflowY: 'auto',
        }}
      >
        {/* Top: Identity & Brand Header */}
        <div style={{ padding: '1.25rem 1.15rem 0.75rem 1.15rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.85rem',
              paddingBottom: '1.15rem',
              borderBottom: '1px solid var(--border-subtle)',
            }}
          >
            {/* Glowing Avatar */}
            <div
              style={{
                position: 'relative',
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                padding: '2px',
                background: 'linear-gradient(135deg, var(--primary-500), var(--cyan-400))',
                flexShrink: 0,
              }}
            >
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '10px',
                  objectFit: 'cover',
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  bottom: '-2px',
                  right: '-2px',
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--emerald-400)',
                  border: '2px solid #0a0d14',
                }}
                title="AI Career Twin Synced"
              />
            </div>

            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <h1
                  style={{
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: '#ffffff',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    margin: 0,
                  }}
                >
                  {profile.name}
                </h1>
                <Sparkles size={13} color="#818cf8" />
              </div>
              <p
                style={{
                  fontSize: '0.74rem',
                  color: 'var(--cyan-400)',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  margin: '2px 0 0 0',
                }}
              >
                Java Backend Developer
              </p>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '0.68rem',
                  color: 'var(--text-muted)',
                  marginTop: '2px',
                }}
              >
                <MapPin size={10} />
                <span>Tamil Nadu, India</span>
              </div>
            </div>
          </div>

          {/* Navigation Menu List */}
          <nav style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            {navItems.map((item) => {
              const isActive = currentTab === item.id || (item.id === 'twin' && currentTab === 'chat');
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectTab(item.id);
                    onCloseMobile();
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    padding: '0.58rem 0.75rem',
                    borderRadius: '10px',
                    border: isActive
                      ? '1px solid rgba(99, 102, 241, 0.45)'
                      : '1px solid transparent',
                    background: isActive
                      ? 'linear-gradient(90deg, rgba(99, 102, 241, 0.22) 0%, rgba(99, 102, 241, 0.06) 100%)'
                      : 'transparent',
                    color: isActive ? '#ffffff' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    textAlign: 'left',
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                      e.currentTarget.style.color = '#ffffff';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = 'var(--text-secondary)';
                    }
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                    <span
                      style={{
                        color: isActive ? 'var(--cyan-400)' : 'var(--text-muted)',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      {item.icon}
                    </span>
                    <span
                      style={{
                        fontSize: '0.84rem',
                        fontWeight: isActive ? 600 : 500,
                      }}
                    >
                      {item.label}
                    </span>
                  </div>

                  {item.badge && (
                    <span
                      style={{
                        fontSize: '0.66rem',
                        fontWeight: 600,
                        padding: '2px 6px',
                        borderRadius: '9999px',
                        background: 'rgba(255, 255, 255, 0.07)',
                        color: item.badgeColor || 'var(--text-secondary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom: Career Twin Telemetry & Social Links */}
        <div style={{ padding: '0.75rem 1.15rem 1.15rem 1.15rem' }}>
          {/* Telemetry Card */}
          <div
            style={{
              background: 'rgba(17, 24, 39, 0.65)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '12px',
              padding: '0.75rem 0.85rem',
              marginBottom: '0.75rem',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.45rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Radio size={12} color="var(--emerald-400)" />
                <span style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                  Twin Grounding
                </span>
              </div>
              <span
                style={{
                  fontSize: '0.68rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--emerald-400)',
                }}
              >
                100% Synced
              </span>
            </div>

            <div
              style={{
                height: '4px',
                background: 'rgba(255, 255, 255, 0.08)',
                borderRadius: '9999px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: '94%',
                  height: '100%',
                  background: 'linear-gradient(90deg, var(--primary-500), var(--emerald-400))',
                  borderRadius: '9999px',
                }}
              />
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: '0.35rem',
                fontSize: '0.66rem',
                color: 'var(--text-dim)',
              }}
            >
              <span>HireHub + 280 DSA</span>
              <span>12ms Latency</span>
            </div>
          </div>

          {/* Social and Contact Links */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-around',
              paddingTop: '0.5rem',
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
              style={{ padding: '6px' }}
              title="GitHub Profile"
            >
              <Github size={16} />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
              style={{ padding: '6px' }}
              title="LinkedIn Profile"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="btn-ghost"
              style={{ padding: '6px' }}
              title="Direct Email"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>
      </aside>
    </>
  );
};
