import React from 'react';
import {
  X,
  Briefcase,
  CheckCircle2,
  Calendar,
  Sparkles,
} from 'lucide-react';
import { CareerProfile } from '../../types';

interface RecruiterModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: CareerProfile;
  onStartInterview: () => void;
}

export const RecruiterModal: React.FC<RecruiterModalProps> = ({
  isOpen,
  onClose,
  profile,
  onStartInterview,
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '680px',
          maxHeight: '90vh',
          overflowY: 'auto',
          background: 'rgba(12, 16, 26, 0.96)',
          border: '1px solid rgba(6, 182, 212, 0.4)',
          boxShadow: '0 25px 60px -10px rgba(0, 0, 0, 0.8), 0 0 40px rgba(6, 182, 212, 0.15)',
          padding: '2rem',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="btn-ghost"
          style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', padding: '6px' }}
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1.25rem' }}>
          <div
            style={{
              padding: '10px',
              borderRadius: '12px',
              background: 'rgba(6, 182, 212, 0.15)',
              border: '1px solid rgba(6, 182, 212, 0.3)',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Briefcase size={22} color="var(--cyan-400)" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                Placement Fast-Track & Hiring Dossier
              </h2>
              <span className="badge badge-emerald">Placement Ready</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
              Instant alignment snapshot for Technical Recruiters & Placement Coordinators.
            </p>
          </div>
        </div>

        {/* Candidate Snapshot Card */}
        <div
          style={{
            background: 'rgba(17, 24, 39, 0.7)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '12px',
            padding: '1.25rem',
            marginBottom: '1.25rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                {profile.name}
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--cyan-400)', fontWeight: 600, margin: '2px 0 0 0' }}>
                {profile.degree} • {profile.careerGoal}
              </p>
              <div style={{ display: 'flex', gap: '1rem', fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                <span>📍 {profile.location}</span>
                <span>🎓 8.4 CGPA</span>
                <span>✉️ {profile.email}</span>
              </div>
            </div>
            <span className="badge badge-indigo">Match Score: {profile.alignmentScore}%</span>
          </div>
        </div>

        {/* Highlights Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1rem',
            marginBottom: '1.5rem',
          }}
        >
          {/* Target Role & Compensation */}
          <div
            style={{
              background: 'rgba(17, 24, 39, 0.6)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '12px',
              padding: '1rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--emerald-400)', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.5rem' }}>
              <CheckCircle2 size={16} />
              <span>Target Role & CTC</span>
            </div>
            <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff' }}>
              {profile.careerGoal}
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
              Expected: {profile.compensationExpectations.baseSalary}
            </div>
          </div>

          {/* Availability */}
          <div
            style={{
              background: 'rgba(17, 24, 39, 0.6)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '12px',
              padding: '1rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--cyan-400)', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.5rem' }}>
              <Calendar size={16} />
              <span>Availability & Notice</span>
            </div>
            <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff' }}>
              {profile.compensationExpectations.noticePeriod}
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
              Preference: {profile.compensationExpectations.workPreference} / On-site
            </div>
          </div>
        </div>

        {/* Key Core Competencies */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
            Verified Core Competencies:
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {[
              'Core Java (OOPs, Collections, Streams API)',
              'Spring Boot (REST APIs, Microservices)',
              'Spring Data JPA & Hibernate',
              'Spring Security & Stateless JWT',
              'MySQL (3NF, Indexing, Complex Joins)',
              'DSA (280+ Solved on LeetCode/GFG)',
              'HireHub Job Portal Project',
              'Git, GitHub, Maven & Postman',
            ].map((skill, idx) => (
              <span
                key={idx}
                style={{
                  fontSize: '0.78rem',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  background: 'rgba(99, 102, 241, 0.12)',
                  border: '1px solid rgba(99, 102, 241, 0.25)',
                  color: '#a5b4fc',
                }}
              >
                ✓ {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Action CTAs */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <button
            onClick={onClose}
            className="btn-secondary"
            style={{ fontSize: '0.85rem', padding: '0.6rem 1.2rem' }}
          >
            Close
          </button>
          <button
            onClick={() => {
              onClose();
              onStartInterview();
            }}
            className="btn-primary"
            style={{ fontSize: '0.85rem', padding: '0.6rem 1.3rem' }}
          >
            <Sparkles size={16} />
            <span>Interview with AI Twin</span>
          </button>
        </div>
      </div>
    </div>
  );
};
