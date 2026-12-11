import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  CheckCircle2,
  Clock,
  BookOpen,
  Map,
  Bot,
  ChevronRight,
  Code2,
  Check,
  Sliders,
  Layers,
  ChevronDown,
  ChevronUp,
  Circle,
} from 'lucide-react';
import { RoadmapMilestone, NavigationTab } from '../../types';

interface RoadmapTabProps {
  roadmap: RoadmapMilestone[];
  onSelectTab: (tab: NavigationTab) => void;
  onAskTwin: (query: string) => void;
  onUpdateRoadmap?: (updatedRoadmap: RoadmapMilestone[]) => void;
  targetStageNumber?: number | null;
}

export const RoadmapTab: React.FC<RoadmapTabProps> = ({
  roadmap: initialRoadmapProps,
  onAskTwin,
  onUpdateRoadmap,
  targetStageNumber,
}) => {
  // Local roadmap state for real-time progress updates
  const [localRoadmap, setLocalRoadmap] = useState<RoadmapMilestone[]>(initialRoadmapProps);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [expandedStages, setExpandedStages] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    initialRoadmapProps.forEach((m) => {
      // Expand in-progress stages by default or target stage if specified
      if (targetStageNumber && m.stageNumber === targetStageNumber) {
        initial[m.id] = true;
      } else if (m.status === 'In Progress') {
        initial[m.id] = true;
      } else {
        initial[m.id] = false;
      }
    });
    return initial;
  });

  // Sync state when parent roadmap changes (e.g. from localStorage)
  useEffect(() => {
    setLocalRoadmap(initialRoadmapProps);
  }, [initialRoadmapProps]);

  // If targetStageNumber changes or prop updates, sync local state
  useEffect(() => {
    if (targetStageNumber) {
      setExpandedStages((prev) => {
        const next = { ...prev };
        const found = localRoadmap.find((m) => m.stageNumber === targetStageNumber);
        if (found) next[found.id] = true;
        return next;
      });
    }
  }, [targetStageNumber, localRoadmap]);

  const totalStages = localRoadmap.length;
  const completedStages = localRoadmap.filter((r) => r.status === 'Completed').length;
  const inProgressStages = localRoadmap.filter((r) => r.status === 'In Progress').length;
  const notStartedStages = localRoadmap.filter((r) => r.status === 'Not Started').length;

  const overallProgress = totalStages > 0
    ? Math.round(localRoadmap.reduce((acc, curr) => acc + curr.progress, 0) / totalStages)
    : 0;

  // Local state update handlers
  const handleUpdateStatus = (id: string, newStatus: 'Not Started' | 'In Progress' | 'Completed') => {
    const updated = localRoadmap.map((m) => {
      if (m.id !== id) return m;
      let newProgress = m.progress;
      if (newStatus === 'Completed') newProgress = 100;
      else if (newStatus === 'Not Started') newProgress = 0;
      else if (newStatus === 'In Progress' && m.progress === 0) newProgress = 50;

      return { ...m, status: newStatus, progress: newProgress };
    });

    setLocalRoadmap(updated);
    if (onUpdateRoadmap) onUpdateRoadmap(updated);
  };

  const handleUpdateProgress = (id: string, newProgress: number) => {
    const clampedProgress = Math.max(0, Math.min(100, newProgress));
    const updated = localRoadmap.map((m) => {
      if (m.id !== id) return m;
      let newStatus: 'Not Started' | 'In Progress' | 'Completed' = m.status;
      if (clampedProgress === 100) newStatus = 'Completed';
      else if (clampedProgress === 0) newStatus = 'Not Started';
      else newStatus = 'In Progress';

      return { ...m, progress: clampedProgress, status: newStatus };
    });

    setLocalRoadmap(updated);
    if (onUpdateRoadmap) onUpdateRoadmap(updated);
  };

  const toggleExpand = (id: string) => {
    setExpandedStages((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleExpandAll = () => {
    const allExpanded: Record<string, boolean> = {};
    localRoadmap.forEach((m) => {
      allExpanded[m.id] = true;
    });
    setExpandedStages(allExpanded);
  };

  const handleCollapseAll = () => {
    const allCollapsed: Record<string, boolean> = {};
    localRoadmap.forEach((m) => {
      allCollapsed[m.id] = false;
    });
    setExpandedStages(allCollapsed);
  };

  const filteredRoadmap = localRoadmap.filter((m) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'completed') return m.status === 'Completed';
    if (activeFilter === 'in-progress') return m.status === 'In Progress';
    if (activeFilter === 'not-started') return m.status === 'Not Started';
    return true;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* 1. Header Banner */}
      <div
        className="glass-panel"
        style={{
          padding: '2.25rem',
          background: 'linear-gradient(135deg, rgba(17, 24, 39, 0.96) 0%, rgba(13, 17, 28, 0.98) 100%)',
          border: '1px solid rgba(168, 85, 247, 0.35)',
          boxShadow: '0 15px 35px -10px rgba(0, 0, 0, 0.6)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1.25rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
              <span className="badge badge-purple">
                <Map size={12} /> 10-Stage Career Curriculum
              </span>
              <span className="badge badge-emerald">Java Backend Specialization</span>
              <span className="badge badge-cyan">{overallProgress}% Curriculum Completed</span>
            </div>
            <h1 style={{ fontSize: '2.1rem', fontWeight: 800, color: '#ffffff', margin: 0, letterSpacing: '-0.02em' }}>
              Java Backend Developer Learning Roadmap
            </h1>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', margin: '4px 0 0 0', maxWidth: '780px', lineHeight: 1.55 }}>
              A comprehensive 10-stage sequential pathway for <strong style={{ color: '#ffffff' }}>Poovarasan M</strong>. From Core Java Fundamentals and MySQL to Spring Boot, REST APIs, HireHub Project Architecture, and Mock Interview Preparation.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => onAskTwin('Generate a structured 30-day daily study sprint for my remaining Java Backend roadmap stages.')}
              className="btn-primary"
              style={{ fontSize: '0.88rem', padding: '0.65rem 1.2rem', boxShadow: '0 4px 15px rgba(168, 85, 247, 0.25)' }}
            >
              <Sparkles size={16} />
              <span>Generate 30-Day Study Plan</span>
            </button>
          </div>
        </div>

        {/* Dynamic Progress Metric Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            marginTop: '1.75rem',
          }}
        >
          {/* Overall Completion Card */}
          <div
            style={{
              background: 'rgba(168, 85, 247, 0.08)',
              border: '1px solid rgba(168, 85, 247, 0.25)',
              borderRadius: '12px',
              padding: '1rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.76rem', color: '#c084fc', fontWeight: 700, textTransform: 'uppercase' }}>
                Overall Progress
              </span>
              <Map size={16} color="#c084fc" />
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-mono)' }}>
              {overallProgress}%
            </div>
            <div style={{ width: '100%', height: '5px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '4px', overflow: 'hidden', margin: '6px 0 4px 0' }}>
              <div style={{ width: `${overallProgress}%`, height: '100%', background: 'linear-gradient(90deg, #a855f7, #6366f1)', borderRadius: '4px' }} />
            </div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Average across all 10 stages</span>
          </div>

          {/* Completed Stages Card */}
          <div
            onClick={() => setActiveFilter(activeFilter === 'completed' ? 'all' : 'completed')}
            style={{
              background: activeFilter === 'completed' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.08)',
              border: '1px solid rgba(16, 185, 129, 0.25)',
              borderRadius: '12px',
              padding: '1rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.76rem', color: 'var(--emerald-400)', fontWeight: 700, textTransform: 'uppercase' }}>
                Completed Stages
              </span>
              <CheckCircle2 size={16} color="var(--emerald-400)" />
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-mono)' }}>
              {completedStages} of {totalStages}
            </div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Java Fund, OOP, SQL, Spring, REST, Git</span>
          </div>

          {/* In Progress Stages Card */}
          <div
            onClick={() => setActiveFilter(activeFilter === 'in-progress' ? 'all' : 'in-progress')}
            style={{
              background: activeFilter === 'in-progress' ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.08)',
              border: '1px solid rgba(99, 102, 241, 0.25)',
              borderRadius: '12px',
              padding: '1rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.76rem', color: '#818cf8', fontWeight: 700, textTransform: 'uppercase' }}>
                In Progress
              </span>
              <Clock size={16} color="#818cf8" />
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-mono)' }}>
              {inProgressStages} Active
            </div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>DSA, JPA/Hibernate, Projects, Interview</span>
          </div>

          {/* Not Started Stages Card */}
          <div
            onClick={() => setActiveFilter(activeFilter === 'not-started' ? 'all' : 'not-started')}
            style={{
              background: activeFilter === 'not-started' ? 'rgba(100, 116, 139, 0.2)' : 'rgba(100, 116, 139, 0.08)',
              border: '1px solid rgba(100, 116, 139, 0.25)',
              borderRadius: '12px',
              padding: '1rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase' }}>
                Pending / Not Started
              </span>
              <Circle size={16} color="var(--text-muted)" />
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-mono)' }}>
              {notStartedStages} Stages
            </div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Scheduled for upcoming sprints</span>
          </div>
        </div>
      </div>

      {/* 2. Timeline Stepper Navigation & Filter Controls */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#ffffff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Layers size={18} color="var(--purple-500)" />
              10-Stage Sequential Career Roadmap ({filteredRoadmap.length} Stages Shown)
            </h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '2px 0 0 0' }}>
              Click any stage to expand details, adjust progress percentage, or update learning status.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            {/* Global Expand / Collapse */}
            <button
              onClick={handleExpandAll}
              className="btn-ghost"
              style={{ fontSize: '0.75rem', padding: '4px 8px', color: 'var(--text-secondary)' }}
            >
              <ChevronDown size={14} />
              <span>Expand All</span>
            </button>
            <button
              onClick={handleCollapseAll}
              className="btn-ghost"
              style={{ fontSize: '0.75rem', padding: '4px 8px', color: 'var(--text-secondary)' }}
            >
              <ChevronUp size={14} />
              <span>Collapse All</span>
            </button>

            {/* Filter Tabs */}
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
                onClick={() => setActiveFilter('all')}
                style={{
                  padding: '4px 10px',
                  fontSize: '0.75rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: activeFilter === 'all' ? 'var(--primary-600)' : 'transparent',
                  color: activeFilter === 'all' ? '#ffffff' : 'var(--text-muted)',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                All (10)
              </button>
              <button
                onClick={() => setActiveFilter('completed')}
                style={{
                  padding: '4px 10px',
                  fontSize: '0.75rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: activeFilter === 'completed' ? 'var(--primary-600)' : 'transparent',
                  color: activeFilter === 'completed' ? '#ffffff' : 'var(--text-muted)',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                Completed ({completedStages})
              </button>
              <button
                onClick={() => setActiveFilter('in-progress')}
                style={{
                  padding: '4px 10px',
                  fontSize: '0.75rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: activeFilter === 'in-progress' ? 'var(--primary-600)' : 'transparent',
                  color: activeFilter === 'in-progress' ? '#ffffff' : 'var(--text-muted)',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                In Progress ({inProgressStages})
              </button>
              <button
                onClick={() => setActiveFilter('not-started')}
                style={{
                  padding: '4px 10px',
                  fontSize: '0.75rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: activeFilter === 'not-started' ? 'var(--primary-600)' : 'transparent',
                  color: activeFilter === 'not-started' ? '#ffffff' : 'var(--text-muted)',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                Pending ({notStartedStages})
              </button>
            </div>
          </div>
        </div>

        {/* 3. Stepper Timeline Card Sequence */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', position: 'relative' }}>
          {filteredRoadmap.map((stage) => {
            const isCompleted = stage.status === 'Completed';
            const isInProgress = stage.status === 'In Progress';
            const isNotStarted = stage.status === 'Not Started';
            const isExpanded = !!expandedStages[stage.id];

            // Color themes per status
            const statusBadgeClass = isCompleted
              ? 'badge-emerald'
              : isInProgress
              ? 'badge-indigo'
              : 'badge-amber';

            const cardBorderColor = isCompleted
              ? 'rgba(16, 185, 129, 0.35)'
              : isInProgress
              ? 'rgba(99, 102, 241, 0.45)'
              : 'rgba(255, 255, 255, 0.08)';

            const accentLeftBorder = isCompleted
              ? '4px solid var(--emerald-400)'
              : isInProgress
              ? '4px solid var(--primary-500)'
              : '4px solid #475569';

            return (
              <div
                key={stage.id}
                className="glass-panel"
                style={{
                  padding: '1.5rem 1.75rem',
                  border: `1px solid ${cardBorderColor}`,
                  borderLeft: accentLeftBorder,
                  background: isExpanded
                    ? 'rgba(23, 30, 52, 0.88)'
                    : isCompleted
                    ? 'rgba(17, 24, 39, 0.75)'
                    : 'rgba(15, 23, 42, 0.65)',
                  boxShadow: isInProgress ? '0 0 20px rgba(99, 102, 241, 0.12)' : 'none',
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {/* Header Row (Always Visible) */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                    cursor: 'pointer',
                  }}
                  onClick={() => toggleExpand(stage.id)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    {/* Stage Number Badge with status styling */}
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '10px',
                        background: isCompleted
                          ? 'rgba(16, 185, 129, 0.2)'
                          : isInProgress
                          ? 'rgba(99, 102, 241, 0.25)'
                          : 'rgba(100, 116, 139, 0.2)',
                        border: isCompleted
                          ? '1px solid rgba(16, 185, 129, 0.4)'
                          : isInProgress
                          ? '1px solid rgba(99, 102, 241, 0.5)'
                          : '1px solid rgba(100, 116, 139, 0.3)',
                        color: isCompleted
                          ? 'var(--emerald-400)'
                          : isInProgress
                          ? '#a5b4fc'
                          : 'var(--text-muted)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontSize: '0.95rem',
                        flexShrink: 0,
                      }}
                    >
                      {isCompleted ? <Check size={18} strokeWidth={2.5} /> : stage.stageNumber}
                    </div>

                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem', flexWrap: 'wrap' }}>
                        <span className="badge badge-purple" style={{ fontSize: '0.68rem' }}>
                          Stage {stage.stageNumber}
                        </span>
                        <span className="badge badge-indigo" style={{ fontSize: '0.68rem' }}>
                          {stage.category}
                        </span>
                        <span className={`badge ${statusBadgeClass}`} style={{ fontSize: '0.68rem' }}>
                          {stage.status}
                        </span>
                        {stage.estimatedHours && (
                          <span style={{ fontSize: '0.68rem', color: 'var(--text-dim)', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                            <Clock size={11} /> {stage.estimatedHours}
                          </span>
                        )}
                      </div>
                      <h3 style={{ fontSize: '1.22rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                        {stage.title}
                      </h3>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                    <div style={{ textAlign: 'right' }}>
                      <span
                        style={{
                          fontSize: '1.25rem',
                          fontWeight: 800,
                          fontFamily: 'var(--font-mono)',
                          color: isCompleted
                            ? 'var(--emerald-400)'
                            : isInProgress
                            ? '#818cf8'
                            : 'var(--text-muted)',
                        }}
                      >
                        {stage.progress}%
                      </span>
                    </div>
                    <div
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '6px',
                        background: 'rgba(255, 255, 255, 0.04)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <ChevronRight
                        size={18}
                        color="var(--text-muted)"
                        style={{
                          transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s ease',
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Progress Bar (Always Visible) */}
                <div
                  style={{
                    height: '6px',
                    background: 'rgba(255, 255, 255, 0.08)',
                    borderRadius: '9999px',
                    overflow: 'hidden',
                    margin: '0.85rem 0',
                  }}
                >
                  <div
                    style={{
                      width: `${stage.progress}%`,
                      height: '100%',
                      background: isCompleted
                        ? 'linear-gradient(90deg, #10b981, #34d399)'
                        : isInProgress
                        ? 'linear-gradient(90deg, #6366f1, #a855f7)'
                        : 'linear-gradient(90deg, #64748b, #94a3b8)',
                      borderRadius: '9999px',
                      transition: 'width 0.3s ease',
                    }}
                  />
                </div>

                {/* Beginner-Friendly Description */}
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: '0 0 0.85rem 0' }}>
                  {stage.description}
                </p>

                {/* Quick Skills Covered Pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: isExpanded ? '1rem' : 0 }}>
                  {stage.skillsCovered.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      style={{
                        fontSize: '0.72rem',
                        padding: '2px 8px',
                        borderRadius: '6px',
                        background: 'rgba(99, 102, 241, 0.1)',
                        border: '1px solid rgba(99, 102, 241, 0.2)',
                        color: '#a5b4fc',
                        fontWeight: 500,
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Expanded Details Section */}
                {isExpanded && (
                  <div
                    style={{
                      marginTop: '1.25rem',
                      paddingTop: '1.25rem',
                      borderTop: '1px solid var(--border-subtle)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1.25rem',
                    }}
                  >
                    {/* Learning Topics & Recommended Practice Grid */}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '1rem',
                        background: 'rgba(11, 15, 25, 0.55)',
                        padding: '1.15rem',
                        borderRadius: '12px',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      {/* Learning Topics */}
                      <div>
                        <span style={{ fontSize: '0.76rem', color: 'var(--cyan-400)', fontWeight: 700, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
                          <BookOpen size={14} /> Stage Learning Topics:
                        </span>
                        <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                          {stage.learningTopics.map((topic, tIdx) => (
                            <li key={tIdx} style={{ marginBottom: '3px' }}>
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Recommended Practice Activity */}
                      <div>
                        <span style={{ fontSize: '0.76rem', color: 'var(--amber-400)', fontWeight: 700, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
                          <Code2 size={14} /> Recommended Practice Activity:
                        </span>
                        <div
                          style={{
                            background: 'rgba(245, 158, 11, 0.08)',
                            border: '1px solid rgba(245, 158, 11, 0.25)',
                            borderRadius: '8px',
                            padding: '0.85rem 1rem',
                            fontSize: '0.84rem',
                            color: '#fef3c7',
                            lineHeight: 1.5,
                          }}
                        >
                          {stage.recommendedPractice}
                        </div>

                        {/* Curated Resources */}
                        <div style={{ marginTop: '0.85rem' }}>
                          <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                            Curated Learning Resources:
                          </span>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                            {stage.resources.map((res, rIdx) => (
                              <span
                                key={rIdx}
                                style={{
                                  fontSize: '0.72rem',
                                  color: 'var(--cyan-400)',
                                  background: 'rgba(6, 182, 212, 0.1)',
                                  border: '1px solid rgba(6, 182, 212, 0.25)',
                                  padding: '2px 8px',
                                  borderRadius: '4px',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '4px',
                                }}
                              >
                                <BookOpen size={11} />
                                {res.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Local Progress Controls */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '1rem',
                        background: 'rgba(15, 23, 42, 0.75)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: '10px',
                        padding: '1rem 1.25rem',
                      }}
                    >
                      {/* Status Selector */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Sliders size={13} /> Update Status:
                        </span>
                        <div
                          style={{
                            display: 'flex',
                            background: 'rgba(11, 15, 25, 0.9)',
                            padding: '3px',
                            borderRadius: '8px',
                            border: '1px solid var(--border-subtle)',
                          }}
                        >
                          <button
                            onClick={() => handleUpdateStatus(stage.id, 'Not Started')}
                            style={{
                              padding: '4px 8px',
                              fontSize: '0.72rem',
                              borderRadius: '5px',
                              border: 'none',
                              background: isNotStarted ? '#475569' : 'transparent',
                              color: isNotStarted ? '#ffffff' : 'var(--text-muted)',
                              cursor: 'pointer',
                              fontWeight: 600,
                            }}
                          >
                            Not Started
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(stage.id, 'In Progress')}
                            style={{
                              padding: '4px 8px',
                              fontSize: '0.72rem',
                              borderRadius: '5px',
                              border: 'none',
                              background: isInProgress ? 'var(--primary-600)' : 'transparent',
                              color: isInProgress ? '#ffffff' : 'var(--text-muted)',
                              cursor: 'pointer',
                              fontWeight: 600,
                            }}
                          >
                            In Progress
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(stage.id, 'Completed')}
                            style={{
                              padding: '4px 8px',
                              fontSize: '0.72rem',
                              borderRadius: '5px',
                              border: 'none',
                              background: isCompleted ? 'var(--emerald-500)' : 'transparent',
                              color: isCompleted ? '#ffffff' : 'var(--text-muted)',
                              cursor: 'pointer',
                              fontWeight: 600,
                            }}
                          >
                            Completed
                          </button>
                        </div>
                      </div>

                      {/* Progress Slider & Quick Buttons */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '0.76rem', color: 'var(--text-dim)', fontWeight: 600 }}>
                          Progress:
                        </span>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          step={5}
                          value={stage.progress}
                          onChange={(e) => handleUpdateProgress(stage.id, parseInt(e.target.value, 10))}
                          style={{
                            width: '120px',
                            accentColor: isCompleted ? 'var(--emerald-400)' : 'var(--primary-500)',
                            cursor: 'pointer',
                          }}
                        />
                        <span
                          style={{
                            fontSize: '0.82rem',
                            fontWeight: 700,
                            fontFamily: 'var(--font-mono)',
                            color: '#ffffff',
                            width: '40px',
                            textAlign: 'right',
                          }}
                        >
                          {stage.progress}%
                        </span>

                        <button
                          onClick={() => handleUpdateProgress(stage.id, stage.progress - 10)}
                          disabled={stage.progress <= 0}
                          style={{
                            padding: '3px 7px',
                            fontSize: '0.72rem',
                            borderRadius: '4px',
                            border: '1px solid var(--border-subtle)',
                            background: 'rgba(255, 255, 255, 0.04)',
                            color: stage.progress <= 0 ? 'var(--text-dim)' : 'var(--text-secondary)',
                            cursor: stage.progress <= 0 ? 'not-allowed' : 'pointer',
                          }}
                        >
                          -10%
                        </button>
                        <button
                          onClick={() => handleUpdateProgress(stage.id, stage.progress + 10)}
                          disabled={stage.progress >= 100}
                          style={{
                            padding: '3px 7px',
                            fontSize: '0.72rem',
                            borderRadius: '4px',
                            border: '1px solid var(--border-subtle)',
                            background: 'rgba(255, 255, 255, 0.04)',
                            color: stage.progress >= 100 ? 'var(--text-dim)' : 'var(--text-secondary)',
                            cursor: stage.progress >= 100 ? 'not-allowed' : 'pointer',
                          }}
                        >
                          +10%
                        </button>
                      </div>

                      {/* Ask AI Twin Action */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onAskTwin(
                            `Provide a step-by-step tutorial, key concepts, and 3 interview questions for Roadmap Stage ${stage.stageNumber}: "${stage.title}".`
                          );
                        }}
                        className="btn-secondary"
                        style={{ fontSize: '0.78rem', padding: '0.45rem 0.95rem' }}
                      >
                        <Bot size={14} />
                        <span>Study with AI Twin</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
