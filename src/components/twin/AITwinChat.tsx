import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  Trash2,
  Code2,
  User,
  SlidersHorizontal,
  Copy,
  Check,
  ArrowRight,
  Sparkles,
  Zap,
  GraduationCap,
  Layers,
  BookOpen,
  Target,
  Code,
  Calendar,
  Compass,
} from 'lucide-react';
import {
  ChatMessage,
  TwinPersonaMode,
  NavigationTab,
  ChatCitation,
} from '../../types';

interface AITwinChatProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  onClearChat: () => void;
  personaMode: TwinPersonaMode;
  onChangePersonaMode: (mode: TwinPersonaMode) => void;
  onSelectTab: (tab: NavigationTab) => void;
  onSelectProjectById?: (projectId: string) => void;
  isTyping?: boolean;
}

export const AITwinChat: React.FC<AITwinChatProps> = ({
  messages,
  onSendMessage,
  onClearChat,
  personaMode,
  onChangePersonaMode,
  onSelectTab,
  onSelectProjectById,
  isTyping = false,
}) => {
  const [inputText, setInputText] = useState('');
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto scroll to bottom whenever messages change or typing state toggles
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputText.trim() || isTyping) return;
    const query = inputText.trim();
    setInputText('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    onSendMessage(query);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputText(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 140)}px`;
  };

  const suggestedPrompts = [
    {
      label: 'What should I learn next?',
      description: 'Spring Security JWT, Microservices & System Design trajectory',
      icon: <Compass size={18} color="var(--cyan-400)" />,
      query: 'What should I learn next?',
    },
    {
      label: 'Analyze my Java skills',
      description: 'OOPs, Collections, Exception Handling & Streams evaluation',
      icon: <Code size={18} color="#818cf8" />,
      query: 'Analyze my Java skills',
    },
    {
      label: 'How can I improve my DSA?',
      description: 'Arrays → Strings → Linked List → Trees → Graphs & DP guide',
      icon: <Target size={18} color="var(--emerald-400)" />,
      query: 'How can I improve my DSA?',
    },
    {
      label: 'Create my placement preparation plan',
      description: 'Daily routine covering DSA, Java, MySQL & Interview prep',
      icon: <Calendar size={18} color="var(--amber-400)" />,
      query: 'Create my placement preparation plan',
    },
    {
      label: 'What projects should I build?',
      description: 'Enterprise backend & microservices portfolio ideas',
      icon: <Layers size={18} color="#c084fc" />,
      query: 'What projects should I build?',
    },
    {
      label: 'Analyze my career readiness',
      description: '92.5% alignment score breakdown & company match',
      icon: <Zap size={18} color="#f43f5e" />,
      query: 'Analyze my career readiness',
    },
  ];

  const personaModes: { id: TwinPersonaMode; label: string; desc: string; icon: string }[] = [
    { id: 'technical', label: 'Technical Deep-Dive', desc: 'Java, Spring Boot, MySQL & code patterns', icon: '🛠️' },
    { id: 'recruiter', label: 'Placement Recruiter', desc: 'Hiring match, skills & availability', icon: '🎯' },
    { id: 'interviewer', label: 'Mock Interviewer', desc: 'Simulated technical assessment Q&A', icon: '🎙️' },
    { id: 'mentor', label: 'Career Mentor', desc: 'Learning roadmaps & placement strategy', icon: '💡' },
  ];

  const handleCitationClick = (citation: ChatCitation) => {
    if (citation.tabTarget) {
      onSelectTab(citation.tabTarget);
    }
    if (citation.type === 'project' && citation.id && onSelectProjectById) {
      onSelectProjectById(citation.id);
    }
  };

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: 'calc(100vh - var(--navbar-height) - 3.5rem)',
        maxHeight: '940px',
        gap: '1rem',
      }}
    >
      {/* 1. Top Header & Persona Control Bar */}
      <div
        className="glass-panel"
        style={{
          padding: '1.1rem 1.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          border: '1px solid rgba(99, 102, 241, 0.3)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, var(--primary-600), var(--cyan-400))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4)',
              position: 'relative',
            }}
          >
            <Bot size={22} />
            <span
              style={{
                position: 'absolute',
                bottom: '-2px',
                right: '-2px',
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: 'var(--emerald-400)',
                border: '2px solid #0b0f19',
              }}
            />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                Personal AI Career Twin
              </h2>
              <span className="badge badge-indigo" style={{ fontSize: '0.68rem' }}>
                <Sparkles size={11} /> Poovarasan M
              </span>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '2px 0 0 0' }}>
              Java Backend Developer • Spring Boot & MySQL • HireHub Job Portal • 280+ DSA
            </p>
          </div>
        </div>

        {/* Persona Switchers & Clear Action */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span
            style={{
              fontSize: '0.75rem',
              color: 'var(--text-dim)',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <SlidersHorizontal size={13} />
            Persona:
          </span>
          {personaModes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => onChangePersonaMode(mode.id)}
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                padding: '4px 10px',
                borderRadius: '8px',
                border:
                  personaMode === mode.id
                    ? '1px solid var(--cyan-400)'
                    : '1px solid var(--border-subtle)',
                background:
                  personaMode === mode.id
                    ? 'rgba(6, 182, 212, 0.18)'
                    : 'rgba(255, 255, 255, 0.03)',
                color: personaMode === mode.id ? '#ffffff' : 'var(--text-secondary)',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                transition: 'all 0.2s ease',
              }}
              title={mode.desc}
            >
              <span>{mode.icon}</span>
              <span>{mode.label}</span>
            </button>
          ))}

          {messages.length > 0 && (
            <button
              onClick={onClearChat}
              className="btn-ghost"
              style={{
                fontSize: '0.75rem',
                padding: '5px 9px',
                color: 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
              title="Clear conversation and show welcome state"
            >
              <Trash2 size={13} />
              <span>Clear Chat</span>
            </button>
          )}
        </div>
      </div>

      {/* 2. Main Chat Conversation Viewport */}
      <div
        className="glass-panel"
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '1.75rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
          background: 'rgba(10, 13, 22, 0.82)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        {/* WELCOME STATE / EMPTY STATE */}
        {messages.length === 0 ? (
          <div
            style={{
              margin: 'auto',
              maxWidth: '780px',
              width: '100%',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '1.5rem 0',
            }}
          >
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '20px',
                background: 'linear-gradient(135deg, var(--primary-500) 0%, var(--cyan-400) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                marginBottom: '1.25rem',
                boxShadow: '0 8px 30px rgba(99, 102, 241, 0.45)',
              }}
            >
              <Bot size={34} />
            </div>

            <h2
              style={{
                fontSize: '2rem',
                fontWeight: 800,
                color: '#ffffff',
                marginBottom: '0.5rem',
                letterSpacing: '-0.02em',
              }}
            >
              Hi <span className="gradient-text">Poovarasan</span> 👋
            </h2>

            <p
              style={{
                fontSize: '1.02rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
                maxWidth: '620px',
                marginBottom: '1.75rem',
              }}
            >
              I'm your <strong>Personal AI Career Twin</strong>. I can help you improve your skills,
              prepare for placements, plan your learning, and reach your{' '}
              <strong style={{ color: 'var(--cyan-400)' }}>Java Backend Developer</strong> goal.
            </p>

            {/* Candidate Metadata Badges */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '0.6rem',
                marginBottom: '2rem',
              }}
            >
              <span className="badge badge-indigo">
                <GraduationCap size={12} /> B.E Computer Science & Engineering
              </span>
              <span className="badge badge-emerald">
                <Check size={12} /> Java & Spring Boot Specialist
              </span>
              <span className="badge badge-cyan">
                <BookOpen size={12} /> 280+ DSA Problems Solved
              </span>
              <span className="badge badge-purple">
                <Layers size={12} /> HireHub - Job Portal
              </span>
            </div>

            {/* Suggested Prompts Header */}
            <div
              style={{
                fontSize: '0.8rem',
                color: 'var(--text-dim)',
                textTransform: 'uppercase',
                fontWeight: 700,
                letterSpacing: '0.08em',
                marginBottom: '1rem',
              }}
            >
              Suggested Discussion Prompts
            </div>

            {/* Suggested Prompts Cards Grid (6 Prompts) */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '0.85rem',
                width: '100%',
                textAlign: 'left',
              }}
            >
              {suggestedPrompts.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => onSendMessage(item.query)}
                  disabled={isTyping}
                  className="glass-card"
                  style={{
                    padding: '1.1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.45rem',
                    cursor: 'pointer',
                    background: 'rgba(15, 23, 42, 0.65)',
                    border: '1px solid var(--border-subtle)',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.5)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-subtle)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      width: '100%',
                    }}
                  >
                    <div
                      style={{
                        padding: '6px',
                        borderRadius: '8px',
                        background: 'rgba(255, 255, 255, 0.05)',
                      }}
                    >
                      {item.icon}
                    </div>
                    <ArrowRight size={14} color="var(--text-muted)" />
                  </div>

                  <div>
                    <div
                      style={{
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        color: '#ffffff',
                        marginBottom: '2px',
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{
                        fontSize: '0.74rem',
                        color: 'var(--text-muted)',
                        lineHeight: 1.4,
                      }}
                    >
                      {item.description}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* CONVERSATION MESSAGES LIST */
          messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                style={{
                  display: 'flex',
                  flexDirection: isUser ? 'row-reverse' : 'row',
                  gap: '0.85rem',
                  alignItems: 'flex-start',
                  maxWidth: '100%',
                }}
              >
                {/* Avatar */}
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '11px',
                    background: isUser
                      ? 'linear-gradient(135deg, var(--primary-600), #7c3aed)'
                      : 'linear-gradient(135deg, #0284c7, #06b6d4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    flexShrink: 0,
                    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.4)',
                  }}
                >
                  {isUser ? <User size={18} /> : <Bot size={18} />}
                </div>

                {/* Message Bubble */}
                <div
                  style={{
                    maxWidth: '78%',
                    background: isUser
                      ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.3) 0%, rgba(79, 70, 229, 0.4) 100%)'
                      : 'rgba(17, 24, 39, 0.92)',
                    border: isUser
                      ? '1px solid rgba(99, 102, 241, 0.45)'
                      : '1px solid var(--border-subtle)',
                    borderRadius: isUser ? '18px 4px 18px 18px' : '4px 18px 18px 18px',
                    padding: '1.1rem 1.35rem',
                    boxShadow: '0 4px 18px rgba(0, 0, 0, 0.4)',
                  }}
                >
                  {/* Sender Header */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '0.5rem',
                      gap: '1rem',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        color: isUser ? '#c7d2fe' : 'var(--cyan-400)',
                      }}
                    >
                      {isUser ? 'Poovarasan M (You)' : 'Personal AI Career Twin'}
                    </span>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-dim)' }}>
                      {msg.timestamp}
                    </span>
                  </div>

                  {/* Message Text */}
                  <div
                    style={{
                      fontSize: '0.93rem',
                      lineHeight: 1.65,
                      color: 'var(--text-primary)',
                      whiteSpace: 'pre-line',
                    }}
                  >
                    {msg.text}
                  </div>

                  {/* Optional Code Snippet Block */}
                  {msg.codeSnippet && (
                    <div
                      style={{
                        marginTop: '0.9rem',
                        background: 'rgba(5, 7, 14, 0.95)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: '10px',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.4rem 0.85rem',
                          background: 'rgba(255, 255, 255, 0.04)',
                          borderBottom: '1px solid var(--border-subtle)',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <Code2 size={13} color="var(--cyan-400)" />
                          <span
                            style={{
                              fontSize: '0.72rem',
                              color: 'var(--text-muted)',
                              fontFamily: 'var(--font-mono)',
                            }}
                          >
                            {msg.codeSnippet.language}
                          </span>
                        </div>
                        <button
                          onClick={() => handleCopyCode(msg.codeSnippet!.code, msg.id)}
                          className="btn-ghost"
                          style={{ fontSize: '0.7rem', padding: '2px 8px' }}
                        >
                          {copiedCodeId === msg.id ? (
                            <>
                              <Check size={12} color="var(--emerald-400)" />
                              <span style={{ color: 'var(--emerald-400)' }}>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy size={12} />
                              <span>Copy Code</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre
                        style={{
                          margin: 0,
                          padding: '0.85rem',
                          fontSize: '0.82rem',
                          fontFamily: 'var(--font-mono)',
                          color: '#e2e8f0',
                          overflowX: 'auto',
                          lineHeight: 1.5,
                        }}
                      >
                        <code>{msg.codeSnippet.code}</code>
                      </pre>
                    </div>
                  )}

                  {/* Grounded Citation Badges */}
                  {msg.citations && msg.citations.length > 0 && (
                    <div
                      style={{
                        marginTop: '0.9rem',
                        paddingTop: '0.7rem',
                        borderTop: '1px solid var(--border-subtle)',
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '0.45rem',
                        alignItems: 'center',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.7rem',
                          color: 'var(--text-dim)',
                          fontWeight: 600,
                        }}
                      >
                        Grounded References:
                      </span>
                      {msg.citations.map((c, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleCitationClick(c)}
                          style={{
                            fontSize: '0.72rem',
                            padding: '3px 9px',
                            borderRadius: '6px',
                            background: 'rgba(99, 102, 241, 0.12)',
                            border: '1px solid rgba(99, 102, 241, 0.3)',
                            color: '#a5b4fc',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            transition: 'all 0.15s ease',
                          }}
                        >
                          <span>{c.title}</span>
                          <ArrowRight size={11} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}

        {/* Typing Loading Indicator */}
        {isTyping && (
          <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'linear-gradient(135deg, #0284c7, #06b6d4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
              }}
            >
              <Bot size={18} />
            </div>
            <div
              style={{
                background: 'rgba(17, 24, 39, 0.9)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '4px 18px 18px 18px',
                padding: '0.85rem 1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <div
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: 'var(--cyan-400)',
                  animation: 'pulse 1s infinite alternate',
                }}
              />
              <div
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: 'var(--primary-500)',
                  animation: 'pulse 1s infinite alternate 0.2s',
                }}
              />
              <div
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: 'var(--emerald-400)',
                  animation: 'pulse 1s infinite alternate 0.4s',
                }}
              />
              <span
                style={{
                  fontSize: '0.8rem',
                  color: 'var(--text-muted)',
                  marginLeft: '6px',
                  fontWeight: 500,
                }}
              >
                AI Career Twin is thinking...
              </span>
            </div>
          </div>
        )}

        <div ref={chatBottomRef} />
      </div>

      {/* 3. Suggested Prompt Chips Carousel (when conversation is active) */}
      {messages.length > 0 && (
        <div
          style={{
            display: 'flex',
            gap: '0.5rem',
            overflowX: 'auto',
            paddingBottom: '2px',
          }}
        >
          {suggestedPrompts.map((item, idx) => (
            <button
              key={idx}
              onClick={() => onSendMessage(item.query)}
              disabled={isTyping}
              style={{
                padding: '0.45rem 0.85rem',
                borderRadius: '9999px',
                background: 'rgba(17, 24, 39, 0.75)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-secondary)',
                fontSize: '0.76rem',
                fontWeight: 500,
                cursor: isTyping ? 'not-allowed' : 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
              onMouseEnter={(e) => {
                if (!isTyping) {
                  e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.4)';
                  e.currentTarget.style.color = '#ffffff';
                }
              }}
              onMouseLeave={(e) => {
                if (!isTyping) {
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }
              }}
            >
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* 4. Chat Input Bar */}
      <div
        className="glass-panel"
        style={{
          padding: '0.75rem 1rem',
          display: 'flex',
          alignItems: 'flex-end',
          gap: '0.75rem',
          background: 'rgba(13, 17, 28, 0.95)',
          border: '1px solid rgba(99, 102, 241, 0.35)',
          boxShadow: '0 8px 25px rgba(0, 0, 0, 0.5)',
        }}
      >
        <textarea
          ref={textareaRef}
          value={inputText}
          onChange={handleTextareaChange}
          onKeyDown={handleKeyDown}
          placeholder="Ask Poovarasan's AI Twin about Java, Spring Boot, DSA, Placements, or HireHub..."
          rows={1}
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: 'var(--text-primary)',
            fontSize: '0.92rem',
            fontFamily: 'inherit',
            resize: 'none',
            maxHeight: '140px',
            lineHeight: 1.5,
            padding: '4px 0',
          }}
        />

        <button
          onClick={handleSend}
          disabled={!inputText.trim() || isTyping}
          className="btn-primary"
          style={{
            padding: '0.65rem 1.1rem',
            opacity: !inputText.trim() || isTyping ? 0.5 : 1,
            cursor: !inputText.trim() || isTyping ? 'not-allowed' : 'pointer',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            boxShadow: '0 4px 15px rgba(99, 102, 241, 0.35)',
          }}
        >
          <span>Send</span>
          <Send size={15} />
        </button>
      </div>
    </div>
  );
};
