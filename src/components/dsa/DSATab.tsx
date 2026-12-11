import React, { useState } from 'react';
import {
  Search,
  Sparkles,
} from 'lucide-react';
import { DSAProblem, NavigationTab } from '../../types';

interface DSATabProps {
  problems: DSAProblem[];
  onSelectTab: (tab: NavigationTab) => void;
  onAskTwin: (query: string) => void;
}

export const DSATab: React.FC<DSATabProps> = ({
  problems,
  onAskTwin,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredProblems = problems.filter((p) => {
    const matchesCategory = selectedCategory === 'all' || p.category.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.keyConcepts.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Header Banner */}
      <div
        className="glass-panel"
        style={{
          padding: '2rem',
          background: 'linear-gradient(135deg, rgba(17, 24, 39, 0.95) 0%, rgba(13, 17, 28, 0.98) 100%)',
          border: '1px solid rgba(6, 182, 212, 0.3)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <span className="badge badge-emerald">280+ Problems Solved</span>
              <span className="badge badge-indigo">18-Day Streak 🔥</span>
            </div>
            <h1 style={{ fontSize: '1.85rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
              Data Structures & Algorithms Tracker
            </h1>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
              Curated placement problem repository across LeetCode, GeeksforGeeks, and HackerRank.
            </p>
          </div>

          <button
            onClick={() => onAskTwin('Explain the optimal Java solution and time complexity for LRU Cache and 0/1 Knapsack.')}
            className="btn-primary"
            style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}
          >
            <Sparkles size={15} />
            <span>Ask Twin for DSA Solutions</span>
          </button>
        </div>

        {/* DSA Stats Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '1rem',
            marginTop: '1.5rem',
          }}
        >
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.25)', borderRadius: '10px', padding: '0.85rem 1rem', textAlign: 'center' }}>
            <span style={{ fontSize: '0.74rem', color: 'var(--emerald-400)', fontWeight: 600 }}>Easy Solved</span>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff' }}>120</div>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>Fundamentals</span>
          </div>

          <div style={{ background: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.25)', borderRadius: '10px', padding: '0.85rem 1rem', textAlign: 'center' }}>
            <span style={{ fontSize: '0.74rem', color: 'var(--amber-400)', fontWeight: 600 }}>Medium Solved</span>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff' }}>135</div>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>Placement Standard</span>
          </div>

          <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.25)', borderRadius: '10px', padding: '0.85rem 1rem', textAlign: 'center' }}>
            <span style={{ fontSize: '0.74rem', color: '#f87171', fontWeight: 600 }}>Hard Solved</span>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff' }}>25</div>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>Advanced DP/Graphs</span>
          </div>

          <div style={{ background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.25)', borderRadius: '10px', padding: '0.85rem 1rem', textAlign: 'center' }}>
            <span style={{ fontSize: '0.74rem', color: '#818cf8', fontWeight: 600 }}>Total Solved</span>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff' }}>280+</div>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>All Platforms</span>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '220px' }}>
          <Search size={15} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            placeholder="Search problem title or concepts (e.g. Sliding Window, BST, DP)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="glass-input"
            style={{ paddingLeft: '2.2rem', fontSize: '0.85rem', padding: '0.5rem 0.75rem 0.5rem 2.2rem' }}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {['all', 'Arrays', 'Sliding Window', 'Linked Lists', 'Trees', 'Dynamic Programming', 'Graphs', 'Binary Search'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                fontSize: '0.78rem',
                fontWeight: 600,
                padding: '5px 12px',
                borderRadius: '8px',
                border: selectedCategory === cat ? '1px solid var(--cyan-400)' : '1px solid var(--border-subtle)',
                background: selectedCategory === cat ? 'rgba(6, 182, 212, 0.15)' : 'rgba(255, 255, 255, 0.04)',
                color: selectedCategory === cat ? '#ffffff' : 'var(--text-secondary)',
                cursor: 'pointer',
              }}
            >
              {cat === 'all' ? 'All Topics' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Problems List Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {filteredProblems.map((prob) => {
          const diffBadge =
            prob.difficulty === 'Easy'
              ? 'badge-emerald'
              : prob.difficulty === 'Medium'
              ? 'badge-amber'
              : 'badge-rose';

          return (
            <div
              key={prob.id}
              className="glass-card"
              style={{
                padding: '1.2rem 1.5rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem',
              }}
            >
              <div style={{ flex: 1, minWidth: '280px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                  <span className={`badge ${diffBadge}`}>{prob.difficulty}</span>
                  <span className="badge badge-indigo">{prob.platform}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{prob.category}</span>
                </div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff', margin: '0 0 0.4rem 0' }}>
                  {prob.title}
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {prob.keyConcepts.map((concept, cIdx) => (
                    <span
                      key={cIdx}
                      style={{
                        fontSize: '0.72rem',
                        fontFamily: 'var(--font-mono)',
                        padding: '2px 7px',
                        borderRadius: '5px',
                        background: 'rgba(255, 255, 255, 0.05)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {concept}
                    </span>
                  ))}
                </div>
              </div>

              {/* Complexities & Action */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ textAlign: 'right', fontSize: '0.82rem' }}>
                  <div style={{ color: 'var(--cyan-400)', fontFamily: 'var(--font-mono)' }}>
                    Time: {prob.timeComplexity}
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>
                    Space: {prob.spaceComplexity}
                  </div>
                </div>

                <button
                  onClick={() => onAskTwin(`Explain optimal Java approach and code for: ${prob.title}`)}
                  className="btn-secondary"
                  style={{ fontSize: '0.8rem', padding: '0.45rem 0.85rem' }}
                >
                  <span>Explain Code</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
