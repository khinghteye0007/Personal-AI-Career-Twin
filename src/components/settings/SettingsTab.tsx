import React, { useState } from 'react';
import {
  Save,
  CheckCircle2,
} from 'lucide-react';
import { TwinSettings } from '../../types';

interface SettingsTabProps {
  settings: TwinSettings;
  onSaveSettings: (settings: TwinSettings) => void;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({
  settings,
  onSaveSettings,
}) => {
  const [currentSettings, setCurrentSettings] = useState<TwinSettings>(settings);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  const handleSave = () => {
    onSaveSettings(currentSettings);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Header */}
      <div
        className="glass-panel"
        style={{
          padding: '2rem',
          background: 'linear-gradient(135deg, rgba(17, 24, 39, 0.95) 0%, rgba(13, 17, 28, 0.98) 100%)',
          border: '1px solid rgba(99, 102, 241, 0.3)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <span className="badge badge-indigo">AI Persona Tuning</span>
              <span className="badge badge-emerald">Poovarasan M Twin</span>
            </div>
            <h1 style={{ fontSize: '1.85rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
              AI Career Twin Settings & Tuning
            </h1>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
              Configure AI system instructions, default persona behavior, and grounded knowledge base rules.
            </p>
          </div>

          <button
            onClick={handleSave}
            className="btn-primary"
            style={{ fontSize: '0.85rem', padding: '0.6rem 1.25rem' }}
          >
            {savedSuccess ? (
              <>
                <CheckCircle2 size={16} />
                <span>Saved Successfully!</span>
              </>
            ) : (
              <>
                <Save size={16} />
                <span>Save Configuration</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Settings Options Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        {/* System Prompt & Grounding */}
        <div className="glass-panel" style={{ padding: '1.75rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.75rem' }}>
            Custom System Prompt
          </h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Defines the persona voice, technical depth, and boundaries of the AI Career Twin.
          </p>
          <textarea
            value={currentSettings.customSystemPrompt}
            onChange={(e) => setCurrentSettings({ ...currentSettings, customSystemPrompt: e.target.value })}
            rows={5}
            className="glass-input"
            style={{ width: '100%', fontSize: '0.85rem', lineHeight: 1.5, resize: 'vertical' }}
          />
        </div>

        {/* Persona Parameters */}
        <div className="glass-panel" style={{ padding: '1.75rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffffff', marginBottom: '1.25rem' }}>
            Behavior & Response Modes
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.4rem' }}>
                <span style={{ fontWeight: 600, color: '#ffffff' }}>Technical Detail Level</span>
                <span style={{ color: 'var(--cyan-400)', fontFamily: 'var(--font-mono)' }}>
                  {Math.round(currentSettings.creativityLevel * 100)}%
                </span>
              </div>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.05"
                value={currentSettings.creativityLevel}
                onChange={(e) => setCurrentSettings({ ...currentSettings, creativityLevel: parseFloat(e.target.value) })}
                style={{ width: '100%', accentColor: 'var(--cyan-400)' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0', borderTop: '1px solid var(--border-subtle)' }}>
              <div>
                <span style={{ fontSize: '0.88rem', fontWeight: 600, color: '#ffffff' }}>Placement Recruiter Fast-Track</span>
                <p style={{ fontSize: '0.74rem', color: 'var(--text-muted)', margin: '2px 0 0 0' }}>
                  Enable instant compensation bands and interview availability in responses
                </p>
              </div>
              <input
                type="checkbox"
                checked={currentSettings.recruiterModeEnabled}
                onChange={(e) => setCurrentSettings({ ...currentSettings, recruiterModeEnabled: e.target.checked })}
                style={{ width: '18px', height: '18px', accentColor: 'var(--primary-500)' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
