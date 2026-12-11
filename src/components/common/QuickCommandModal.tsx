import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Bot,
  Boxes,
  Cpu,
  BrainCircuit,
  Briefcase,
  ArrowRight,
  Code2,
  Target,
  Map,
} from 'lucide-react';
import { NavigationTab, Project, SkillCategory } from '../../types';

interface QuickCommandModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTab: (tab: NavigationTab) => void;
  onAskTwin: (query: string) => void;
  onOpenRecruiter: () => void;
  projects: Project[];
  skillCategories: SkillCategory[];
}

export const QuickCommandModal: React.FC<QuickCommandModalProps> = ({
  isOpen,
  onClose,
  onSelectTab,
  onAskTwin,
  onOpenRecruiter,
  projects,
  skillCategories,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSearchTerm('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  interface CommandItem {
    id: string;
    category: string;
    title: string;
    subtitle?: string;
    icon: React.ReactNode;
    action: () => void;
  }

  const baseCommands: CommandItem[] = [
    {
      id: 'cmd-chat-hirehub',
      category: 'Ask AI Twin',
      title: 'How is the HireHub Job Portal project architected?',
      subtitle: 'Spring Boot, MySQL, JWT & 40+ REST endpoints',
      icon: <Bot size={16} color="#818cf8" />,
      action: () => {
        onSelectTab('twin');
        onAskTwin('How is the HireHub Job Portal project architected with Spring Boot & MySQL?');
        onClose();
      },
    },
    {
      id: 'cmd-chat-dsa',
      category: 'Ask AI Twin',
      title: 'What DSA topics should I prepare for placements?',
      subtitle: '280+ solved questions strategy & patterns',
      icon: <Code2 size={16} color="var(--cyan-400)" />,
      action: () => {
        onSelectTab('twin');
        onAskTwin('What DSA topics and problems should I prioritize for top tech campus placements?');
        onClose();
      },
    },
    {
      id: 'cmd-chat-comp',
      category: 'Ask AI Twin',
      title: 'What are Poovarasan’s role and compensation expectations?',
      subtitle: 'Java Backend Developer • Tamil Nadu, India',
      icon: <Briefcase size={16} color="var(--emerald-400)" />,
      action: () => {
        onSelectTab('twin');
        onAskTwin('What are your salary expectations and preferred roles for Java Backend Developer?');
        onClose();
      },
    },
    {
      id: 'cmd-recruiter',
      category: 'Recruiter Quick Actions',
      title: 'Open Placement Dossier',
      subtitle: 'Fast-track candidate overview for recruiters',
      icon: <Briefcase size={16} color="var(--cyan-400)" />,
      action: () => {
        onOpenRecruiter();
        onClose();
      },
    },
    {
      id: 'cmd-interview',
      category: 'Navigation',
      title: 'Mock Interview Simulator',
      subtitle: 'Core Java, Spring Boot, MySQL & HR rounds',
      icon: <BrainCircuit size={16} color="#c084fc" />,
      action: () => {
        onSelectTab('interview');
        onClose();
      },
    },
    {
      id: 'cmd-roadmap',
      category: 'Navigation',
      title: 'Learning Roadmap',
      subtitle: 'Step-by-step Java backend journey',
      icon: <Map size={16} color="#a5b4fc" />,
      action: () => {
        onSelectTab('roadmap');
        onClose();
      },
    },
    {
      id: 'cmd-skillgap',
      category: 'Navigation',
      title: 'Skill Gap Analysis',
      subtitle: 'Benchmark vs Java Backend Developer target',
      icon: <Target size={16} color="var(--amber-400)" />,
      action: () => {
        onSelectTab('skill-gap');
        onClose();
      },
    },
  ];

  // Search across projects
  const projectCommands: CommandItem[] = projects.map((p) => ({
    id: `proj-${p.id}`,
    category: 'Projects',
    title: p.title,
    subtitle: p.subtitle,
    icon: <Boxes size={16} color="var(--cyan-400)" />,
    action: () => {
      onSelectTab('projects');
      onClose();
    },
  }));

  // Search across skills
  const skillCommands: CommandItem[] = skillCategories.flatMap((cat) =>
    cat.skills.map((s) => ({
      id: `skill-${s.id}`,
      category: `Skill: ${cat.name}`,
      title: s.name,
      subtitle: s.description,
      icon: <Cpu size={16} color="#818cf8" />,
      action: () => {
        onSelectTab('skills');
        onClose();
      },
    }))
  );

  const allCommands = [...baseCommands, ...projectCommands, ...skillCommands];
  const filteredCommands = allCommands.filter(
    (c) =>
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.subtitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '620px',
          background: 'rgba(12, 16, 26, 0.98)',
          border: '1px solid rgba(99, 102, 241, 0.4)',
          boxShadow: '0 25px 60px -10px rgba(0, 0, 0, 0.9), 0 0 40px rgba(99, 102, 241, 0.2)',
          padding: '1.25rem',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            paddingBottom: '0.85rem',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <Search size={18} color="var(--cyan-400)" />
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search Poovarasan's skills, HireHub project, DSA, interview Q&A..."
            style={{
              width: '100%',
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#ffffff',
              fontSize: '1rem',
              fontFamily: 'inherit',
            }}
          />
          <kbd
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '5px',
              padding: '2px 6px',
              fontSize: '0.7rem',
              color: 'var(--text-secondary)',
            }}
          >
            ESC
          </kbd>
        </div>

        {/* Command Items List */}
        <div
          style={{
            maxHeight: '380px',
            overflowY: 'auto',
            marginTop: '0.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.35rem',
          }}
        >
          {filteredCommands.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              No matching commands or projects found.
            </div>
          ) : (
            filteredCommands.map((cmd, idx) => (
              <div
                key={cmd.id}
                onClick={cmd.action}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.65rem 0.85rem',
                  borderRadius: '8px',
                  background: idx === selectedIndex ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                  border: idx === selectedIndex ? '1px solid rgba(99, 102, 241, 0.3)' : '1px solid transparent',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
                onMouseEnter={() => setSelectedIndex(idx)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ padding: '6px', borderRadius: '6px', background: 'rgba(255, 255, 255, 0.05)' }}>
                    {cmd.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#ffffff' }}>
                      {cmd.title}
                    </div>
                    {cmd.subtitle && (
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                        {cmd.subtitle}
                      </div>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.68rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    {cmd.category}
                  </span>
                  <ArrowRight size={14} color="var(--text-dim)" />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
