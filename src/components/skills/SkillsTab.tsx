import React, { useState, useEffect } from 'react';
import {
  Cpu,
  Search,
  Code2,
  Server,
  Database,
  Layout,
  Plus,
  Trash2,
  Target,
  Map,
  Bot,
  Info,
  CheckCircle2,
  X,
  Sliders,
} from 'lucide-react';
import { SkillCategory, SkillItem, NavigationTab } from '../../types';

interface SkillsTabProps {
  skillCategories: SkillCategory[];
  onSelectTab: (tab: NavigationTab) => void;
  onAskTwin: (query: string) => void;
  onUpdateSkillCategories?: (updatedCategories: SkillCategory[]) => void;
}

export const SkillsTab: React.FC<SkillsTabProps> = ({
  skillCategories: initialCategories,
  onSelectTab,
  onAskTwin,
  onUpdateSkillCategories,
}) => {
  const [localCategories, setLocalCategories] = useState<SkillCategory[]>(initialCategories);

  // Sync state when parent categories change (e.g. from localStorage)
  useEffect(() => {
    setLocalCategories(initialCategories);
  }, [initialCategories]);

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New Skill Form State
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState('programming');
  const [newSkillLevel, setNewSkillLevel] = useState(60);
  const [newSkillTags, setNewSkillTags] = useState('');
  const [newSkillDescription, setNewSkillDescription] = useState('');
  const [newSkillRecommendation, setNewSkillRecommendation] = useState('');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // 1. Progress Update Handlers
  const handleUpdateLevel = (categoryId: string, skillId: string, newLevel: number) => {
    const clamped = Math.max(0, Math.min(100, newLevel));
    const updated = localCategories.map((cat) => {
      if (cat.id !== categoryId) return cat;
      return {
        ...cat,
        skills: cat.skills.map((skill) =>
          skill.id === skillId ? { ...skill, level: clamped } : skill
        ),
      };
    });

    setLocalCategories(updated);
    if (onUpdateSkillCategories) {
      onUpdateSkillCategories(updated);
    }
  };

  // 2. Remove Skill Handler
  const handleRemoveSkill = (categoryId: string, skillId: string, skillName: string) => {
    const updated = localCategories.map((cat) => {
      if (cat.id !== categoryId) return cat;
      return {
        ...cat,
        skills: cat.skills.filter((skill) => skill.id !== skillId),
      };
    });

    setLocalCategories(updated);
    if (onUpdateSkillCategories) {
      onUpdateSkillCategories(updated);
    }
    showToast(`Removed "${skillName}" from skills`);
  };

  // 3. Add Skill Handler
  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;

    const newSkill: SkillItem = {
      id: `custom-skill-${Date.now()}`,
      name: newSkillName.trim(),
      level: newSkillLevel,
      years: 1,
      category: newSkillCategory,
      tags: newSkillTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      description:
        newSkillDescription.trim() ||
        `Custom skill added by user in the ${newSkillCategory} domain.`,
      recommendation:
        newSkillRecommendation.trim() ||
        'Practice key fundamentals and build mini-projects to reinforce competency.',
      isCustom: true,
    };

    const updated = localCategories.map((cat) => {
      if (cat.id === newSkillCategory) {
        return {
          ...cat,
          skills: [...cat.skills, newSkill],
        };
      }
      return cat;
    });

    setLocalCategories(updated);
    if (onUpdateSkillCategories) {
      onUpdateSkillCategories(updated);
    }

    // Reset Form & Close Modal
    setNewSkillName('');
    setNewSkillTags('');
    setNewSkillDescription('');
    setNewSkillRecommendation('');
    setNewSkillLevel(60);
    setIsAddModalOpen(false);
    showToast(`Added "${newSkill.name}" to ${newSkillCategory} skills!`);
  };

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 size={18} />;
      case 'Server':
        return <Server size={18} />;
      case 'Database':
        return <Database size={18} />;
      case 'Layout':
        return <Layout size={18} />;
      default:
        return <Cpu size={18} />;
    }
  };

  const totalSkillsCount = localCategories.reduce((acc, cat) => acc + cat.skills.length, 0);
  const averageProficiency = Math.round(
    localCategories.reduce(
      (acc, cat) => acc + cat.skills.reduce((sAcc, s) => sAcc + s.level, 0),
      0
    ) / (totalSkillsCount || 1)
  );

  const filteredCategories = localCategories
    .map((cat) => ({
      ...cat,
      skills: cat.skills.filter((skill) => {
        const matchesCategory = selectedCategory === 'all' || cat.id === selectedCategory;
        const matchesSearch =
          searchQuery.trim() === '' ||
          skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          skill.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
          skill.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      }),
    }))
    .filter((cat) => cat.skills.length > 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Toast Feedback */}
      {toastMessage && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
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
          <CheckCircle2 size={18} color="#a5f3fc" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Header Banner */}
      <div
        className="glass-panel"
        style={{
          padding: '2.25rem',
          background: 'linear-gradient(135deg, rgba(17, 24, 39, 0.96) 0%, rgba(13, 17, 28, 0.98) 100%)',
          border: '1px solid rgba(99, 102, 241, 0.35)',
          boxShadow: '0 15px 35px -10px rgba(0, 0, 0, 0.6)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1.25rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
              <span className="badge badge-indigo">
                <Cpu size={12} /> Technical Skills Matrix
              </span>
              <span className="badge badge-emerald">Java Backend Specialization</span>
              <span className="badge badge-cyan">{averageProficiency}% Average Proficiency</span>
            </div>
            <h1 style={{ fontSize: '2.1rem', fontWeight: 800, color: '#ffffff', margin: 0, letterSpacing: '-0.02em' }}>
              Core Technical Skills & Capabilities
            </h1>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', margin: '4px 0 0 0', maxWidth: '760px', lineHeight: 1.55 }}>
              Track, adjust, and customize your proficiency levels across <strong style={{ color: '#ffffff' }}>Programming</strong>, <strong style={{ color: '#ffffff' }}>Backend</strong>, <strong style={{ color: '#ffffff' }}>Database</strong>, <strong style={{ color: '#ffffff' }}>Frontend</strong>, and <strong style={{ color: '#ffffff' }}>DSA</strong>.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="btn-primary"
              style={{ fontSize: '0.88rem', padding: '0.65rem 1.2rem', boxShadow: '0 4px 15px rgba(99, 102, 241, 0.35)' }}
            >
              <Plus size={16} />
              <span>Add Custom Skill</span>
            </button>
            <button
              onClick={() => onSelectTab('skill-gap')}
              className="btn-secondary"
              style={{ fontSize: '0.88rem', padding: '0.65rem 1.1rem' }}
            >
              <Target size={16} color="var(--amber-400)" />
              <span>Compare in Skill Gap</span>
            </button>
          </div>
        </div>

        {/* Quick Cross-Module Integration Bar */}
        <div
          style={{
            marginTop: '1.5rem',
            padding: '0.85rem 1.2rem',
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            <Info size={15} color="var(--cyan-400)" />
            <span>
              <strong>Editable Demo Estimates:</strong> Slide or adjust percentages anytime to simulate your skill growth.
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.65rem' }}>
            <button
              onClick={() => onSelectTab('roadmap')}
              style={{
                background: 'rgba(168, 85, 247, 0.12)',
                border: '1px solid rgba(168, 85, 247, 0.3)',
                borderRadius: '6px',
                padding: '4px 10px',
                color: '#c084fc',
                cursor: 'pointer',
                fontSize: '0.76rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <Map size={13} />
              <span>View in Learning Roadmap →</span>
            </button>
          </div>
        </div>

        {/* Filter & Search Row */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Search Box */}
          <div style={{ position: 'relative', flex: 1, minWidth: '240px', maxWidth: '400px' }}>
            <Search
              size={15}
              color="var(--text-muted)"
              style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              type="text"
              placeholder="Search skills (e.g. Java, Spring Boot, MySQL, DSA)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="glass-input"
              style={{ paddingLeft: '2.2rem', fontSize: '0.84rem', height: '38px' }}
            />
          </div>

          {/* Category Filter Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            <button
              onClick={() => setSelectedCategory('all')}
              style={{
                fontSize: '0.76rem',
                fontWeight: 600,
                padding: '5px 12px',
                borderRadius: '8px',
                border: selectedCategory === 'all' ? '1px solid var(--primary-500)' : '1px solid var(--border-subtle)',
                background: selectedCategory === 'all' ? 'var(--primary-600)' : 'rgba(255, 255, 255, 0.04)',
                color: selectedCategory === 'all' ? '#ffffff' : 'var(--text-secondary)',
                cursor: 'pointer',
              }}
            >
              All Skills ({totalSkillsCount})
            </button>
            {localCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  padding: '5px 12px',
                  borderRadius: '8px',
                  border: selectedCategory === cat.id ? '1px solid var(--cyan-400)' : '1px solid var(--border-subtle)',
                  background: selectedCategory === cat.id ? 'rgba(6, 182, 212, 0.18)' : 'rgba(255, 255, 255, 0.04)',
                  color: selectedCategory === cat.id ? '#ffffff' : 'var(--text-secondary)',
                  cursor: 'pointer',
                }}
              >
                {cat.name.split(' ')[0]} ({cat.skills.length})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Category Groups & Skill Cards */}
      {filteredCategories.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
          <Info size={32} color="var(--text-dim)" style={{ marginBottom: '0.75rem' }} />
          <h3 style={{ color: '#ffffff', marginBottom: '0.25rem' }}>No skills found</h3>
          <p style={{ fontSize: '0.85rem', margin: '0 0 1rem 0' }}>Try a different search term or category filter.</p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="btn-secondary"
            style={{ fontSize: '0.82rem' }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        filteredCategories.map((category) => (
          <div key={category.id} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <div style={{ color: 'var(--cyan-400)' }}>{getCategoryIcon(category.iconName)}</div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                  {category.name}
                </h2>
                <span className="badge badge-indigo" style={{ fontSize: '0.68rem' }}>
                  {category.skills.length} Skills
                </span>
              </div>

              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                {category.description}
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '1.25rem',
              }}
            >
              {category.skills.map((skill) => {
                const isHigh = skill.level >= 70;
                const isMedium = skill.level >= 50 && skill.level < 70;
                const levelColor = isHigh
                  ? 'var(--emerald-400)'
                  : isMedium
                  ? 'var(--cyan-400)'
                  : 'var(--amber-400)';

                const progressGradient = isHigh
                  ? 'linear-gradient(90deg, #10b981, #34d399)'
                  : isMedium
                  ? 'linear-gradient(90deg, #6366f1, #22d3ee)'
                  : 'linear-gradient(90deg, #f59e0b, #fbbf24)';

                return (
                  <div
                    key={skill.id}
                    className="glass-card"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      padding: '1.35rem',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div>
                      {/* Top Row: Title, Percentage, Remove Option */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                        <div style={{ flex: 1, paddingRight: '0.5rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '2px' }}>
                            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                              {skill.name}
                            </h3>
                            {skill.isCustom && (
                              <span className="badge badge-purple" style={{ fontSize: '0.62rem', padding: '1px 5px' }}>
                                Custom
                              </span>
                            )}
                          </div>
                          <span style={{ fontSize: '0.74rem', color: 'var(--text-dim)' }}>
                            Category: {category.name.split(' ')[0]}
                          </span>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span
                            style={{
                              fontSize: '1.15rem',
                              fontFamily: 'var(--font-mono)',
                              fontWeight: 800,
                              color: levelColor,
                            }}
                          >
                            {skill.level}%
                          </span>

                          <button
                            onClick={() => handleRemoveSkill(category.id, skill.id, skill.name)}
                            title="Remove this skill"
                            style={{
                              background: 'transparent',
                              border: 'none',
                              color: 'var(--text-dim)',
                              cursor: 'pointer',
                              padding: '2px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              transition: 'color 0.2s',
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--rose-400)')}
                            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-dim)')}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>

                      {/* Visual Progress Bar */}
                      <div
                        style={{
                          height: '6px',
                          background: 'rgba(255, 255, 255, 0.08)',
                          borderRadius: '9999px',
                          overflow: 'hidden',
                          marginBottom: '0.85rem',
                        }}
                      >
                        <div
                          style={{
                            width: `${skill.level}%`,
                            height: '100%',
                            background: progressGradient,
                            borderRadius: '9999px',
                            transition: 'width 0.25s ease',
                          }}
                        />
                      </div>

                      {/* Interactive Progress Slider & Controls */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                          background: 'rgba(15, 23, 42, 0.65)',
                          padding: '0.45rem 0.75rem',
                          borderRadius: '8px',
                          border: '1px solid var(--border-subtle)',
                          marginBottom: '0.85rem',
                        }}
                      >
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: '3px' }}>
                          <Sliders size={12} /> Adjust:
                        </span>

                        <input
                          type="range"
                          min={0}
                          max={100}
                          step={5}
                          value={skill.level}
                          onChange={(e) => handleUpdateLevel(category.id, skill.id, parseInt(e.target.value, 10))}
                          style={{
                            flex: 1,
                            accentColor: isHigh ? 'var(--emerald-400)' : 'var(--primary-500)',
                            cursor: 'pointer',
                          }}
                        />

                        <div style={{ display: 'flex', gap: '3px' }}>
                          <button
                            onClick={() => handleUpdateLevel(category.id, skill.id, skill.level - 5)}
                            disabled={skill.level <= 0}
                            style={{
                              padding: '1px 6px',
                              fontSize: '0.7rem',
                              borderRadius: '4px',
                              border: '1px solid var(--border-subtle)',
                              background: 'rgba(255, 255, 255, 0.05)',
                              color: skill.level <= 0 ? 'var(--text-dim)' : '#ffffff',
                              cursor: skill.level <= 0 ? 'not-allowed' : 'pointer',
                            }}
                          >
                            -5%
                          </button>
                          <button
                            onClick={() => handleUpdateLevel(category.id, skill.id, skill.level + 5)}
                            disabled={skill.level >= 100}
                            style={{
                              padding: '1px 6px',
                              fontSize: '0.7rem',
                              borderRadius: '4px',
                              border: '1px solid var(--border-subtle)',
                              background: 'rgba(255, 255, 255, 0.05)',
                              color: skill.level >= 100 ? 'var(--text-dim)' : '#ffffff',
                              cursor: skill.level >= 100 ? 'not-allowed' : 'pointer',
                            }}
                          >
                            +5%
                          </button>
                        </div>
                      </div>

                      {/* Description */}
                      <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '0.75rem' }}>
                        {skill.description}
                      </p>

                      {/* Beginner Recommendation Box */}
                      {skill.recommendation && (
                        <div
                          style={{
                            background: 'rgba(6, 182, 212, 0.08)',
                            border: '1px solid rgba(6, 182, 212, 0.2)',
                            borderRadius: '8px',
                            padding: '0.6rem 0.8rem',
                            marginBottom: '0.85rem',
                          }}
                        >
                          <span style={{ fontSize: '0.72rem', color: 'var(--cyan-400)', fontWeight: 700, display: 'block', marginBottom: '2px' }}>
                            💡 Beginner Improvement Tip:
                          </span>
                          <span style={{ fontSize: '0.78rem', color: '#cffafe', lineHeight: 1.45, display: 'block' }}>
                            {skill.recommendation}
                          </span>
                        </div>
                      )}

                      {/* Tags */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.85rem' }}>
                        {skill.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            style={{
                              fontSize: '0.7rem',
                              padding: '2px 7px',
                              borderRadius: '4px',
                              background: 'rgba(99, 102, 241, 0.1)',
                              border: '1px solid rgba(99, 102, 241, 0.2)',
                              color: '#a5b4fc',
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Action Footer */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '0.4rem',
                        paddingTop: '0.65rem',
                        borderTop: '1px solid var(--border-subtle)',
                      }}
                    >
                      {skill.roadmapStageNumber ? (
                        <button
                          onClick={() => onSelectTab('roadmap')}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: '#818cf8',
                            fontSize: '0.74rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '3px',
                            fontWeight: 600,
                          }}
                        >
                          <Map size={12} />
                          <span>Roadmap Stage {skill.roadmapStageNumber} →</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => onSelectTab('skill-gap')}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--cyan-400)',
                            fontSize: '0.74rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '3px',
                            fontWeight: 600,
                          }}
                        >
                          <Target size={12} />
                          <span>Compare Gap →</span>
                        </button>
                      )}

                      <button
                        onClick={() =>
                          onAskTwin(`Give me practice exercises and code examples to master ${skill.name}.`)
                        }
                        className="btn-ghost"
                        style={{ fontSize: '0.74rem', padding: '2px 6px', color: 'var(--text-secondary)' }}
                      >
                        <Bot size={13} />
                        <span>Practice</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))
      )}

      {/* 3. Add Custom Skill Modal */}
      {isAddModalOpen && (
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
          }}
        >
          <div
            className="glass-panel"
            style={{
              width: '100%',
              maxWidth: '550px',
              background: '#0d111c',
              border: '1px solid rgba(99, 102, 241, 0.4)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)',
              padding: '2rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Plus size={20} color="var(--primary-500)" />
                <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                  Add New Technical Skill
                </h2>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddSkill} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  Skill Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Docker, JUnit 5, Redis, Kafka"
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  className="glass-input"
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    Category
                  </label>
                  <select
                    value={newSkillCategory}
                    onChange={(e) => setNewSkillCategory(e.target.value)}
                    className="glass-input"
                    style={{ background: '#111827', color: '#ffffff' }}
                  >
                    {localCategories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    Initial Level: {newSkillLevel}%
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={newSkillLevel}
                    onChange={(e) => setNewSkillLevel(parseInt(e.target.value, 10))}
                    style={{ width: '100%', marginTop: '8px', accentColor: 'var(--primary-500)' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  Tags / Key Concepts (Comma-separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Unit Testing, Mocking, TestContainers"
                  value={newSkillTags}
                  onChange={(e) => setNewSkillTags(e.target.value)}
                  className="glass-input"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  Description
                </label>
                <input
                  type="text"
                  placeholder="Brief summary of your competency or project usage"
                  value={newSkillDescription}
                  onChange={(e) => setNewSkillDescription(e.target.value)}
                  className="glass-input"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  Improvement Recommendation
                </label>
                <input
                  type="text"
                  placeholder="What is your next learning milestone for this skill?"
                  value={newSkillRecommendation}
                  onChange={(e) => setNewSkillRecommendation(e.target.value)}
                  className="glass-input"
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="btn-secondary"
                  style={{ fontSize: '0.84rem' }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary" style={{ fontSize: '0.84rem' }}>
                  <Plus size={14} />
                  <span>Add Skill</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
