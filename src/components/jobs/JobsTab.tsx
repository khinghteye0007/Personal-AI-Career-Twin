import React from 'react';
import {
  Sparkles,
} from 'lucide-react';
import { JobOpportunity, NavigationTab } from '../../types';

interface JobsTabProps {
  jobs: JobOpportunity[];
  onSelectTab: (tab: NavigationTab) => void;
  onAskTwin: (query: string) => void;
}

export const JobsTab: React.FC<JobsTabProps> = ({
  jobs,
  onSelectTab,
  onAskTwin,
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Header Banner */}
      <div
        className="glass-panel"
        style={{
          padding: '2rem',
          background: 'linear-gradient(135deg, rgba(17, 24, 39, 0.95) 0%, rgba(13, 17, 28, 0.98) 100%)',
          border: '1px solid rgba(192, 132, 252, 0.3)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <span className="badge badge-indigo">Campus & Off-Campus Drives</span>
              <span className="badge badge-emerald">High Match (&gt; 90%)</span>
            </div>
            <h1 style={{ fontSize: '1.85rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
              Java Backend Placements & Job Opportunities
            </h1>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
              Curated openings matching Poovarasan M’s profile with Spring Boot, MySQL, and DSA requirements.
            </p>
          </div>

          <button
            onClick={() => onAskTwin('Analyze my match for the Zoho Java Developer and CTS Associate Backend Engineer roles.')}
            className="btn-primary"
            style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}
          >
            <Sparkles size={15} />
            <span>AI Match Advisor</span>
          </button>
        </div>
      </div>

      {/* Jobs Opportunities Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {jobs.map((job) => {
          const statusBadge =
            job.status === 'Interview Scheduled'
              ? 'badge-emerald'
              : job.status === 'Applied'
              ? 'badge-cyan'
              : 'badge-indigo';

          return (
            <div
              key={job.id}
              className="glass-card"
              style={{
                padding: '1.5rem 1.75rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                    <span className="badge badge-indigo">{job.type}</span>
                    <span className={`badge ${statusBadge}`}>{job.status}</span>
                  </div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                    {job.title}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', fontSize: '0.85rem', color: 'var(--cyan-400)', marginTop: '4px' }}>
                    <span style={{ fontWeight: 600 }}>{job.company}</span>
                    <span style={{ color: 'var(--text-dim)' }}>•</span>
                    <span style={{ color: 'var(--text-secondary)' }}>📍 {job.location}</span>
                  </div>
                </div>

                {/* Match Score */}
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: 'var(--emerald-400)' }}>
                    {job.matchScore}% Match
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {job.salaryRange}
                  </div>
                </div>
              </div>

              {/* Required Skills */}
              <div>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)', fontWeight: 600 }}>
                  Required Skills:
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '4px' }}>
                  {job.skillsRequired.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      style={{
                        fontSize: '0.72rem',
                        padding: '2px 8px',
                        borderRadius: '5px',
                        background: 'rgba(99, 102, 241, 0.1)',
                        border: '1px solid rgba(99, 102, 241, 0.25)',
                        color: '#a5b4fc',
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '0.75rem',
                  borderTop: '1px solid var(--border-subtle)',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                }}
              >
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  Drive Date / Deadline: {job.deadline}
                </span>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    onClick={() => onAskTwin(`How should I prepare for the ${job.company} Java Backend assessment?`)}
                    className="btn-secondary"
                    style={{ fontSize: '0.78rem', padding: '0.4rem 0.75rem' }}
                  >
                    <span>Prep with AI</span>
                  </button>
                  <button
                    onClick={() => onSelectTab('resume')}
                    className="btn-primary"
                    style={{ fontSize: '0.78rem', padding: '0.4rem 0.75rem' }}
                  >
                    <span>Tailor Resume</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
