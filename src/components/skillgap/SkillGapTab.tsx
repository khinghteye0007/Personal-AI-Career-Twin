import React, { useState } from 'react';
import {
  Sparkles,
  Zap,
  Target,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Building2,
  Bot,
  ArrowRight,
  Search,
  Check,
  Layers,
  Map,
  Info,
  Code2,
  Flame,
} from 'lucide-react';
import { SkillGapItem, NavigationTab } from '../../types';

interface SkillGapTabProps {
  skillGaps: SkillGapItem[];
  onSelectTab: (tab: NavigationTab) => void;
  onAskTwin: (query: string) => void;
  onViewRoadmapStage?: (stageNumber: number) => void;
}

export const SkillGapTab: React.FC<SkillGapTabProps> = ({
  skillGaps,
  onSelectTab,
  onAskTwin,
  onViewRoadmapStage,
}) => {
  const [activeStatusFilter, setActiveStatusFilter] = useState<string>('all');
  const [activePriorityFilter, setActivePriorityFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCompany, setSelectedCompany] = useState<string>('all');

  // Poovarasan M's profile current skills
  const currentSkillsList = ['Java', 'Spring Boot', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'DSA'];

  const masteredCount = skillGaps.filter((s) => s.status === 'Mastered').length;
  const onTrackCount = skillGaps.filter((s) => s.status === 'On Track').length;
  const needsPracticeCount = skillGaps.filter((s) => s.status === 'Needs Practice').length;
  const highPriorityCount = skillGaps.filter((s) => s.priority === 'High').length;

  const averageReadiness = Math.round(
    skillGaps.reduce((acc, curr) => acc + (curr.currentLevel / curr.requiredLevel) * 100, 0) /
      skillGaps.length
  );

  const companyBenchmarks = [
    {
      id: 'zoho',
      name: 'Zoho Corporation',
      role: 'Java Backend Engineer',
      matchRate: 96,
      coreSkills: ['Core Java (OOPs & Collections)', 'MySQL & Complex Joins', 'DSA (Arrays & Recursion)'],
      priorityGaps: ['Low-Level System Design (Parking Lot, LLD)', 'Matrix Traversals'],
      badgeColor: 'badge-emerald',
    },
    {
      id: 'cognizant',
      name: 'Cognizant (CTS)',
      role: 'Associate Software Engineer',
      matchRate: 94,
      coreSkills: ['Spring Boot REST APIs', 'Spring Data JPA', 'MySQL CRUD'],
      priorityGaps: ['Unit Testing with @SpringBootTest', 'JUnit/Mockito'],
      badgeColor: 'badge-cyan',
    },
    {
      id: 'tcs',
      name: 'TCS Digital',
      role: 'SDE - Backend & Cloud',
      matchRate: 93,
      coreSkills: ['Java 17', 'DBMS & Indexing', 'Algorithmic Problem Solving'],
      priorityGaps: ['SQL Query Optimization', '2D Dynamic Programming'],
      badgeColor: 'badge-indigo',
    },
    {
      id: 'freshworks',
      name: 'Freshworks',
      role: 'Junior Backend Engineer',
      matchRate: 91,
      coreSkills: ['Spring Boot', 'REST APIs', 'Spring Security (JWT)'],
      priorityGaps: ['Microservices & Docker Containerization', 'Redis Caching'],
      badgeColor: 'badge-purple',
    },
  ];

  const filteredSkillGaps = skillGaps.filter((item) => {
    // Status filter
    if (activeStatusFilter === 'mastered' && item.status !== 'Mastered') return false;
    if (activeStatusFilter === 'on-track' && item.status !== 'On Track') return false;
    if (activeStatusFilter === 'needs-practice' && item.status !== 'Needs Practice') return false;

    // Priority filter
    if (activePriorityFilter !== 'all' && item.priority.toLowerCase() !== activePriorityFilter.toLowerCase()) {
      return false;
    }

    // Search query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchName = item.skill.toLowerCase().includes(q);
      const matchCategory = item.category.toLowerCase().includes(q);
      const matchTopics = item.recommendedTopics.some((t) => t.toLowerCase().includes(q));
      const matchMissing = item.missingSkills.some((m) => m.toLowerCase().includes(q));
      if (!matchName && !matchCategory && !matchTopics && !matchMissing) return false;
    }

    return true;
  });

  const handleNavigateToRoadmap = (stageNumber?: number) => {
    if (stageNumber && onViewRoadmapStage) {
      onViewRoadmapStage(stageNumber);
    }
    onSelectTab('roadmap');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* 1. Header Banner */}
      <div
        className="glass-panel"
        style={{
          padding: '2.25rem',
          background: 'linear-gradient(135deg, rgba(17, 24, 39, 0.96) 0%, rgba(13, 17, 28, 0.98) 100%)',
          border: '1px solid rgba(245, 158, 11, 0.35)',
          boxShadow: '0 15px 35px -10px rgba(0, 0, 0, 0.6)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1.25rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
              <span className="badge badge-amber">
                <Target size={12} /> AI Skill Gap Analysis
              </span>
              <span className="badge badge-cyan">Target: Java Backend Developer</span>
              <span className="badge badge-emerald">{averageReadiness}% Target Benchmark Alignment</span>
            </div>
            <h1 style={{ fontSize: '2.1rem', fontWeight: 800, color: '#ffffff', margin: 0, letterSpacing: '-0.02em' }}>
              Skill Gap & Target Competency Matrix
            </h1>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', margin: '4px 0 0 0', maxWidth: '760px', lineHeight: 1.55 }}>
              Benchmark analysis of <strong style={{ color: '#ffffff' }}>Poovarasan M</strong> (B.E CSE, Core Stack: Java, Spring Boot, MySQL & DSA) against 12 core Java Backend Developer competencies.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => handleNavigateToRoadmap()}
              className="btn-primary"
              style={{ fontSize: '0.88rem', padding: '0.65rem 1.2rem', boxShadow: '0 4px 15px rgba(99, 102, 241, 0.35)' }}
            >
              <Map size={16} />
              <span>View Learning Roadmap</span>
            </button>
            <button
              onClick={() => onAskTwin('What are my top skill gaps for Java Backend Developer and how should I close them?')}
              className="btn-secondary"
              style={{ fontSize: '0.88rem', padding: '0.65rem 1.1rem' }}
            >
              <Sparkles size={16} color="var(--amber-400)" />
              <span>Ask AI Twin</span>
            </button>
          </div>
        </div>

        {/* Current Skills & Project Association Bar */}
        <div
          style={{
            marginTop: '1.5rem',
            padding: '0.9rem 1.2rem',
            background: 'rgba(15, 23, 42, 0.65)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '12px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)', fontWeight: 700, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Code2 size={14} color="var(--cyan-400)" /> Current Skills:
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {currentSkillsList.map((skill, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: '0.76rem',
                    background: 'rgba(99, 102, 241, 0.12)',
                    border: '1px solid rgba(99, 102, 241, 0.28)',
                    padding: '2px 8px',
                    borderRadius: '6px',
                    color: '#c7d2fe',
                    fontWeight: 600,
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Main Production Project:</span>
            <span
              style={{
                fontSize: '0.76rem',
                color: 'var(--emerald-400)',
                background: 'rgba(16, 185, 129, 0.1)',
                border: '1px solid rgba(16, 185, 129, 0.25)',
                padding: '2px 8px',
                borderRadius: '6px',
                fontWeight: 600,
              }}
            >
              HireHub - Job Portal
            </span>
          </div>
        </div>

        {/* Quick Gap Summary Metrics */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
            gap: '1rem',
            marginTop: '1.25rem',
          }}
        >
          <div
            onClick={() => {
              setActiveStatusFilter(activeStatusFilter === 'mastered' ? 'all' : 'mastered');
            }}
            style={{
              background: activeStatusFilter === 'mastered' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.08)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: '12px',
              padding: '1rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.76rem', color: 'var(--emerald-400)', fontWeight: 700, textTransform: 'uppercase' }}>
                Mastered Skills
              </span>
              <CheckCircle2 size={16} color="var(--emerald-400)" />
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-mono)' }}>
              {masteredCount} of {skillGaps.length}
            </div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Core Java, OOP, MySQL, REST</span>
          </div>

          <div
            onClick={() => {
              setActiveStatusFilter(activeStatusFilter === 'on-track' ? 'all' : 'on-track');
            }}
            style={{
              background: activeStatusFilter === 'on-track' ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.08)',
              border: '1px solid rgba(99, 102, 241, 0.3)',
              borderRadius: '12px',
              padding: '1rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.76rem', color: '#818cf8', fontWeight: 700, textTransform: 'uppercase' }}>
                On Track
              </span>
              <TrendingUp size={16} color="#818cf8" />
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-mono)' }}>
              {onTrackCount} Skills
            </div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>DSA, Exception Handling, Project</span>
          </div>

          <div
            onClick={() => {
              setActiveStatusFilter(activeStatusFilter === 'needs-practice' ? 'all' : 'needs-practice');
            }}
            style={{
              background: activeStatusFilter === 'needs-practice' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.08)',
              border: '1px solid rgba(245, 158, 11, 0.3)',
              borderRadius: '12px',
              padding: '1rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.76rem', color: 'var(--amber-400)', fontWeight: 700, textTransform: 'uppercase' }}>
                Needs Practice
              </span>
              <AlertCircle size={16} color="var(--amber-400)" />
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-mono)' }}>
              {needsPracticeCount} Focus Areas
            </div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>JPA Caching & Mock Interview Prep</span>
          </div>

          <div
            onClick={() => {
              setActivePriorityFilter(activePriorityFilter === 'high' ? 'all' : 'high');
            }}
            style={{
              background: activePriorityFilter === 'high' ? 'rgba(244, 63, 94, 0.18)' : 'rgba(244, 63, 94, 0.08)',
              border: '1px solid rgba(244, 63, 94, 0.28)',
              borderRadius: '12px',
              padding: '1rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.76rem', color: 'var(--rose-400)', fontWeight: 700, textTransform: 'uppercase' }}>
                High Priority
              </span>
              <Flame size={16} color="var(--rose-400)" />
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-mono)' }}>
              {highPriorityCount} Skills
            </div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Crucial for Placement Clearance</span>
          </div>
        </div>

        {/* Disclaimer Note */}
        <div
          style={{
            marginTop: '1.25rem',
            padding: '0.65rem 1rem',
            borderRadius: '8px',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <Info size={14} color="var(--text-muted)" style={{ flexShrink: 0 }} />
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
            <strong>Local Benchmark Assessment:</strong> The proficiency percentages and gaps presented are structured demo self-assessments designed for placement roadmap planning and milestone tracking.
          </span>
        </div>
      </div>

      {/* 2. Target Company Placement Benchmarks */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#ffffff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Building2 size={18} color="var(--cyan-400)" />
              Target Campus & Product Recruiters
            </h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '2px 0 0 0' }}>
              How Poovarasan's skill set aligns with typical technical round expectations.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => setSelectedCompany('all')}
              style={{
                padding: '4px 10px',
                fontSize: '0.75rem',
                borderRadius: '6px',
                border: selectedCompany === 'all' ? '1px solid var(--cyan-400)' : '1px solid var(--border-subtle)',
                background: selectedCompany === 'all' ? 'rgba(6, 182, 212, 0.15)' : 'rgba(15, 23, 42, 0.6)',
                color: selectedCompany === 'all' ? '#ffffff' : 'var(--text-secondary)',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              All Companies
            </button>
            {companyBenchmarks.map((cb) => (
              <button
                key={cb.id}
                onClick={() => setSelectedCompany(cb.id)}
                style={{
                  padding: '4px 10px',
                  fontSize: '0.75rem',
                  borderRadius: '6px',
                  border: selectedCompany === cb.id ? '1px solid var(--cyan-400)' : '1px solid var(--border-subtle)',
                  background: selectedCompany === cb.id ? 'rgba(6, 182, 212, 0.15)' : 'rgba(15, 23, 42, 0.6)',
                  color: selectedCompany === cb.id ? '#ffffff' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                {cb.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1rem',
          }}
        >
          {companyBenchmarks
            .filter((c) => selectedCompany === 'all' || c.id === selectedCompany)
            .map((c) => (
              <div
                key={c.id}
                className="glass-card"
                style={{
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                    <span style={{ fontWeight: 700, color: '#ffffff', fontSize: '0.96rem' }}>
                      {c.name}
                    </span>
                    <span className={`badge ${c.badgeColor}`} style={{ fontSize: '0.68rem' }}>
                      {c.matchRate}% Match
                    </span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--cyan-400)', marginBottom: '0.75rem', fontWeight: 500 }}>
                    {c.role}
                  </div>

                  <div style={{ marginBottom: '0.75rem' }}>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 600, display: 'block', marginBottom: '3px' }}>
                      Key Strengths Matched:
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px' }}>
                      {c.coreSkills.map((sk, skIdx) => (
                        <span
                          key={skIdx}
                          style={{
                            fontSize: '0.68rem',
                            background: 'rgba(16, 185, 129, 0.1)',
                            border: '1px solid rgba(16, 185, 129, 0.25)',
                            padding: '1px 6px',
                            borderRadius: '4px',
                            color: 'var(--emerald-400)',
                          }}
                        >
                          ✓ {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 600, display: 'block', marginBottom: '3px' }}>
                      Focus Gap to Close:
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px' }}>
                      {c.priorityGaps.map((gap, gIdx) => (
                        <span
                          key={gIdx}
                          style={{
                            fontSize: '0.68rem',
                            background: 'rgba(245, 158, 11, 0.1)',
                            border: '1px solid rgba(245, 158, 11, 0.25)',
                            padding: '1px 6px',
                            borderRadius: '4px',
                            color: 'var(--amber-400)',
                          }}
                        >
                          ⚡ {gap}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: '1rem', paddingTop: '0.6rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    onClick={() =>
                      onAskTwin(`How should I prepare specifically to clear the ${c.name} ${c.role} technical and coding rounds?`)
                    }
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: '#818cf8',
                      fontSize: '0.76rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      fontWeight: 600,
                    }}
                  >
                    <Bot size={14} />
                    <span>Prep for {c.name.split(' ')[0]} →</span>
                  </button>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* 3. Filter & Search Controls */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#ffffff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Layers size={18} color="var(--primary-500)" />
              Target Java Backend Skills Matrix ({filteredSkillGaps.length} of {skillGaps.length})
            </h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '2px 0 0 0' }}>
              Detailed breakdown of required skills, missing topics, progress metrics, and direct roadmap actions.
            </p>
          </div>

          {/* Search Input */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', width: '220px' }}>
              <Search
                size={14}
                color="var(--text-dim)"
                style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="text"
                placeholder="Search skills & topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="glass-input"
                style={{ paddingLeft: '30px', paddingRight: '10px', fontSize: '0.82rem', height: '36px' }}
              />
            </div>

            {/* Status Filter */}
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
                onClick={() => setActiveStatusFilter('all')}
                style={{
                  padding: '4px 9px',
                  fontSize: '0.74rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: activeStatusFilter === 'all' ? 'var(--primary-600)' : 'transparent',
                  color: activeStatusFilter === 'all' ? '#ffffff' : 'var(--text-muted)',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                All Status
              </button>
              <button
                onClick={() => setActiveStatusFilter('mastered')}
                style={{
                  padding: '4px 9px',
                  fontSize: '0.74rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: activeStatusFilter === 'mastered' ? 'var(--primary-600)' : 'transparent',
                  color: activeStatusFilter === 'mastered' ? '#ffffff' : 'var(--text-muted)',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                Mastered
              </button>
              <button
                onClick={() => setActiveStatusFilter('on-track')}
                style={{
                  padding: '4px 9px',
                  fontSize: '0.74rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: activeStatusFilter === 'on-track' ? 'var(--primary-600)' : 'transparent',
                  color: activeStatusFilter === 'on-track' ? '#ffffff' : 'var(--text-muted)',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                On Track
              </button>
              <button
                onClick={() => setActiveStatusFilter('needs-practice')}
                style={{
                  padding: '4px 9px',
                  fontSize: '0.74rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: activeStatusFilter === 'needs-practice' ? 'var(--primary-600)' : 'transparent',
                  color: activeStatusFilter === 'needs-practice' ? '#ffffff' : 'var(--text-muted)',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                Needs Practice
              </button>
            </div>

            {/* Priority Filter */}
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
                onClick={() => setActivePriorityFilter('all')}
                style={{
                  padding: '4px 9px',
                  fontSize: '0.74rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: activePriorityFilter === 'all' ? '#334155' : 'transparent',
                  color: activePriorityFilter === 'all' ? '#ffffff' : 'var(--text-muted)',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                All Priority
              </button>
              <button
                onClick={() => setActivePriorityFilter('high')}
                style={{
                  padding: '4px 9px',
                  fontSize: '0.74rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: activePriorityFilter === 'high' ? 'rgba(244, 63, 94, 0.4)' : 'transparent',
                  color: activePriorityFilter === 'high' ? '#fca5a5' : 'var(--text-muted)',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                High
              </button>
              <button
                onClick={() => setActivePriorityFilter('medium')}
                style={{
                  padding: '4px 9px',
                  fontSize: '0.74rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: activePriorityFilter === 'medium' ? 'rgba(245, 158, 11, 0.4)' : 'transparent',
                  color: activePriorityFilter === 'medium' ? '#fde68a' : 'var(--text-muted)',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                Medium
              </button>
              <button
                onClick={() => setActivePriorityFilter('low')}
                style={{
                  padding: '4px 9px',
                  fontSize: '0.74rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: activePriorityFilter === 'low' ? 'rgba(6, 182, 212, 0.4)' : 'transparent',
                  color: activePriorityFilter === 'low' ? '#a5f3fc' : 'var(--text-muted)',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                Low
              </button>
            </div>
          </div>
        </div>

        {/* 4. Detailed Skill Cards Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {filteredSkillGaps.length === 0 ? (
            <div
              className="glass-panel"
              style={{
                padding: '3rem',
                textAlign: 'center',
                color: 'var(--text-secondary)',
              }}
            >
              <AlertCircle size={32} color="var(--text-dim)" style={{ marginBottom: '0.75rem' }} />
              <h3 style={{ color: '#ffffff', marginBottom: '0.25rem' }}>No skills match your filters</h3>
              <p style={{ fontSize: '0.85rem', margin: 0 }}>Try clearing the search query or changing priority / status filters.</p>
              <button
                onClick={() => {
                  setActiveStatusFilter('all');
                  setActivePriorityFilter('all');
                  setSearchQuery('');
                }}
                className="btn-secondary"
                style={{ marginTop: '1rem', fontSize: '0.82rem' }}
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            filteredSkillGaps.map((item) => {
              const isMastered = item.status === 'Mastered';
              const isNeedsPractice = item.status === 'Needs Practice';
              const delta = item.currentLevel - item.requiredLevel;
              const badgeClass = isMastered
                ? 'badge-emerald'
                : isNeedsPractice
                ? 'badge-amber'
                : 'badge-indigo';

              const priorityBadge =
                item.priority === 'High'
                  ? 'badge badge-rose'
                  : item.priority === 'Medium'
                  ? 'badge badge-amber'
                  : 'badge badge-cyan';

              return (
                <div
                  key={item.id}
                  className="glass-card"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                    padding: '1.5rem',
                    border: isNeedsPractice
                      ? '1px solid rgba(245, 158, 11, 0.35)'
                      : isMastered
                      ? '1px solid rgba(16, 185, 129, 0.25)'
                      : '1px solid var(--border-subtle)',
                    background: isNeedsPractice
                      ? 'rgba(23, 20, 15, 0.7)'
                      : 'rgba(15, 23, 42, 0.65)',
                  }}
                >
                  {/* Top Row: Title, Badges, Metrics */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                      <h3 style={{ fontSize: '1.18rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                        {item.skill}
                      </h3>
                      <span className="badge badge-indigo" style={{ fontSize: '0.68rem' }}>
                        {item.category}
                      </span>
                      <span className={`badge ${badgeClass}`} style={{ fontSize: '0.68rem' }}>
                        {item.status}
                      </span>
                      <span className={priorityBadge} style={{ fontSize: '0.68rem' }}>
                        Priority: {item.priority}
                      </span>
                      {item.isCurrentSkill && (
                        <span
                          style={{
                            fontSize: '0.68rem',
                            color: 'var(--emerald-400)',
                            background: 'rgba(16, 185, 129, 0.1)',
                            border: '1px solid rgba(16, 185, 129, 0.25)',
                            padding: '2px 6px',
                            borderRadius: '4px',
                            fontWeight: 600,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '3px',
                          }}
                        >
                          <Check size={11} /> Current Stack
                        </span>
                      )}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', fontSize: '0.85rem' }}>
                      <div>
                        <span style={{ color: 'var(--text-muted)' }}>Target: </span>
                        <span style={{ fontWeight: 700, color: '#ffffff' }}>{item.requiredLevel}%</span>
                      </div>
                      <div>
                        <span style={{ color: 'var(--text-muted)' }}>Current: </span>
                        <span
                          style={{
                            fontWeight: 700,
                            color: isMastered ? 'var(--emerald-400)' : isNeedsPractice ? 'var(--amber-400)' : '#818cf8',
                          }}
                        >
                          {item.currentLevel}%
                        </span>
                      </div>
                      <div>
                        <span
                          style={{
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            fontFamily: 'var(--font-mono)',
                            color: delta >= 0 ? 'var(--emerald-400)' : '#f87171',
                            padding: '2px 6px',
                            borderRadius: '4px',
                            background: delta >= 0 ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.12)',
                          }}
                        >
                          {delta >= 0 ? `+${delta}% Surplus` : `${delta}% Gap`}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Progress Comparison Bar */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-dim)', marginBottom: '4px' }}>
                      <span>Skill Progress (0 - 100%)</span>
                      <span>Target Level: {item.requiredLevel}%</span>
                    </div>
                    <div style={{ position: 'relative', height: '8px', background: 'rgba(255, 255, 255, 0.06)', borderRadius: '9999px', overflow: 'hidden' }}>
                      {/* Target Marker line */}
                      <div
                        style={{
                          position: 'absolute',
                          left: `${item.requiredLevel}%`,
                          top: 0,
                          bottom: 0,
                          width: '2px',
                          background: 'rgba(255, 255, 255, 0.4)',
                          zIndex: 2,
                        }}
                      />
                      {/* Current Progress bar */}
                      <div
                        style={{
                          position: 'absolute',
                          left: 0,
                          top: 0,
                          bottom: 0,
                          width: `${item.currentLevel}%`,
                          background: isMastered
                            ? 'linear-gradient(90deg, #10b981, #34d399)'
                            : isNeedsPractice
                            ? 'linear-gradient(90deg, #f59e0b, #fbbf24)'
                            : 'linear-gradient(90deg, #6366f1, #818cf8)',
                          borderRadius: '9999px',
                        }}
                      />
                    </div>
                  </div>

                  {/* Missing Skills & Recommended Topics Grid */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                      gap: '1rem',
                      background: 'rgba(11, 15, 25, 0.5)',
                      padding: '1rem',
                      borderRadius: '10px',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {/* Missing Skills / Gaps */}
                    <div>
                      <span style={{ fontSize: '0.74rem', color: 'var(--amber-400)', fontWeight: 700, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '6px' }}>
                        <AlertCircle size={13} /> Identified Missing Aspects / Gaps:
                      </span>
                      <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        {item.missingSkills.map((gap, gIdx) => (
                          <li key={gIdx} style={{ marginBottom: '2px' }}>
                            {gap}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Recommended Learning Topics */}
                    <div>
                      <span style={{ fontSize: '0.74rem', color: 'var(--cyan-400)', fontWeight: 700, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '6px' }}>
                        <Zap size={13} /> Recommended Learning Topics:
                      </span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                        {item.recommendedTopics.map((topic, tIdx) => (
                          <span
                            key={tIdx}
                            style={{
                              fontSize: '0.72rem',
                              background: 'rgba(6, 182, 212, 0.1)',
                              border: '1px solid rgba(6, 182, 212, 0.22)',
                              color: '#a5f3fc',
                              padding: '2px 7px',
                              borderRadius: '4px',
                            }}
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Recommendation Note & Action Buttons */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '0.75rem',
                      background: 'rgba(11, 15, 25, 0.6)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: '8px',
                      padding: '0.75rem 1rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1, minWidth: '260px' }}>
                      <Zap size={15} color="var(--cyan-400)" style={{ flexShrink: 0 }} />
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        <strong style={{ color: 'var(--cyan-400)' }}>AI Recommendation: </strong>
                        {item.recommendation}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {item.roadmapStageNumber && (
                        <button
                          onClick={() => handleNavigateToRoadmap(item.roadmapStageNumber)}
                          className="btn-primary"
                          style={{
                            fontSize: '0.78rem',
                            padding: '5px 12px',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          <Map size={13} />
                          <span>View in Roadmap (Stage {item.roadmapStageNumber})</span>
                          <ArrowRight size={13} />
                        </button>
                      )}

                      <button
                        onClick={() =>
                          onAskTwin(
                            `Create a detailed learning schedule and code exercises to master ${item.skill} (${item.recommendedTopics.join(', ')}).`
                          )
                        }
                        className="btn-ghost"
                        style={{
                          fontSize: '0.78rem',
                          padding: '5px 10px',
                          color: '#818cf8',
                          whiteSpace: 'nowrap',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <Bot size={14} />
                        <span>Practice with AI Twin</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
};
