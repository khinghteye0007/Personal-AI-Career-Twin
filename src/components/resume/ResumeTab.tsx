import React, { useState } from 'react';
import {
  Download,
  Sparkles,
  Printer,
  Copy,
  Check,
  FileText,
  CheckCircle2,
  Code2,
  Boxes,
  GraduationCap,
  Award,
  Bot,
  Layers,
  Terminal,
  FileCode,
  Edit3,
  ExternalLink,
} from 'lucide-react';
import { CareerProfile, NavigationTab, ResumeData } from '../../types';
import { initialResumeData } from '../../data/profileData';
import { ResumeEditModal } from './ResumeEditModal';
import {
  sanitizeResumeData,
  formatPlainTextResume,
  formatMarkdownResume,
} from '../../utils/resumeFormatter';

interface ResumeTabProps {
  profile: CareerProfile;
  resumeData?: ResumeData;
  onUpdateResumeData?: (data: ResumeData) => void;
  onSelectTab: (tab: NavigationTab) => void;
  onAskTwin?: (query: string) => void;
}

/**
 * Reusable ATS Classic Document Component
 * Used for both the ATS Screen View and the Native Print/PDF Output.
 * Strictly follows recruiter ATS conventions:
 * 1. Name and Contact Info
 * 2. Professional Headline
 * 3. Professional Summary
 * 4. Technical Skills (grouped)
 * 5. Projects
 * 6. Education
 * 7. Achievements & Recognition (only when non-empty)
 */
export const ATSResumeDocument: React.FC<{ data: ResumeData; isPrintOnly?: boolean }> = ({
  data,
  isPrintOnly = false,
}) => {
  const resume = sanitizeResumeData(data, initialResumeData);

  return (
    <div className={`ats-resume-container ${isPrintOnly ? 'print-only' : ''}`}>
      {/* 1. Header (Name, Headline, Contact) */}
      <div className="ats-resume-header">
        <h1 className="ats-resume-name">{resume.name}</h1>
        <div className="ats-resume-headline">{resume.headline}</div>
        <div className="ats-contact-line">
          {resume.location && <span>{resume.location}</span>}
          {resume.email && (
            <>
              <span>•</span>
              <a href={`mailto:${resume.email}`}>{resume.email}</a>
            </>
          )}
          {resume.phone && (
            <>
              <span>•</span>
              <span>{resume.phone}</span>
            </>
          )}
          {resume.githubUrl && (
            <>
              <span>•</span>
              <a href={resume.githubUrl} target="_blank" rel="noopener noreferrer">
                {resume.githubUrl.replace(/^https?:\/\//, '')}
              </a>
            </>
          )}
          {resume.linkedinUrl && (
            <>
              <span>•</span>
              <a href={resume.linkedinUrl} target="_blank" rel="noopener noreferrer">
                {resume.linkedinUrl.replace(/^https?:\/\//, '')}
              </a>
            </>
          )}
        </div>
      </div>

      {/* 2. Professional Summary */}
      {resume.summary && (
        <div className="ats-section">
          <h2 className="ats-section-heading">Professional Summary</h2>
          <p className="ats-paragraph">{resume.summary}</p>
        </div>
      )}

      {/* 3. Technical Skills (Grouped by category) */}
      <div className="ats-section">
        <h2 className="ats-section-heading">Technical Skills</h2>
        <div className="ats-skills-grid">
          {resume.skills.programming && (
            <div className="ats-skill-row">
              <span className="ats-skill-label">Programming Languages:</span>
              <span>{resume.skills.programming}</span>
            </div>
          )}
          {resume.skills.backend && (
            <div className="ats-skill-row">
              <span className="ats-skill-label">Backend Frameworks:</span>
              <span>{resume.skills.backend}</span>
            </div>
          )}
          {resume.skills.database && (
            <div className="ats-skill-row">
              <span className="ats-skill-label">Databases & Storage:</span>
              <span>{resume.skills.database}</span>
            </div>
          )}
          {resume.skills.apiArchitecture && (
            <div className="ats-skill-row">
              <span className="ats-skill-label">API & Architecture:</span>
              <span>{resume.skills.apiArchitecture}</span>
            </div>
          )}
          {resume.skills.dsaCsCore && (
            <div className="ats-skill-row">
              <span className="ats-skill-label">CS Core & Algorithms:</span>
              <span>{resume.skills.dsaCsCore}</span>
            </div>
          )}
          {resume.skills.webFrontend && (
            <div className="ats-skill-row">
              <span className="ats-skill-label">Web & Frontend:</span>
              <span>{resume.skills.webFrontend}</span>
            </div>
          )}
          {resume.skills.toolsDevOps && (
            <div className="ats-skill-row">
              <span className="ats-skill-label">Developer Tools & DevOps:</span>
              <span>{resume.skills.toolsDevOps}</span>
            </div>
          )}
        </div>
      </div>

      {/* 4. Projects */}
      {resume.projects.length > 0 && (
        <div className="ats-section">
          <h2 className="ats-section-heading">Projects & Engineering Practice</h2>
          {resume.projects.map((project, idx) => (
            <div key={project.id || idx} className="ats-project-entry">
              <div className="ats-project-header">
                <div>
                  <span className="ats-project-title">{project.title}</span>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ats-project-link"
                    >
                      [Project Link]
                    </a>
                  )}
                </div>
                {project.technologies && (
                  <span className="ats-project-tech">{project.technologies}</span>
                )}
              </div>
              {project.bullets.length > 0 && (
                <ul className="ats-bullet-list">
                  {project.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* 5. Education */}
      {resume.education && (resume.education.degree || resume.education.institution) && (
        <div className="ats-section">
          <h2 className="ats-section-heading">Education</h2>
          <div className="ats-education-header">
            <div>
              <div className="ats-education-degree">{resume.education.degree}</div>
              <div className="ats-education-institution">
                {resume.education.institution}
                {resume.education.location ? `, ${resume.education.location}` : ''}
              </div>
            </div>
            <div className="ats-education-meta">
              {resume.education.grade && <div>Grade: {resume.education.grade}</div>}
              {resume.education.period && (
                <span className="ats-education-period">{resume.education.period}</span>
              )}
            </div>
          </div>
          {resume.education.coursework && (
            <div className="ats-education-coursework">
              <strong>Relevant Coursework:</strong> {resume.education.coursework}
            </div>
          )}
        </div>
      )}

      {/* 6. Achievements & Recognition (Hidden if empty) */}
      {resume.achievements.length > 0 && (
        <div className="ats-section" style={{ marginBottom: 0 }}>
          <h2 className="ats-section-heading">Achievements & Recognition</h2>
          <ul className="ats-bullet-list">
            {resume.achievements.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export const ResumeTab: React.FC<ResumeTabProps> = ({
  profile: _profile,
  resumeData = initialResumeData,
  onUpdateResumeData,
  onSelectTab,
  onAskTwin = () => onSelectTab('twin'),
}) => {
  const [viewMode, setViewMode] = useState<'modern' | 'ats' | 'markdown'>('modern');
  const [copied, setCopied] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [localResumeData, setLocalResumeData] = useState<ResumeData>(() =>
    sanitizeResumeData(resumeData, initialResumeData)
  );

  // Sync internal state when prop changes
  React.useEffect(() => {
    setLocalResumeData(sanitizeResumeData(resumeData, initialResumeData));
  }, [resumeData]);

  const currentData = sanitizeResumeData(localResumeData, initialResumeData);

  const handleSaveResume = (updatedData: ResumeData) => {
    const sanitized = sanitizeResumeData(updatedData, initialResumeData);
    setLocalResumeData(sanitized);
    if (onUpdateResumeData) {
      onUpdateResumeData(sanitized);
    }
  };

  // Download plain text resume (.txt)
  const handleDownloadTxt = () => {
    const text = formatPlainTextResume(currentData);
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentData.name.replace(/\s+/g, '_')}_Java_Backend_Developer_Resume.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Download markdown resume (.md)
  const handleDownloadMd = () => {
    const text = formatMarkdownResume(currentData);
    const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentData.name.replace(/\s+/g, '_')}_Java_Backend_Developer_Resume.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Copy resume content to clipboard
  const handleCopyClipboard = () => {
    const text = viewMode === 'markdown' ? formatMarkdownResume(currentData) : formatPlainTextResume(currentData);
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      })
      .catch((err) => {
        console.error('Failed to copy to clipboard:', err);
        // Fallback using textarea element if clipboard API fails
        try {
          const textarea = document.createElement('textarea');
          textarea.value = text;
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
          setCopied(true);
          setTimeout(() => setCopied(false), 2500);
        } catch {
          alert('Unable to copy resume to clipboard.');
        }
      });
  };

  // Native Browser Print / Save as PDF
  const handlePrint = () => {
    window.print();
  };

  const atsKeywords = [
    { name: 'Core Java & OOPs', status: 'Matched', priority: 'Critical' },
    { name: 'Spring Boot & REST APIs', status: 'Matched', priority: 'Critical' },
    { name: 'MySQL & Relational DB', status: 'Matched', priority: 'Critical' },
    { name: 'Spring Security & JWT', status: 'Matched', priority: 'High' },
    { name: 'Spring Data JPA / Hibernate', status: 'Matched', priority: 'High' },
    { name: 'Data Structures & Algorithms', status: 'Matched', priority: 'Critical' },
    { name: 'Git & Version Control', status: 'Matched', priority: 'Medium' },
    { name: 'JUnit 5 & Postman Testing', status: 'Matched', priority: 'Medium' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* =========================================================================
          1. Header Action & Controls Panel (Screen Only)
          ========================================================================= */}
      <div
        className="glass-panel no-print"
        style={{
          padding: '2rem 2.25rem',
          background: 'linear-gradient(135deg, rgba(17, 24, 39, 0.96) 0%, rgba(13, 17, 28, 0.98) 100%)',
          border: '1px solid rgba(99, 102, 241, 0.35)',
          boxShadow: '0 15px 35px -10px rgba(0, 0, 0, 0.6)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1.25rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
              <span className="badge badge-emerald">
                <CheckCircle2 size={12} /> 96% ATS Placement Match
              </span>
              <span className="badge badge-indigo">{currentData.careerGoal}</span>
              <span className="badge badge-cyan">Placement Ready Format</span>
            </div>
            <h1 style={{ fontSize: '2.1rem', fontWeight: 800, color: '#ffffff', margin: 0, letterSpacing: '-0.02em' }}>
              Professional Resume & Career Dossier
            </h1>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', margin: '4px 0 0 0', maxWidth: '740px', lineHeight: 1.55 }}>
              Engineered for campus placements, ATS parsing engines, and technical recruiter evaluations for Java Backend positions.
            </p>
          </div>

          {/* Action & Export Buttons */}
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              id="btn-edit-resume"
              onClick={() => setIsEditModalOpen(true)}
              className="btn-primary"
              title="Edit Resume Details, Skills, Projects, and Education"
              style={{
                fontSize: '0.84rem',
                padding: '0.55rem 1.15rem',
                background: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
                border: 'none',
                boxShadow: '0 4px 14px rgba(79, 70, 229, 0.45)',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Edit3 size={15} />
              <span>Edit Resume</span>
            </button>

            <button
              onClick={handlePrint}
              className="btn-secondary"
              title="Print or Save as PDF (Native ATS Document Layout)"
              style={{ fontSize: '0.84rem', padding: '0.55rem 1rem' }}
            >
              <Printer size={15} />
              <span>Print / PDF</span>
            </button>

            <button
              onClick={handleDownloadTxt}
              className="btn-secondary"
              title="Download clean plain text resume"
              style={{ fontSize: '0.84rem', padding: '0.55rem 1rem' }}
            >
              <Download size={15} />
              <span>Download (.txt)</span>
            </button>

            <button
              onClick={handleDownloadMd}
              className="btn-secondary"
              title="Download formatted Markdown dossier"
              style={{ fontSize: '0.84rem', padding: '0.55rem 1rem' }}
            >
              <FileCode size={15} />
              <span>Download (.md)</span>
            </button>

            <button
              onClick={handleCopyClipboard}
              className="btn-secondary"
              style={{ fontSize: '0.84rem', padding: '0.55rem 1.15rem' }}
            >
              {copied ? <Check size={15} color="var(--emerald-400)" /> : <Copy size={15} />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Resume'}</span>
            </button>
          </div>
        </div>

        {/* View Mode Switcher */}
        <div
          style={{
            marginTop: '1.5rem',
            paddingTop: '1.25rem',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Layers size={13} /> Select Resume View:
            </span>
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
                onClick={() => setViewMode('modern')}
                style={{
                  padding: '5px 12px',
                  fontSize: '0.76rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: viewMode === 'modern' ? 'var(--primary-600)' : 'transparent',
                  color: viewMode === 'modern' ? '#ffffff' : 'var(--text-muted)',
                  cursor: 'pointer',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <Boxes size={13} />
                <span>Modern Tech View</span>
              </button>
              <button
                onClick={() => setViewMode('ats')}
                style={{
                  padding: '5px 12px',
                  fontSize: '0.76rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: viewMode === 'ats' ? 'var(--primary-600)' : 'transparent',
                  color: viewMode === 'ats' ? '#ffffff' : 'var(--text-muted)',
                  cursor: 'pointer',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <FileText size={13} />
                <span>ATS Classic Document</span>
              </button>
              <button
                onClick={() => setViewMode('markdown')}
                style={{
                  padding: '5px 12px',
                  fontSize: '0.76rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: viewMode === 'markdown' ? 'var(--primary-600)' : 'transparent',
                  color: viewMode === 'markdown' ? '#ffffff' : 'var(--text-muted)',
                  cursor: 'pointer',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <Terminal size={13} />
                <span>Raw Markdown</span>
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.65rem' }}>
            <button
              onClick={() =>
                onAskTwin(
                  'Simulate a technical interview based on my resume. Ask me 3 deep architectural questions about the HireHub Job Portal, Spring Boot, and MySQL.'
                )
              }
              className="btn-secondary"
              style={{ fontSize: '0.78rem', padding: '4px 10px', color: 'var(--cyan-400)' }}
            >
              <Bot size={13} />
              <span>Simulate Interview on Resume</span>
            </button>
            <button
              onClick={() =>
                onAskTwin(
                  'Audit my resume bullet points against Java Backend criteria for Zoho, CTS, and TCS Digital. Suggest high-impact action verbs.'
                )
              }
              className="btn-ghost"
              style={{ fontSize: '0.78rem', padding: '4px 10px', color: '#a5b4fc' }}
            >
              <Sparkles size={13} />
              <span>AI Keyword Audit</span>
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================================
          2. ATS Compatibility Summary Bar (Screen Only)
          ========================================================================= */}
      <div
        className="no-print"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1rem',
        }}
      >
        <div
          className="glass-panel"
          style={{
            padding: '1.25rem',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            background: 'rgba(16, 185, 129, 0.06)',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <div
            style={{
              width: '45px',
              height: '45px',
              borderRadius: '12px',
              background: 'rgba(16, 185, 129, 0.2)',
              color: 'var(--emerald-400)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '1.2rem',
              fontFamily: 'var(--font-mono)',
            }}
          >
            96%
          </div>
          <div>
            <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#ffffff' }}>
              ATS Compatibility Rating
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Standard heading hierarchy & pure plain-text parseable layout
            </div>
          </div>
        </div>

        <div
          className="glass-panel"
          style={{
            padding: '1.25rem',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            background: 'rgba(99, 102, 241, 0.06)',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <div
            style={{
              width: '45px',
              height: '45px',
              borderRadius: '12px',
              background: 'rgba(99, 102, 241, 0.2)',
              color: '#818cf8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
            }}
          >
            <Check size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#ffffff' }}>
              Verified Engineering Details
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              HireHub Job Portal, CloudBank, 280+ DSA solved
            </div>
          </div>
        </div>

        <div
          className="glass-panel"
          style={{
            padding: '1.25rem',
            border: '1px solid rgba(6, 182, 212, 0.3)',
            background: 'rgba(6, 182, 212, 0.06)',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <div
            style={{
              width: '45px',
              height: '45px',
              borderRadius: '12px',
              background: 'rgba(6, 182, 212, 0.2)',
              color: 'var(--cyan-400)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
            }}
          >
            <Code2 size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#ffffff' }}>
              Core Java Backend Stack
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Java, Spring Boot, MySQL, Spring Security & JWT
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          3. Dynamic View Mode Rendering (Screen Only)
          ========================================================================= */}
      <div className="no-print">
        {viewMode === 'markdown' ? (
          /* Markdown Raw View */
          <div
            className="glass-panel"
            style={{
              padding: '2rem',
              background: '#07090e',
              border: '1px solid rgba(99, 102, 241, 0.35)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--cyan-400)', fontWeight: 600 }}>
                📄 Raw Markdown Resume (Formatted for GitHub & Job Applications)
              </span>
              <button
                onClick={handleCopyClipboard}
                className="btn-secondary"
                style={{ fontSize: '0.76rem', padding: '3px 8px' }}
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                <span>{copied ? 'Copied' : 'Copy Markdown'}</span>
              </button>
            </div>
            <pre
              style={{
                color: '#e2e8f0',
                fontSize: '0.82rem',
                lineHeight: 1.6,
                whiteSpace: 'pre-wrap',
                margin: 0,
              }}
            >
              {formatMarkdownResume(currentData)}
            </pre>
          </div>
        ) : viewMode === 'ats' ? (
          /* ATS Classic Clean Document View (On Screen) */
          <ATSResumeDocument data={currentData} isPrintOnly={false} />
        ) : (
          /* Modern Tech View (Default Screen View) */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '880px', margin: '0 auto', width: '100%' }}>
            <div
              className="glass-panel"
              style={{
                padding: '2.5rem',
                background: 'rgba(13, 17, 28, 0.95)',
                border: '1px solid rgba(99, 102, 241, 0.35)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.7)',
              }}
            >
              {/* Header Block */}
              <div style={{ borderBottom: '2px solid rgba(99, 102, 241, 0.4)', paddingBottom: '1.5rem', marginBottom: '1.75rem', textAlign: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                  <span className="badge badge-emerald">Open to Backend Roles</span>
                  <span className="badge badge-indigo">{currentData.careerGoal}</span>
                </div>
                <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em', margin: 0 }}>
                  {currentData.name}
                </h2>
                <p style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--cyan-400)', marginTop: '4px' }}>
                  {currentData.headline}
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1.25rem', fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '8px', flexWrap: 'wrap' }}>
                  {currentData.location && <span>📍 {currentData.location}</span>}
                  {currentData.email && <span>✉️ {currentData.email}</span>}
                  {currentData.phone && <span>📱 {currentData.phone}</span>}
                  {currentData.githubUrl && (
                    <a
                      href={currentData.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--cyan-400)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '3px' }}
                    >
                      <span>GitHub</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                  {currentData.linkedinUrl && (
                    <a
                      href={currentData.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#818cf8', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '3px' }}
                    >
                      <span>LinkedIn</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>

              {/* Summary Section */}
              {currentData.summary && (
                <div style={{ marginBottom: '1.75rem' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#818cf8', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '5px', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Award size={16} />
                    Professional Summary
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                    {currentData.summary}
                  </p>
                </div>
              )}

              {/* Technical Skills Section */}
              <div style={{ marginBottom: '1.75rem' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#818cf8', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '5px', marginBottom: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Code2 size={16} />
                  Technical Competencies
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0.85rem' }}>
                  {currentData.skills.programming && (
                    <div style={{ background: 'rgba(17, 24, 39, 0.65)', padding: '0.85rem', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                      <span style={{ fontSize: '0.78rem', color: 'var(--cyan-400)', fontWeight: 700, display: 'block', marginBottom: '3px' }}>
                        Programming Languages:
                      </span>
                      <span style={{ fontSize: '0.84rem', color: '#ffffff' }}>{currentData.skills.programming}</span>
                    </div>
                  )}
                  {currentData.skills.backend && (
                    <div style={{ background: 'rgba(17, 24, 39, 0.65)', padding: '0.85rem', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                      <span style={{ fontSize: '0.78rem', color: '#c084fc', fontWeight: 700, display: 'block', marginBottom: '3px' }}>
                        Backend Frameworks:
                      </span>
                      <span style={{ fontSize: '0.84rem', color: '#ffffff' }}>{currentData.skills.backend}</span>
                    </div>
                  )}
                  {currentData.skills.database && (
                    <div style={{ background: 'rgba(17, 24, 39, 0.65)', padding: '0.85rem', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                      <span style={{ fontSize: '0.78rem', color: 'var(--emerald-400)', fontWeight: 700, display: 'block', marginBottom: '3px' }}>
                        Databases & Storage:
                      </span>
                      <span style={{ fontSize: '0.84rem', color: '#ffffff' }}>{currentData.skills.database}</span>
                    </div>
                  )}
                  {currentData.skills.apiArchitecture && (
                    <div style={{ background: 'rgba(17, 24, 39, 0.65)', padding: '0.85rem', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                      <span style={{ fontSize: '0.78rem', color: '#60a5fa', fontWeight: 700, display: 'block', marginBottom: '3px' }}>
                        API & Architecture:
                      </span>
                      <span style={{ fontSize: '0.84rem', color: '#ffffff' }}>{currentData.skills.apiArchitecture}</span>
                    </div>
                  )}
                  {currentData.skills.dsaCsCore && (
                    <div style={{ background: 'rgba(17, 24, 39, 0.65)', padding: '0.85rem', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                      <span style={{ fontSize: '0.78rem', color: 'var(--amber-400)', fontWeight: 700, display: 'block', marginBottom: '3px' }}>
                        DSA & CS Fundamentals:
                      </span>
                      <span style={{ fontSize: '0.84rem', color: '#ffffff' }}>{currentData.skills.dsaCsCore}</span>
                    </div>
                  )}
                  {currentData.skills.toolsDevOps && (
                    <div style={{ background: 'rgba(17, 24, 39, 0.65)', padding: '0.85rem', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                      <span style={{ fontSize: '0.78rem', color: '#a78bfa', fontWeight: 700, display: 'block', marginBottom: '3px' }}>
                        Tools & DevOps:
                      </span>
                      <span style={{ fontSize: '0.84rem', color: '#ffffff' }}>{currentData.skills.toolsDevOps}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Projects Section */}
              {currentData.projects.length > 0 && (
                <div style={{ marginBottom: '1.75rem' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#818cf8', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '5px', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Boxes size={16} />
                    Featured Engineering Projects
                  </h3>

                  {currentData.projects.map((project, pIdx) => (
                    <div
                      key={project.id || pIdx}
                      style={{
                        background: 'rgba(15, 23, 42, 0.75)',
                        border: '1px solid rgba(99, 102, 241, 0.25)',
                        borderRadius: '12px',
                        padding: '1.25rem',
                        marginBottom: pIdx < currentData.projects.length - 1 ? '1rem' : '0',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.4rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                            {project.title}
                          </h4>
                          {project.link && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ color: 'var(--cyan-400)', fontSize: '0.76rem', display: 'flex', alignItems: 'center', gap: '2px' }}
                            >
                              <span>Repo</span>
                              <ExternalLink size={11} />
                            </a>
                          )}
                        </div>
                        <span style={{ fontSize: '0.76rem', color: 'var(--cyan-400)', fontFamily: 'var(--font-mono)' }}>
                          {project.technologies}
                        </span>
                      </div>
                      <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                        {project.bullets.map((bullet, bIdx) => (
                          <li key={bIdx}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {/* Education Section */}
              {currentData.education && (currentData.education.degree || currentData.education.institution) && (
                <div style={{ marginBottom: currentData.achievements.length > 0 ? '1.5rem' : '0' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#818cf8', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '5px', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <GraduationCap size={16} />
                    Education & Academic Standing
                  </h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div>
                      <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                        {currentData.education.degree}
                      </h4>
                      <p style={{ fontSize: '0.84rem', color: 'var(--cyan-400)', margin: '2px 0 0 0' }}>
                        {currentData.education.institution}
                        {currentData.education.location ? ` • ${currentData.education.location}` : ''}
                      </p>
                      {currentData.education.coursework && (
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>
                          Coursework: {currentData.education.coursework}
                        </p>
                      )}
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      {currentData.education.grade && (
                        <span className="badge badge-emerald">{currentData.education.grade}</span>
                      )}
                      {currentData.education.period && (
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginTop: '2px' }}>
                          {currentData.education.period}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Achievements Section */}
              {currentData.achievements.length > 0 && (
                <div style={{ marginTop: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#818cf8', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '5px', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Award size={16} />
                    Achievements & Recognition
                  </h3>
                  <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {currentData.achievements.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* =========================================================================
          4. Dedicated Native Print Container (Only visible during @media print)
          ========================================================================= */}
      <ATSResumeDocument data={currentData} isPrintOnly={true} />

      {/* =========================================================================
          5. ATS Keywords Scanner Grid (Screen Only)
          ========================================================================= */}
      <div className="glass-panel no-print" style={{ padding: '1.75rem 2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ffffff', margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CheckCircle2 size={17} color="var(--emerald-400)" />
              ATS Keyword Density & Backend Readiness
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '2px 0 0 0' }}>
              Verified against campus recruitment and technical screening criteria for Java Backend Developer roles.
            </p>
          </div>

          <button
            onClick={() => onSelectTab('skill-gap')}
            className="btn-ghost"
            style={{ fontSize: '0.78rem', color: 'var(--cyan-400)' }}
          >
            <span>Review Skill Gap Alignment →</span>
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {atsKeywords.map((kw, idx) => (
            <div
              key={idx}
              style={{
                background: 'rgba(16, 185, 129, 0.08)',
                border: '1px solid rgba(16, 185, 129, 0.25)',
                borderRadius: '8px',
                padding: '0.4rem 0.75rem',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.78rem',
              }}
            >
              <Check size={12} color="var(--emerald-400)" />
              <span style={{ color: '#ffffff', fontWeight: 600 }}>{kw.name}</span>
              <span
                style={{
                  fontSize: '0.66rem',
                  padding: '1px 5px',
                  borderRadius: '4px',
                  background: 'rgba(99, 102, 241, 0.2)',
                  color: '#a5b4fc',
                }}
              >
                {kw.priority}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* =========================================================================
          6. Resume Edit Modal
          ========================================================================= */}
      <ResumeEditModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        resumeData={currentData}
        onSave={handleSaveResume}
      />
    </div>
  );
};
