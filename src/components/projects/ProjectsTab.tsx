import React, { useState } from 'react';
import {
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { Project, NavigationTab } from '../../types';

interface ProjectsTabProps {
  projects: Project[];
  onOpenProjectModal: (project: Project) => void;
  onSelectTab: (tab: NavigationTab) => void;
  onAskTwin: (query: string) => void;
}

export const ProjectsTab: React.FC<ProjectsTabProps> = ({
  projects,
  onOpenProjectModal,
  onAskTwin,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const filteredProjects =
    selectedFilter === 'all'
      ? projects
      : projects.filter((p) => p.category.toLowerCase().includes(selectedFilter.toLowerCase()));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Header Banner */}
      <div
        className="glass-panel"
        style={{
          padding: '2rem',
          background: 'linear-gradient(135deg, rgba(17, 24, 39, 0.95) 0%, rgba(13, 17, 28, 0.98) 100%)',
          border: '1px solid rgba(99, 102, 241, 0.3)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <span className="badge badge-indigo">Engineering Portfolio</span>
              <span className="badge badge-emerald">Spring Boot & MySQL Architecture</span>
            </div>
            <h1 style={{ fontSize: '1.85rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
              Backend & Full-Stack Projects
            </h1>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
              Featuring HireHub Job Portal with JWT security, relational schema indexing, and 40+ REST endpoints.
            </p>
          </div>

          <button
            onClick={() => onAskTwin('How is the HireHub Job Portal project architected with Spring Boot & MySQL?')}
            className="btn-primary"
            style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}
          >
            <Sparkles size={15} />
            <span>Ask Twin about Projects</span>
          </button>
        </div>

        {/* Filter Pills */}
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
          {['all', 'Java Backend', 'Spring Boot', 'DSA Engine', 'Full Stack'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              style={{
                fontSize: '0.78rem',
                fontWeight: 600,
                padding: '5px 12px',
                borderRadius: '8px',
                border: selectedFilter === cat ? '1px solid var(--cyan-400)' : '1px solid var(--border-subtle)',
                background: selectedFilter === cat ? 'rgba(6, 182, 212, 0.15)' : 'rgba(255, 255, 255, 0.04)',
                color: selectedFilter === cat ? '#ffffff' : 'var(--text-secondary)',
                cursor: 'pointer',
              }}
            >
              {cat === 'all' ? 'All Projects' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="glass-card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              cursor: 'pointer',
              padding: '1.75rem',
            }}
            onClick={() => onOpenProjectModal(project)}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <span className="badge badge-indigo">{project.category}</span>
                {project.featured && <span className="badge badge-emerald">Flagship Project</span>}
              </div>

              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#ffffff', margin: '0 0 0.4rem 0' }}>
                {project.title}
              </h3>

              <p style={{ fontSize: '0.85rem', color: 'var(--cyan-400)', fontWeight: 500, marginBottom: '0.85rem' }}>
                {project.subtitle}
              </p>

              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '1.25rem' }}>
                {project.description}
              </p>

              {/* Metrics Pills */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem', marginBottom: '1.25rem' }}>
                {project.metrics.slice(0, 4).map((m, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: 'rgba(11, 15, 25, 0.6)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: '8px',
                      padding: '0.5rem 0.75rem',
                    }}
                  >
                    <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--cyan-400)' }}>
                      {m.value}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              {/* Tech Stack Pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1rem' }}>
                {project.technologies.slice(0, 5).map((tech, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: '0.72rem',
                      fontFamily: 'var(--font-mono)',
                      padding: '2px 8px',
                      borderRadius: '5px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 5 && (
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)', alignSelf: 'center' }}>
                    +{project.technologies.length - 5} more
                  </span>
                )}
              </div>

              {/* Action Bottom Link */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '0.75rem',
                  borderTop: '1px solid var(--border-subtle)',
                  fontSize: '0.84rem',
                  color: 'var(--cyan-400)',
                  fontWeight: 600,
                }}
              >
                <span>View Full Architecture & Code</span>
                <ArrowRight size={15} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
