import React from 'react';
import {
  X,
  Github,
  ExternalLink,
  CheckCircle2,
  Bot,
  Sparkles,
} from 'lucide-react';
import { Project } from '../../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onAskTwinAboutProject: (project: Project) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onAskTwinAboutProject,
}) => {
  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '820px',
          maxHeight: '90vh',
          overflowY: 'auto',
          background: 'rgba(11, 15, 25, 0.98)',
          border: '1px solid rgba(99, 102, 241, 0.35)',
          boxShadow: '0 25px 60px -12px rgba(0, 0, 0, 0.9), 0 0 40px rgba(99, 102, 241, 0.2)',
          padding: '2.25rem',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="btn-ghost"
          style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', padding: '6px' }}
        >
          <X size={20} />
        </button>

        {/* Header Tag & Category */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
          <span className="badge badge-indigo">{project.category}</span>
          {project.featured && <span className="badge badge-emerald">Primary Flagship Architecture</span>}
        </div>

        {/* Title */}
        <h2
          style={{
            fontSize: '1.75rem',
            fontWeight: 800,
            color: '#ffffff',
            margin: '0 0 0.4rem 0',
            lineHeight: 1.3,
          }}
        >
          {project.title}
        </h2>
        <p
          style={{
            fontSize: '1rem',
            color: 'var(--cyan-400)',
            lineHeight: 1.5,
            marginBottom: '1.5rem',
          }}
        >
          {project.subtitle}
        </p>

        {/* Metrics Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '0.85rem',
            marginBottom: '1.75rem',
          }}
        >
          {project.metrics.map((metric, idx) => (
            <div
              key={idx}
              style={{
                background: 'rgba(17, 24, 39, 0.8)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '12px',
                padding: '0.85rem 1rem',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--cyan-400)' }}>
                {metric.value}
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* Deep Dive Description */}
        <div style={{ marginBottom: '1.75rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.5rem' }}>
            System Architecture & Implementation Overview
          </h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
            {project.longDescription}
          </p>
        </div>

        {/* Key Architectural Innovations */}
        <div style={{ marginBottom: '1.75rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.65rem' }}>
            Key Engineering Highlights & Innovations
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {project.keyInnovations.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.6rem',
                  fontSize: '0.88rem',
                  color: 'var(--text-primary)',
                  lineHeight: 1.5,
                }}
              >
                <div style={{ marginTop: '2px', color: 'var(--emerald-400)' }}>
                  <CheckCircle2 size={16} />
                </div>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Twin Talking Points */}
        <div
          style={{
            background: 'rgba(99, 102, 241, 0.08)',
            border: '1px solid rgba(99, 102, 241, 0.25)',
            borderRadius: '12px',
            padding: '1.25rem',
            marginBottom: '1.75rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <Sparkles size={16} color="#818cf8" />
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#ffffff' }}>
              AI Career Twin Key Talking Points for Interviews:
            </span>
          </div>
          <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.84rem', color: 'var(--text-secondary)', margin: 0 }}>
            {project.twinTalkingPoints.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
        </div>

        {/* Technologies Grid */}
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.6rem' }}>
            Technologies & Frameworks Used
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {project.technologies.map((tech, idx) => (
              <span
                key={idx}
                style={{
                  fontSize: '0.78rem',
                  fontFamily: 'var(--font-mono)',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-subtle)',
                  color: '#ffffff',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Footer */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '1.25rem',
            borderTop: '1px solid var(--border-subtle)',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
                style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}
              >
                <Github size={15} />
                <span>Source Code</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
                style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}
              >
                <ExternalLink size={15} />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          <button
            onClick={() => {
              onClose();
              onAskTwinAboutProject(project);
            }}
            className="btn-primary"
            style={{ fontSize: '0.85rem', padding: '0.55rem 1.25rem' }}
          >
            <Bot size={16} />
            <span>Ask Twin about this Project</span>
          </button>
        </div>
      </div>
    </div>
  );
};
