import React from 'react';
import {
  Search,
  Sparkles,
  Briefcase,
  Download,
  Menu,
  Zap,
} from 'lucide-react';
import { CareerProfile, NavigationTab, ResumeData } from '../../types';
import { initialResumeData } from '../../data/profileData';
import { formatPlainTextResume } from '../../utils/resumeFormatter';

interface NavbarProps {
  profile: CareerProfile;
  currentTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  onOpenCommandPalette: () => void;
  onOpenRecruiterModal: () => void;
  onToggleMobileSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  onSelectTab,
  onOpenCommandPalette,
  onOpenRecruiterModal,
  onToggleMobileSidebar,
}) => {
  return (
    <header
      style={{
        height: 'var(--navbar-height)',
        background: 'rgba(10, 13, 22, 0.88)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 1.75rem',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}
    >
      {/* Left: Mobile Menu Toggle & Twin Status Badge */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
        <button
          onClick={onToggleMobileSidebar}
          className="btn-ghost"
          style={{ display: 'none' }}
          id="mobile-menu-btn"
          aria-label="Toggle Navigation Menu"
        >
          <Menu size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.35rem 0.8rem',
              borderRadius: '9999px',
              background: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid rgba(16, 185, 129, 0.25)',
            }}
          >
            <span className="status-pip" />
            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 600,
                color: 'var(--emerald-400)',
                letterSpacing: '0.02em',
              }}
            >
              Career Twin Active ({profile.twinVersion})
            </span>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.35rem 0.75rem',
              borderRadius: '9999px',
              background: 'rgba(99, 102, 241, 0.12)',
              border: '1px solid rgba(99, 102, 241, 0.28)',
              color: '#a5b4fc',
              fontSize: '0.78rem',
              fontWeight: 600,
            }}
          >
            <Zap size={13} color="#818cf8" />
            <span>{profile.alignmentScore}% Placement Match</span>
          </div>
        </div>
      </div>

      {/* Middle: Quick Search / Command Palette Trigger */}
      <div style={{ flex: 1, maxWidth: '440px', margin: '0 1.25rem' }}>
        <button
          onClick={onOpenCommandPalette}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'rgba(17, 24, 39, 0.65)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '10px',
            padding: '0.52rem 0.85rem',
            color: 'var(--text-muted)',
            fontSize: '0.84rem',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.4)';
            e.currentTarget.style.background = 'rgba(23, 32, 54, 0.7)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-subtle)';
            e.currentTarget.style.background = 'rgba(17, 24, 39, 0.65)';
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Search size={15} color="#94a3b8" />
            <span>Search Java skills, HireHub, DSA, interview Q&A...</span>
          </div>
          <kbd
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '5px',
              padding: '2px 6px',
              fontSize: '0.68rem',
              color: 'var(--text-secondary)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            Ctrl + K
          </kbd>
        </button>
      </div>

      {/* Right: Recruiter Mode & Quick Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
        <button
          onClick={onOpenRecruiterModal}
          className="btn-secondary"
          style={{
            fontSize: '0.82rem',
            padding: '0.48rem 0.85rem',
            borderColor: 'rgba(6, 182, 212, 0.3)',
            color: '#67e8f9',
            background: 'rgba(6, 182, 212, 0.08)',
          }}
        >
          <Briefcase size={14} />
          <span>Placement Dossier</span>
        </button>

        <button
          onClick={() => onSelectTab('twin')}
          className="btn-primary"
          style={{
            fontSize: '0.82rem',
            padding: '0.48rem 0.95rem',
          }}
        >
          <Sparkles size={14} />
          <span>Ask AI Twin</span>
        </button>

        <button
          onClick={() => {
            let savedResume: ResumeData = initialResumeData;
            try {
              const raw = localStorage.getItem('career_twin_resume_data');
              if (raw) savedResume = JSON.parse(raw);
            } catch (e) {
              console.warn('Error reading saved resume for navbar download:', e);
            }
            const resumeContent = formatPlainTextResume(savedResume);
            const blob = new Blob([resumeContent], { type: 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${savedResume.name.replace(/\s+/g, '_')}_Java_Backend_Developer_Resume.txt`;
            a.click();
            URL.revokeObjectURL(url);
          }}
          className="btn-secondary"
          style={{
            fontSize: '0.82rem',
            padding: '0.48rem 0.8rem',
          }}
          title="Download Resume Dossier"
        >
          <Download size={14} />
          <span>Resume</span>
        </button>
      </div>
    </header>
  );
};
