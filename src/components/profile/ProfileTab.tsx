import React, { useState } from 'react';
import {
  GraduationCap,
  MapPin,
  Target,
  Sparkles,
  CheckCircle2,
  Edit3,
  Github,
  Linkedin,
  Mail,
  Code2,
  Boxes,
  Compass,
  Check,
  X,
  ExternalLink,
  Copy,
  Briefcase,
  Save,
} from 'lucide-react';
import { CareerProfile, NavigationTab } from '../../types';

interface ProfileTabProps {
  profile: CareerProfile;
  onSelectTab: (tab: NavigationTab) => void;
  onUpdateProfile?: (updatedProfile: CareerProfile) => void;
}

export const ProfileTab: React.FC<ProfileTabProps> = ({
  profile,
  onSelectTab,
  onUpdateProfile,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editFormData, setEditFormData] = useState<CareerProfile>(profile);
  const [copySuccess, setCopySuccess] = useState<string | null>(null);
  const [saveToast, setSaveToast] = useState(false);

  // Sync edit form data if parent profile changes when not editing
  const handleOpenEdit = () => {
    setEditFormData({ ...profile });
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setEditFormData({ ...profile });
    setIsEditing(false);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (onUpdateProfile) {
      onUpdateProfile(editFormData);
    }
    setIsEditing(false);
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 3500);
  };

  const handleCopyLink = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopySuccess(label);
    setTimeout(() => setCopySuccess(null), 2500);
  };

  const technicalSkills = profile.technicalSkillsList || [
    'Java',
    'Spring Boot',
    'MySQL',
    'DSA',
    'HTML',
    'CSS',
    'JavaScript',
  ];

  const careerInterests = profile.careerInterests || [
    'Java Backend Engineering',
    'Spring Boot Microservices',
    'Relational Database & Query Optimization',
    'RESTful API Architecture',
    'Distributed Systems & Cloud Deployments',
    'Low-Level System Design (LLD)',
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Toast Notification */}
      {saveToast && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            background: 'linear-gradient(135deg, #10b981, #059669)',
            color: '#ffffff',
            padding: '0.85rem 1.4rem',
            borderRadius: '12px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            zIndex: 9999,
            fontSize: '0.9rem',
            fontWeight: 600,
          }}
        >
          <CheckCircle2 size={18} />
          <span>Profile changes saved locally!</span>
        </div>
      )}

      {/* 1. Profile Hero Panel */}
      <div
        className="glass-panel"
        style={{
          padding: '2.5rem',
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, rgba(17, 24, 39, 0.95) 0%, rgba(13, 17, 28, 0.98) 100%)',
          border: '1px solid rgba(99, 102, 241, 0.3)',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '2rem',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.75rem' }}>
            {/* Avatar with Glow Border */}
            <div
              style={{
                position: 'relative',
                width: '110px',
                height: '110px',
                borderRadius: '24px',
                padding: '3px',
                background: 'linear-gradient(135deg, var(--primary-500), var(--cyan-400), var(--emerald-400))',
                flexShrink: 0,
              }}
            >
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '21px',
                  objectFit: 'cover',
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  bottom: '-2px',
                  right: '-2px',
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--emerald-400)',
                  border: '3px solid #0a0d14',
                }}
                title="Status: Open to Opportunities"
              />
            </div>

            <div style={{ minWidth: '280px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
                <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#ffffff', margin: 0, letterSpacing: '-0.02em' }}>
                  {profile.name}
                </h1>
                <span className="badge badge-indigo">
                  <Sparkles size={12} />
                  AI Twin Grounded
                </span>
                <span className="badge badge-emerald">
                  <CheckCircle2 size={12} />
                  {profile.status}
                </span>
              </div>

              <p style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--cyan-400)', margin: '0 0 0.6rem 0' }}>
                {profile.headline}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <GraduationCap size={16} color="#818cf8" />
                  <span>{profile.degree}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <MapPin size={16} color="var(--cyan-400)" />
                  <span>{profile.location}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Target size={16} color="var(--emerald-400)" />
                  <span>Goal: <strong style={{ color: '#ffffff' }}>{profile.careerGoal}</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', minWidth: '180px' }}>
            <button
              onClick={handleOpenEdit}
              className="btn-primary"
              style={{
                padding: '0.65rem 1.25rem',
                fontSize: '0.88rem',
                background: 'linear-gradient(135deg, var(--primary-500), #7c3aed)',
              }}
            >
              <Edit3 size={16} />
              <span>Edit Profile</span>
            </button>
            <button
              onClick={() => onSelectTab('twin')}
              className="btn-secondary"
              style={{ padding: '0.6rem 1.25rem', fontSize: '0.88rem' }}
            >
              <Sparkles size={15} color="var(--amber-400)" />
              <span>Ask AI Twin</span>
            </button>
          </div>
        </div>

        {/* Profile Summary Bio */}
        <div
          style={{
            marginTop: '1.5rem',
            paddingTop: '1.25rem',
            borderTop: '1px solid var(--border-subtle)',
            fontSize: '0.92rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.6,
          }}
        >
          {profile.summary}
        </div>
      </div>

      {/* 2. Technical Skills & Projects Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {/* Core Technical Skills Stack */}
        <div className="glass-panel" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <div style={{ padding: '8px', borderRadius: '10px', background: 'rgba(99, 102, 241, 0.15)', color: '#818cf8' }}>
                  <Code2 size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                    Technical Skills
                  </h3>
                  <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Core Placement & Backend Stack</span>
                </div>
              </div>

              <button
                onClick={() => onSelectTab('skills')}
                className="btn-ghost"
                style={{ fontSize: '0.78rem', color: 'var(--cyan-400)', padding: '4px 8px' }}
              >
                <span>View All Skills →</span>
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
              {technicalSkills.map((skill, idx) => (
                <div
                  key={idx}
                  onClick={() => onSelectTab('skills')}
                  style={{
                    background: 'rgba(99, 102, 241, 0.12)',
                    border: '1px solid rgba(99, 102, 241, 0.28)',
                    borderRadius: '8px',
                    padding: '0.5rem 0.85rem',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    color: '#c7d2fe',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <Check size={13} color="var(--emerald-400)" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              padding: '0.75rem 1rem',
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '8px',
              fontSize: '0.78rem',
              color: 'var(--text-muted)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span>Aligned for: <strong>Java Backend Developer</strong></span>
            <button
              onClick={() => onSelectTab('skill-gap')}
              style={{ background: 'transparent', border: 'none', color: '#818cf8', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600 }}
            >
              Check Gap Analysis →
            </button>
          </div>
        </div>

        {/* Career Interests & Goals */}
        <div className="glass-panel" style={{ padding: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
            <div style={{ padding: '8px', borderRadius: '10px', background: 'rgba(6, 182, 212, 0.15)', color: 'var(--cyan-400)' }}>
              <Compass size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                Career Interests & Specialization
              </h3>
              <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Focus Areas & Technical Passions</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.25rem' }}>
            {careerInterests.map((interest, idx) => (
              <span
                key={idx}
                style={{
                  fontSize: '0.8rem',
                  background: 'rgba(6, 182, 212, 0.1)',
                  border: '1px solid rgba(6, 182, 212, 0.25)',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  color: '#a5f3fc',
                  fontWeight: 500,
                }}
              >
                ✦ {interest}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0.9rem', background: 'rgba(17, 24, 39, 0.6)', borderRadius: '8px', fontSize: '0.82rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Target Role:</span>
              <span style={{ fontWeight: 700, color: 'var(--cyan-400)' }}>{profile.careerGoal}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0.9rem', background: 'rgba(17, 24, 39, 0.6)', borderRadius: '8px', fontSize: '0.82rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Work Preference:</span>
              <span style={{ fontWeight: 600, color: '#ffffff' }}>{profile.compensationExpectations.workPreference} / On-site</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0.9rem', background: 'rgba(17, 24, 39, 0.6)', borderRadius: '8px', fontSize: '0.82rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Availability:</span>
              <span style={{ fontWeight: 600, color: 'var(--emerald-400)' }}>{profile.compensationExpectations.noticePeriod}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Projects Showcase (Highlighting HireHub - Job Portal) */}
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ padding: '8px', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.15)', color: 'var(--emerald-400)' }}>
              <Boxes size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                Featured Engineering Project
              </h3>
              <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Main Full-Stack Java Backend Architecture</span>
            </div>
          </div>

          <button
            onClick={() => onSelectTab('projects')}
            className="btn-ghost"
            style={{ fontSize: '0.8rem', color: 'var(--cyan-400)' }}
          >
            <span>View All Projects in Detail →</span>
          </button>
        </div>

        {/* HireHub Feature Card */}
        <div
          style={{
            background: 'rgba(15, 23, 42, 0.75)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            borderRadius: '14px',
            padding: '1.5rem',
            position: 'relative',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem', flexWrap: 'wrap' }}>
                <span className="badge badge-emerald">Featured Project</span>
                <span className="badge badge-indigo">Java Backend & Spring Boot</span>
                <span className="badge badge-cyan">42+ REST Endpoints</span>
              </div>
              <h4 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                HireHub - Job Portal Platform
              </h4>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
                style={{ fontSize: '0.78rem', padding: '5px 10px' }}
              >
                <Github size={14} />
                <span>GitHub Repo</span>
              </a>
              <button
                onClick={() => onSelectTab('projects')}
                className="btn-primary"
                style={{ fontSize: '0.78rem', padding: '5px 12px' }}
              >
                <ExternalLink size={14} />
                <span>Project Walkthrough</span>
              </button>
            </div>
          </div>

          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '1rem' }}>
            An enterprise-grade job recruitment platform empowering candidates to search and apply for jobs while enabling recruiters to post openings, filter candidates, and manage hiring workflows in real time. Architected with Spring Boot, Spring Security (Stateless JWT Authentication), MySQL with composite indexing, and JPA entity relationships.
          </p>

          <div style={{ marginBottom: '1rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: '0.35rem' }}>
              Technologies Utilized:
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {['Java', 'Spring Boot', 'MySQL', 'Hibernate / JPA', 'Spring Security', 'JWT', 'RESTful APIs', 'HTML5', 'CSS3', 'JavaScript', 'Maven', 'Postman'].map((tech, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: '0.72rem',
                    background: 'rgba(99, 102, 241, 0.1)',
                    border: '1px solid rgba(99, 102, 241, 0.22)',
                    color: '#c7d2fe',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontWeight: 500,
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
              gap: '0.75rem',
              paddingTop: '0.75rem',
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '0.6rem', borderRadius: '8px', textAlign: 'center' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Endpoints</span>
              <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff' }}>42+ APIs</div>
            </div>
            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '0.6rem', borderRadius: '8px', textAlign: 'center' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Query Latency</span>
              <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--emerald-400)' }}>&lt; 25ms</div>
            </div>
            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '0.6rem', borderRadius: '8px', textAlign: 'center' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Security Auth</span>
              <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--cyan-400)' }}>JWT + RBAC</div>
            </div>
            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '0.6rem', borderRadius: '8px', textAlign: 'center' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Test Coverage</span>
              <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#c084fc' }}>88% JUnit</div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Education, GitHub & LinkedIn Contact Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {/* Education Card */}
        <div className="glass-panel" style={{ padding: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
            <div style={{ padding: '8px', borderRadius: '10px', background: 'rgba(99, 102, 241, 0.15)', color: '#818cf8' }}>
              <GraduationCap size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                Academic Background
              </h3>
              <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Undergraduate Education</span>
            </div>
          </div>

          <div
            style={{
              background: 'rgba(17, 24, 39, 0.6)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '12px',
              padding: '1.25rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                {profile.education.degree}
              </h4>
              <span className="badge badge-emerald">{profile.education.grade}</span>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--cyan-400)', margin: '0 0 0.35rem 0' }}>
              {profile.education.institution}
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.85rem' }}>
              <span>{profile.education.location}</span>
              <span>•</span>
              <span>{profile.education.period}</span>
            </div>

            <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: 600, display: 'block', marginBottom: '0.35rem' }}>
              Key Coursework:
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {profile.education.coursework.map((course, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: '0.72rem',
                    padding: '2px 8px',
                    borderRadius: '6px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* GitHub & LinkedIn Profiles Card */}
        <div className="glass-panel" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
              <div style={{ padding: '8px', borderRadius: '10px', background: 'rgba(168, 85, 247, 0.15)', color: '#c084fc' }}>
                <Briefcase size={20} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                  Online Presence & Contact
                </h3>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>GitHub, LinkedIn & Direct Inquiries</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1rem' }}>
              {/* GitHub Link Card */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.75rem 1rem',
                  background: 'rgba(17, 24, 39, 0.65)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '10px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <Github size={18} color="#ffffff" />
                  <div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#ffffff', display: 'block' }}>GitHub</span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>{profile.githubUrl}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.35rem' }}>
                  <button
                    onClick={() => handleCopyLink(profile.githubUrl, 'github')}
                    title="Copy GitHub URL"
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: '6px',
                      padding: '4px 8px',
                      color: copySuccess === 'github' ? 'var(--emerald-400)' : 'var(--text-muted)',
                      cursor: 'pointer',
                      fontSize: '0.72rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '3px',
                    }}
                  >
                    {copySuccess === 'github' ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copySuccess === 'github' ? 'Copied' : 'Copy'}</span>
                  </button>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      background: 'rgba(99, 102, 241, 0.15)',
                      border: '1px solid rgba(99, 102, 241, 0.3)',
                      borderRadius: '6px',
                      padding: '4px 8px',
                      color: '#a5b4fc',
                      textDecoration: 'none',
                      fontSize: '0.72rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '3px',
                    }}
                  >
                    <ExternalLink size={12} />
                    <span>Open</span>
                  </a>
                </div>
              </div>

              {/* LinkedIn Link Card */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.75rem 1rem',
                  background: 'rgba(17, 24, 39, 0.65)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '10px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <Linkedin size={18} color="#0077b5" />
                  <div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#ffffff', display: 'block' }}>LinkedIn</span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>{profile.linkedinUrl}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.35rem' }}>
                  <button
                    onClick={() => handleCopyLink(profile.linkedinUrl, 'linkedin')}
                    title="Copy LinkedIn URL"
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: '6px',
                      padding: '4px 8px',
                      color: copySuccess === 'linkedin' ? 'var(--emerald-400)' : 'var(--text-muted)',
                      cursor: 'pointer',
                      fontSize: '0.72rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '3px',
                    }}
                  >
                    {copySuccess === 'linkedin' ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copySuccess === 'linkedin' ? 'Copied' : 'Copy'}</span>
                  </button>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      background: 'rgba(6, 182, 212, 0.15)',
                      border: '1px solid rgba(6, 182, 212, 0.3)',
                      borderRadius: '6px',
                      padding: '4px 8px',
                      color: '#67e8f9',
                      textDecoration: 'none',
                      fontSize: '0.72rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '3px',
                    }}
                  >
                    <ExternalLink size={12} />
                    <span>Open</span>
                  </a>
                </div>
              </div>

              {/* Direct Email Contact */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.75rem 1rem',
                  background: 'rgba(17, 24, 39, 0.65)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '10px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <Mail size={18} color="var(--amber-400)" />
                  <div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#ffffff', display: 'block' }}>Email</span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>{profile.email}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleCopyLink(profile.email, 'email')}
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '6px',
                    padding: '4px 8px',
                    color: copySuccess === 'email' ? 'var(--emerald-400)' : 'var(--text-muted)',
                    cursor: 'pointer',
                    fontSize: '0.72rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '3px',
                  }}
                >
                  {copySuccess === 'email' ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copySuccess === 'email' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Profile Editing Modal */}
      {isEditing && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.75)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '1.5rem',
            overflowY: 'auto',
          }}
        >
          <div
            className="glass-panel"
            style={{
              width: '100%',
              maxWidth: '750px',
              maxHeight: '90vh',
              overflowY: 'auto',
              background: '#0d111c',
              border: '1px solid rgba(99, 102, 241, 0.4)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)',
              padding: '2rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Edit3 size={20} color="var(--primary-500)" />
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                  Edit Career Profile
                </h2>
              </div>
              <button
                onClick={handleCancelEdit}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  padding: '4px',
                }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Basic Info Row */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={editFormData.name}
                    onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                    className="glass-input"
                    required
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    Career Goal
                  </label>
                  <input
                    type="text"
                    value={editFormData.careerGoal}
                    onChange={(e) => setEditFormData({ ...editFormData, careerGoal: e.target.value })}
                    className="glass-input"
                    required
                  />
                </div>
              </div>

              {/* Headline */}
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  Professional Headline
                </label>
                <input
                  type="text"
                  value={editFormData.headline}
                  onChange={(e) => setEditFormData({ ...editFormData, headline: e.target.value })}
                  className="glass-input"
                  required
                />
              </div>

              {/* Summary */}
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  Summary / Bio
                </label>
                <textarea
                  rows={3}
                  value={editFormData.summary}
                  onChange={(e) => setEditFormData({ ...editFormData, summary: e.target.value })}
                  className="glass-input"
                  style={{ resize: 'vertical' }}
                  required
                />
              </div>

              {/* Education Details Row */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    Degree
                  </label>
                  <input
                    type="text"
                    value={editFormData.education.degree}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        degree: e.target.value,
                        education: { ...editFormData.education, degree: e.target.value },
                      })
                    }
                    className="glass-input"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    Institution
                  </label>
                  <input
                    type="text"
                    value={editFormData.education.institution}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        education: { ...editFormData.education, institution: e.target.value },
                      })
                    }
                    className="glass-input"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    Grade / CGPA
                  </label>
                  <input
                    type="text"
                    value={editFormData.education.grade}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        education: { ...editFormData.education, grade: e.target.value },
                      })
                    }
                    className="glass-input"
                  />
                </div>
              </div>

              {/* Location & Contact Row */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    Location
                  </label>
                  <input
                    type="text"
                    value={editFormData.location}
                    onChange={(e) => setEditFormData({ ...editFormData, location: e.target.value })}
                    className="glass-input"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    Email
                  </label>
                  <input
                    type="email"
                    value={editFormData.email}
                    onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                    className="glass-input"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    Expected Salary Range
                  </label>
                  <input
                    type="text"
                    value={editFormData.compensationExpectations.baseSalary}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        compensationExpectations: {
                          ...editFormData.compensationExpectations,
                          baseSalary: e.target.value,
                        },
                      })
                    }
                    className="glass-input"
                  />
                </div>
              </div>

              {/* Social URLs Row */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    GitHub Profile URL
                  </label>
                  <input
                    type="url"
                    value={editFormData.githubUrl}
                    onChange={(e) => setEditFormData({ ...editFormData, githubUrl: e.target.value })}
                    className="glass-input"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    LinkedIn Profile URL
                  </label>
                  <input
                    type="url"
                    value={editFormData.linkedinUrl}
                    onChange={(e) => setEditFormData({ ...editFormData, linkedinUrl: e.target.value })}
                    className="glass-input"
                  />
                </div>
              </div>

              {/* Career Interests (Comma Separated) */}
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  Career Interests (Comma Separated)
                </label>
                <input
                  type="text"
                  value={editFormData.careerInterests?.join(', ') || ''}
                  onChange={(e) =>
                    setEditFormData({
                      ...editFormData,
                      careerInterests: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                    })
                  }
                  placeholder="e.g. Java Backend, Spring Boot, MySQL, REST APIs"
                  className="glass-input"
                />
              </div>

              {/* Form Action Buttons: Save vs Cancel */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: '0.75rem',
                  marginTop: '1rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="btn-secondary"
                  style={{ fontSize: '0.88rem', padding: '0.6rem 1.2rem' }}
                >
                  <X size={15} />
                  <span>Cancel</span>
                </button>

                <button
                  type="submit"
                  className="btn-primary"
                  style={{ fontSize: '0.88rem', padding: '0.6rem 1.4rem' }}
                >
                  <Save size={15} />
                  <span>Save Changes Locally</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
