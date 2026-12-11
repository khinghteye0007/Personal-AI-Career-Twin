import React from 'react';
import {
  Sparkles,
} from 'lucide-react';
import { NavigationTab } from '../../types';

interface AnalyticsTabProps {
  onSelectTab: (tab: NavigationTab) => void;
  onAskTwin: (query: string) => void;
}

export const AnalyticsTab: React.FC<AnalyticsTabProps> = ({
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
          border: '1px solid rgba(99, 102, 241, 0.3)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <span className="badge badge-indigo">Telemetry & Velocity</span>
              <span className="badge badge-emerald">Career Growth Index</span>
            </div>
            <h1 style={{ fontSize: '1.85rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
              Career & Placement Analytics
            </h1>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
              Real-time analytics on DSA solve velocity, mock interview performance, and skill mastery milestones.
            </p>
          </div>

          <button
            onClick={() => onAskTwin('Summarize my weekly placement progress and suggest 3 areas to optimize.')}
            className="btn-primary"
            style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}
          >
            <Sparkles size={15} />
            <span>AI Progress Digest</span>
          </button>
        </div>
      </div>

      {/* Analytics KPI Row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.25rem',
        }}
      >
        <div className="glass-card">
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Weekly Coding Hours</span>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#ffffff', marginTop: '0.25rem' }}>26.5 Hrs</div>
          <div style={{ fontSize: '0.74rem', color: 'var(--emerald-400)', marginTop: '0.2rem' }}>+18% from last week</div>
        </div>

        <div className="glass-card">
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 600 }}>DSA Problem Velocity</span>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--cyan-400)', marginTop: '0.25rem' }}>14 / week</div>
          <div style={{ fontSize: '0.74rem', color: 'var(--emerald-400)', marginTop: '0.2rem' }}>Top 15% consistency</div>
        </div>

        <div className="glass-card">
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Mock Technical Score</span>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--emerald-400)', marginTop: '0.25rem' }}>92.5%</div>
          <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Core Java & MySQL verified</div>
        </div>

        <div className="glass-card">
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Placement Match Rate</span>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#818cf8', marginTop: '0.25rem' }}>94%</div>
          <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Java Backend roles</div>
        </div>
      </div>

      {/* Visual Analytics Panels */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {/* Weekly Activity Distribution */}
        <div className="glass-panel" style={{ padding: '1.75rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffffff', marginBottom: '1rem' }}>
            Weekly Learning Hours Breakdown
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {[
              { label: 'Spring Boot & HireHub Project', hours: '10.5 hrs', pct: '40%', color: 'var(--primary-500)' },
              { label: 'DSA Problem Solving (LeetCode)', hours: '8.0 hrs', pct: '30%', color: 'var(--cyan-400)' },
              { label: 'MySQL & Query Optimization', hours: '4.5 hrs', pct: '18%', color: 'var(--emerald-400)' },
              { label: 'Mock Interviews & Core Java', hours: '3.5 hrs', pct: '12%', color: 'var(--amber-400)' },
            ].map((item, idx) => (
              <div key={idx}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '0.3rem' }}>
                  <span style={{ color: 'var(--text-primary)' }}>{item.label}</span>
                  <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{item.hours}</span>
                </div>
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.06)', borderRadius: '9999px', overflow: 'hidden' }}>
                  <div style={{ width: item.pct, height: '100%', background: item.color, borderRadius: '9999px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Competency Readiness Trend */}
        <div className="glass-panel" style={{ padding: '1.75rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffffff', marginBottom: '1rem' }}>
            Placement Readiness Index
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ background: 'rgba(17, 24, 39, 0.6)', padding: '0.85rem 1rem', borderRadius: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600 }}>
                <span>Core Java & OOPs</span>
                <span style={{ color: 'var(--emerald-400)' }}>95% Mastered</span>
              </div>
            </div>
            <div style={{ background: 'rgba(17, 24, 39, 0.6)', padding: '0.85rem 1rem', borderRadius: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600 }}>
                <span>Spring Boot & REST APIs</span>
                <span style={{ color: 'var(--emerald-400)' }}>92% Mastered</span>
              </div>
            </div>
            <div style={{ background: 'rgba(17, 24, 39, 0.6)', padding: '0.85rem 1rem', borderRadius: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600 }}>
                <span>MySQL & Relational DBMS</span>
                <span style={{ color: 'var(--emerald-400)' }}>90% Mastered</span>
              </div>
            </div>
            <div style={{ background: 'rgba(17, 24, 39, 0.6)', padding: '0.85rem 1rem', borderRadius: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600 }}>
                <span>DSA (Arrays, Trees, Graphs, DP)</span>
                <span style={{ color: 'var(--cyan-400)' }}>88% Placement Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
