import React, { useState, useEffect, useMemo } from 'react';
import {
  BrainCircuit,
  Search,
  CheckCircle2,
  Bookmark,
  Sparkles,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  BookOpen,
  Target,
  Layers,
  Send,
  HelpCircle,
  Award,
  Check,
  ArrowRight,
  ArrowLeft,
  Copy,
  Zap,
  Bot,
  AlertCircle,
} from 'lucide-react';
import {
  InterviewCategory,
  InterviewDifficulty,
  InterviewQuestion,
  NavigationTab,
  CareerProfile,
} from '../../types';
import { initialInterviewQuestions } from '../../data/interviewQuestions';

interface InterviewTabProps {
  profile?: CareerProfile;
  onSelectTab: (tab: NavigationTab) => void;
  onAskTwin: (query: string) => void;
}

type ViewMode = 'bank' | 'practice' | 'mock' | 'stats';

const CATEGORY_COLORS: Record<InterviewCategory, { text: string; bg: string; border: string }> = {
  'Core Java': { text: '#22d3ee', bg: 'rgba(6, 182, 212, 0.12)', border: 'rgba(6, 182, 212, 0.3)' },
  OOP: { text: '#a78bfa', bg: 'rgba(167, 139, 250, 0.12)', border: 'rgba(167, 139, 250, 0.3)' },
  Collections: { text: '#60a5fa', bg: 'rgba(96, 165, 250, 0.12)', border: 'rgba(96, 165, 250, 0.3)' },
  'Exception Handling': { text: '#fbbf24', bg: 'rgba(251, 191, 36, 0.12)', border: 'rgba(251, 191, 36, 0.3)' },
  DSA: { text: '#34d399', bg: 'rgba(52, 211, 153, 0.12)', border: 'rgba(52, 211, 153, 0.3)' },
  'SQL/MySQL': { text: '#f472b6', bg: 'rgba(244, 114, 182, 0.12)', border: 'rgba(244, 114, 182, 0.3)' },
  'Spring Boot': { text: '#818cf8', bg: 'rgba(129, 140, 248, 0.12)', border: 'rgba(129, 140, 248, 0.3)' },
  'REST APIs': { text: '#38bdf8', bg: 'rgba(56, 189, 248, 0.12)', border: 'rgba(56, 189, 248, 0.3)' },
  'HR Interview': { text: '#fb7185', bg: 'rgba(251, 113, 133, 0.12)', border: 'rgba(251, 113, 133, 0.3)' },
};

const DIFFICULTY_COLORS: Record<InterviewDifficulty, { text: string; bg: string }> = {
  Beginner: { text: '#34d399', bg: 'rgba(16, 185, 129, 0.15)' },
  Intermediate: { text: '#60a5fa', bg: 'rgba(99, 102, 241, 0.15)' },
  Advanced: { text: '#f59e0b', bg: 'rgba(245, 158, 11, 0.15)' },
};

const ALL_CATEGORIES: InterviewCategory[] = [
  'Core Java',
  'OOP',
  'Collections',
  'Exception Handling',
  'DSA',
  'SQL/MySQL',
  'Spring Boot',
  'REST APIs',
  'HR Interview',
];

export const CATEGORY_DISPLAY_NAMES: Record<InterviewCategory, string> = {
  'Core Java': 'Core Java',
  OOP: 'Object-Oriented Programming (OOP)',
  Collections: 'Java Collections',
  'Exception Handling': 'Exception Handling',
  DSA: 'Data Structures and Algorithms (DSA)',
  'SQL/MySQL': 'SQL / MySQL',
  'Spring Boot': 'Spring Boot',
  'REST APIs': 'REST APIs',
  'HR Interview': 'HR Interview',
};

interface MockAnswerRecord {
  questionId: string;
  question: string;
  category: InterviewCategory;
  difficulty: InterviewDifficulty;
  userAnswer: string;
  matchedConcepts: string[];
  missedConcepts: string[];
  modelAnswer: string;
}

export const InterviewTab: React.FC<InterviewTabProps> = ({
  profile: _profile,
  onSelectTab: _onSelectTab,
  onAskTwin,
}) => {
  const [questions] = useState<InterviewQuestion[]>(initialInterviewQuestions);
  const [viewMode, setViewMode] = useState<ViewMode>('bank');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'pending' | 'bookmarked'>('all');

  // LocalStorage Persistence for Completed & Bookmarked question IDs
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('career_twin_interview_completed');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('career_twin_interview_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save to LocalStorage on updates
  useEffect(() => {
    try {
      localStorage.setItem('career_twin_interview_completed', JSON.stringify(completedIds));
    } catch (e) {
      console.warn('Error saving interview completed state:', e);
    }
  }, [completedIds]);

  useEffect(() => {
    try {
      localStorage.setItem('career_twin_interview_bookmarks', JSON.stringify(bookmarkedIds));
    } catch (e) {
      console.warn('Error saving interview bookmarks state:', e);
    }
  }, [bookmarkedIds]);

  // Practice Focus Mode State
  const [practiceIndex, setPracticeIndex] = useState<number>(0);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState<boolean>(false);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [copiedSnippetId, setCopiedSnippetId] = useState<string | null>(null);

  // Mock Interview Mode State
  const [mockRoundIndex, setMockRoundIndex] = useState<number>(0);
  const [mockUserAnswer, setMockUserAnswer] = useState<string>('');
  const [mockSubmitted, setMockSubmitted] = useState<boolean>(false);
  const [mockInterviewEnded, setMockInterviewEnded] = useState<boolean>(false);
  const [mockHistory, setMockHistory] = useState<MockAnswerRecord[]>([]);
  const [mockEvaluation, setMockEvaluation] = useState<{
    matchedConcepts: string[];
    missedConcepts: string[];
    wordCount: number;
  } | null>(null);

  // Toggle Completion
  const toggleCompleted = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Toggle Bookmark
  const toggleBookmark = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Reset Progress
  const handleResetProgress = () => {
    if (window.confirm('Reset all completed questions and practice tracking? Bookmarks will be kept.')) {
      setCompletedIds([]);
    }
  };

  // Filtered Questions
  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      // Category filter
      if (selectedCategory !== 'All') {
        const fullCat = CATEGORY_DISPLAY_NAMES[q.category] || q.category;
        if (q.category !== selectedCategory && fullCat !== selectedCategory) {
          return false;
        }
      }
      // Difficulty filter
      if (selectedDifficulty !== 'All' && q.difficulty !== selectedDifficulty) {
        return false;
      }
      // Status filter
      if (statusFilter === 'completed' && !completedIds.includes(q.id)) {
        return false;
      }
      if (statusFilter === 'pending' && completedIds.includes(q.id)) {
        return false;
      }
      if (statusFilter === 'bookmarked' && !bookmarkedIds.includes(q.id)) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesQuestion = q.question.toLowerCase().includes(query);
        const matchesAnswer = q.shortAnswer.toLowerCase().includes(query) || q.detailedAnswer.toLowerCase().includes(query);
        const matchesConcepts = q.keyConcepts.some((c) => c.toLowerCase().includes(query));
        const matchesCategory = q.category.toLowerCase().includes(query) || (CATEGORY_DISPLAY_NAMES[q.category] || '').toLowerCase().includes(query);
        if (!matchesQuestion && !matchesAnswer && !matchesConcepts && !matchesCategory) {
          return false;
        }
      }
      return true;
    });
  }, [questions, selectedCategory, selectedDifficulty, statusFilter, searchQuery, completedIds, bookmarkedIds]);

  // Current question for focus practice
  const currentPracticeQuestion = filteredQuestions[practiceIndex] || filteredQuestions[0] || questions[0];

  // Current question for mock interview
  const currentMockQuestion = filteredQuestions[mockRoundIndex] || filteredQuestions[0] || questions[0];

  // Mock Answer Submission Handler
  const handleMockSubmit = () => {
    if (!mockUserAnswer.trim()) return;

    const lowerAns = mockUserAnswer.toLowerCase();
    const matched: string[] = [];
    const missed: string[] = [];

    currentMockQuestion.keyConcepts.forEach((concept) => {
      if (lowerAns.includes(concept.toLowerCase())) {
        matched.push(concept);
      } else {
        missed.push(concept);
      }
    });

    const words = mockUserAnswer.trim().split(/\s+/).filter(Boolean).length;
    const evaluation = {
      matchedConcepts: matched,
      missedConcepts: missed,
      wordCount: words,
    };
    setMockEvaluation(evaluation);
    setMockSubmitted(true);

    // Record in Mock Session History
    const record: MockAnswerRecord = {
      questionId: currentMockQuestion.id,
      question: currentMockQuestion.question,
      category: currentMockQuestion.category,
      difficulty: currentMockQuestion.difficulty,
      userAnswer: mockUserAnswer,
      matchedConcepts: matched,
      missedConcepts: missed,
      modelAnswer: currentMockQuestion.detailedAnswer,
    };

    setMockHistory((prev) => {
      const filtered = prev.filter((item) => item.questionId !== currentMockQuestion.id);
      return [...filtered, record];
    });

    // Automatically mark question as completed if substantial answer given
    if (!completedIds.includes(currentMockQuestion.id) && words >= 10) {
      setCompletedIds((prev) => [...prev, currentMockQuestion.id]);
    }
  };

  const handleNextMock = () => {
    setMockUserAnswer('');
    setMockSubmitted(false);
    setMockEvaluation(null);
    if (mockRoundIndex < filteredQuestions.length - 1) {
      setMockRoundIndex((prev) => prev + 1);
    } else {
      setMockInterviewEnded(true);
    }
  };

  const handleEndMockInterview = () => {
    setMockInterviewEnded(true);
  };

  const handleRestartMockInterview = () => {
    setMockRoundIndex(0);
    setMockUserAnswer('');
    setMockSubmitted(false);
    setMockEvaluation(null);
    setMockInterviewEnded(false);
    setMockHistory([]);
  };

  // Copy Code Snippet
  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedSnippetId(id);
    setTimeout(() => setCopiedSnippetId(null), 2000);
  };

  // Statistics calculation
  const totalQuestions = questions.length;
  const totalCompleted = completedIds.length;
  const totalBookmarked = bookmarkedIds.length;
  const overallPercentage = totalQuestions > 0 ? Math.round((totalCompleted / totalQuestions) * 100) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* =========================================================================
          1. Header Banner
          ========================================================================= */}
      <div
        className="glass-panel"
        style={{
          padding: '2rem 2.25rem',
          background: 'linear-gradient(135deg, rgba(17, 24, 39, 0.96) 0%, rgba(13, 17, 28, 0.98) 100%)',
          border: '1px solid rgba(99, 102, 241, 0.35)',
          boxShadow: '0 15px 35px -10px rgba(0, 0, 0, 0.6)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1.25rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
              <span className="badge badge-emerald">
                <CheckCircle2 size={12} /> {overallPercentage}% Complete
              </span>
              <span className="badge badge-indigo">Java Backend Developer</span>
              <span className="badge badge-cyan">{totalQuestions} Placement Q&A</span>
            </div>
            <h1 style={{ fontSize: '2.1rem', fontWeight: 800, color: '#ffffff', margin: 0, letterSpacing: '-0.02em' }}>
              Java Backend Interview Preparation
            </h1>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', margin: '4px 0 0 0', maxWidth: '780px', lineHeight: 1.55 }}>
              Master Core Java, OOP, Collections, Exception Handling, DSA, MySQL, Spring Boot, REST APIs, and HR interview questions for top tech campus placements.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => {
                setViewMode('mock');
                setMockSubmitted(false);
                setMockEvaluation(null);
                setMockUserAnswer('');
              }}
              className="btn-primary"
              style={{
                fontSize: '0.84rem',
                padding: '0.55rem 1.25rem',
                background: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
                fontWeight: 700,
              }}
            >
              <BrainCircuit size={15} />
              <span>Start Mock Interview</span>
            </button>
            <button
              onClick={() => onAskTwin('Simulate a technical placement interview for Java Backend Developer role. Ask me 3 questions on Spring Boot and MySQL.')}
              className="btn-secondary"
              style={{ fontSize: '0.84rem', padding: '0.55rem 1rem' }}
            >
              <Sparkles size={15} color="var(--cyan-400)" />
              <span>Ask AI Twin</span>
            </button>
          </div>
        </div>

        {/* View Mode Navigation Tabs */}
        <div
          style={{
            marginTop: '1.5rem',
            paddingTop: '1.25rem',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              background: 'rgba(15, 23, 42, 0.8)',
              padding: '3px',
              borderRadius: '10px',
              border: '1px solid var(--border-subtle)',
              flexWrap: 'wrap',
              gap: '2px',
            }}
          >
            <button
              onClick={() => setViewMode('bank')}
              style={{
                padding: '6px 14px',
                fontSize: '0.8rem',
                borderRadius: '8px',
                border: 'none',
                background: viewMode === 'bank' ? 'var(--primary-600)' : 'transparent',
                color: viewMode === 'bank' ? '#ffffff' : 'var(--text-muted)',
                cursor: 'pointer',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <BookOpen size={14} />
              <span>Question Bank ({filteredQuestions.length})</span>
            </button>

            <button
              onClick={() => {
                setViewMode('practice');
                setIsAnswerRevealed(false);
              }}
              style={{
                padding: '6px 14px',
                fontSize: '0.8rem',
                borderRadius: '8px',
                border: 'none',
                background: viewMode === 'practice' ? 'var(--primary-600)' : 'transparent',
                color: viewMode === 'practice' ? '#ffffff' : 'var(--text-muted)',
                cursor: 'pointer',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Target size={14} />
              <span>Focus Practice</span>
            </button>

            <button
              onClick={() => {
                setViewMode('mock');
                setMockSubmitted(false);
                setMockEvaluation(null);
                setMockUserAnswer('');
              }}
              style={{
                padding: '6px 14px',
                fontSize: '0.8rem',
                borderRadius: '8px',
                border: 'none',
                background: viewMode === 'mock' ? 'var(--primary-600)' : 'transparent',
                color: viewMode === 'mock' ? '#ffffff' : 'var(--text-muted)',
                cursor: 'pointer',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <BrainCircuit size={14} />
              <span>Mock Interview Mode</span>
            </button>

            <button
              onClick={() => setViewMode('stats')}
              style={{
                padding: '6px 14px',
                fontSize: '0.8rem',
                borderRadius: '8px',
                border: 'none',
                background: viewMode === 'stats' ? 'var(--primary-600)' : 'transparent',
                color: viewMode === 'stats' ? '#ffffff' : 'var(--text-muted)',
                cursor: 'pointer',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Award size={14} />
              <span>Category Progress</span>
            </button>
          </div>

          <button
            onClick={handleResetProgress}
            className="btn-ghost"
            style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}
            title="Reset question completion progress"
          >
            <RotateCcw size={13} />
            <span>Reset Completion</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          2. Progress Overview Cards
          ========================================================================= */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem',
        }}
      >
        <div
          className="glass-panel"
          style={{
            padding: '1.25rem',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            background: 'rgba(16, 185, 129, 0.06)',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <div
            style={{
              width: '45px',
              height: '45px',
              borderRadius: '12px',
              background: 'rgba(16, 185, 129, 0.2)',
              color: 'var(--emerald-400)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
            }}
          >
            <CheckCircle2 size={22} />
          </div>
          <div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-mono)' }}>
              {totalCompleted} / {totalQuestions}
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Questions Completed ({overallPercentage}%)
            </div>
          </div>
        </div>

        <div
          className="glass-panel"
          style={{
            padding: '1.25rem',
            border: '1px solid rgba(251, 191, 36, 0.3)',
            background: 'rgba(251, 191, 36, 0.06)',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <div
            style={{
              width: '45px',
              height: '45px',
              borderRadius: '12px',
              background: 'rgba(251, 191, 36, 0.2)',
              color: 'var(--amber-400)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Bookmark size={20} />
          </div>
          <div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-mono)' }}>
              {totalBookmarked}
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Bookmarked for Revision
            </div>
          </div>
        </div>

        <div
          className="glass-panel"
          style={{
            padding: '1.25rem',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            background: 'rgba(99, 102, 241, 0.06)',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <div
            style={{
              width: '45px',
              height: '45px',
              borderRadius: '12px',
              background: 'rgba(99, 102, 241, 0.2)',
              color: '#818cf8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Layers size={20} />
          </div>
          <div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-mono)' }}>
              9 Categories
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Java, Spring, MySQL, DSA, HR
            </div>
          </div>
        </div>

        <div
          className="glass-panel"
          style={{
            padding: '1.25rem',
            border: '1px solid rgba(6, 182, 212, 0.3)',
            background: 'rgba(6, 182, 212, 0.06)',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <div
            style={{
              width: '45px',
              height: '45px',
              borderRadius: '12px',
              background: 'rgba(6, 182, 212, 0.2)',
              color: 'var(--cyan-400)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Zap size={20} />
          </div>
          <div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-mono)' }}>
              Active
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Placement Readiness Practice
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          3. Search & Filter Bar (Shown in Bank & Practice views)
          ========================================================================= */}
      {(viewMode === 'bank' || viewMode === 'practice') && (
        <div
          className="glass-panel"
          style={{
            padding: '1.25rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          {/* Search Input & Status Tabs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ position: 'relative', flex: '1 1 300px' }}>
              <Search
                size={16}
                style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
              />
              <input
                type="text"
                className="input-field"
                style={{ paddingLeft: '2.4rem' }}
                placeholder="Search Java concepts, algorithms, SQL joins, Spring Boot..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Status Filter buttons */}
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => setStatusFilter('all')}
                style={{
                  padding: '5px 12px',
                  borderRadius: '6px',
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer',
                  background: statusFilter === 'all' ? 'var(--primary-600)' : 'rgba(255, 255, 255, 0.05)',
                  color: statusFilter === 'all' ? '#ffffff' : 'var(--text-muted)',
                }}
              >
                All
              </button>
              <button
                onClick={() => setStatusFilter('completed')}
                style={{
                  padding: '5px 12px',
                  borderRadius: '6px',
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer',
                  background: statusFilter === 'completed' ? 'var(--emerald-500)' : 'rgba(255, 255, 255, 0.05)',
                  color: statusFilter === 'completed' ? '#ffffff' : 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <CheckCircle2 size={12} />
                <span>Completed ({completedIds.length})</span>
              </button>
              <button
                onClick={() => setStatusFilter('bookmarked')}
                style={{
                  padding: '5px 12px',
                  borderRadius: '6px',
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer',
                  background: statusFilter === 'bookmarked' ? 'var(--amber-400)' : 'rgba(255, 255, 255, 0.05)',
                  color: statusFilter === 'bookmarked' ? '#111827' : 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <Bookmark size={12} />
                <span>Bookmarked ({bookmarkedIds.length})</span>
              </button>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: '0.76rem', color: 'var(--text-dim)', fontWeight: 600, marginRight: '4px' }}>
              Category:
            </span>
            <button
              onClick={() => setSelectedCategory('All')}
              style={{
                padding: '4px 10px',
                borderRadius: '9999px',
                fontSize: '0.74rem',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                background: selectedCategory === 'All' ? '#ffffff' : 'rgba(255, 255, 255, 0.05)',
                color: selectedCategory === 'All' ? '#111827' : 'var(--text-muted)',
              }}
            >
              All ({questions.length})
            </button>
            {ALL_CATEGORIES.map((cat) => {
              const count = questions.filter((q) => q.category === cat).length;
              const isSelected = selectedCategory === cat;
              const col = CATEGORY_COLORS[cat];
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '9999px',
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    border: isSelected ? `1px solid ${col.text}` : '1px solid transparent',
                    cursor: 'pointer',
                    background: isSelected ? col.bg : 'rgba(255, 255, 255, 0.04)',
                    color: isSelected ? col.text : 'var(--text-muted)',
                  }}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          {/* Difficulty Filter Pills */}
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: '0.76rem', color: 'var(--text-dim)', fontWeight: 600, marginRight: '4px' }}>
              Difficulty:
            </span>
            {['All', 'Beginner', 'Intermediate', 'Advanced'].map((diff) => {
              const isSelected = selectedDifficulty === diff;
              return (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(diff)}
                  style={{
                    padding: '3px 9px',
                    borderRadius: '6px',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    border: 'none',
                    cursor: 'pointer',
                    background: isSelected ? 'rgba(99, 102, 241, 0.3)' : 'rgba(255, 255, 255, 0.03)',
                    color: isSelected ? '#a5b4fc' : 'var(--text-dim)',
                  }}
                >
                  {diff}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* =========================================================================
          4. VIEW MODE: QUESTION BANK (List & Expand)
          ========================================================================= */}
      {viewMode === 'bank' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              Showing {filteredQuestions.length} of {totalQuestions} Interview Questions
            </span>
          </div>

          {filteredQuestions.length === 0 ? (
            <div
              className="glass-panel"
              style={{
                padding: '3rem 2rem',
                textAlign: 'center',
                color: 'var(--text-muted)',
              }}
            >
              <HelpCircle size={36} style={{ margin: '0 auto 0.75rem auto', color: 'var(--text-dim)' }} />
              <h3 style={{ fontSize: '1.1rem', color: '#ffffff', margin: 0 }}>No questions found</h3>
              <p style={{ fontSize: '0.84rem', margin: '4px 0 1rem 0' }}>
                Try adjusting your search query, difficulty filters, or category selection.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                  setSelectedDifficulty('All');
                  setStatusFilter('all');
                }}
                className="btn-secondary"
                style={{ fontSize: '0.8rem', padding: '0.4rem 1rem' }}
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {filteredQuestions.map((q, idx) => {
                const isCompleted = completedIds.includes(q.id);
                const isBookmarked = bookmarkedIds.includes(q.id);
                const isExpanded = expandedCardId === q.id;
                const catColor = CATEGORY_COLORS[q.category] || { text: '#fff', bg: 'rgba(255,255,255,0.1)', border: 'transparent' };
                const diffColor = DIFFICULTY_COLORS[q.difficulty] || { text: '#fff', bg: 'rgba(255,255,255,0.1)' };

                return (
                  <div
                    key={q.id}
                    className="glass-card"
                    style={{
                      padding: '1.35rem 1.5rem',
                      borderColor: isCompleted ? 'rgba(16, 185, 129, 0.35)' : 'var(--border-subtle)',
                      background: isCompleted ? 'rgba(16, 185, 129, 0.04)' : 'rgba(17, 24, 39, 0.7)',
                    }}
                  >
                    {/* Top Row: Category, Difficulty, Checkbox, Bookmark */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.65rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <span
                          style={{
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            padding: '2px 8px',
                            borderRadius: '6px',
                            background: catColor.bg,
                            color: catColor.text,
                            border: `1px solid ${catColor.border}`,
                          }}
                        >
                          {q.category}
                        </span>
                        <span
                          style={{
                            fontSize: '0.72rem',
                            fontWeight: 600,
                            padding: '2px 7px',
                            borderRadius: '6px',
                            background: diffColor.bg,
                            color: diffColor.text,
                          }}
                        >
                          {q.difficulty}
                        </span>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <button
                          onClick={(e) => toggleBookmark(q.id, e)}
                          className="btn-ghost"
                          style={{ padding: '4px', color: isBookmarked ? 'var(--amber-400)' : 'var(--text-dim)' }}
                          title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Question'}
                        >
                          <Bookmark size={15} fill={isBookmarked ? 'var(--amber-400)' : 'none'} />
                        </button>
                        <button
                          onClick={(e) => toggleCompleted(q.id, e)}
                          className="btn-ghost"
                          style={{
                            padding: '4px 8px',
                            fontSize: '0.75rem',
                            color: isCompleted ? 'var(--emerald-400)' : 'var(--text-muted)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                          }}
                          title={isCompleted ? 'Mark as Incomplete' : 'Mark as Completed'}
                        >
                          <CheckCircle2 size={15} color={isCompleted ? 'var(--emerald-400)' : 'var(--text-muted)'} />
                          <span>{isCompleted ? 'Completed' : 'Mark Done'}</span>
                        </button>
                      </div>
                    </div>

                    {/* Question Title */}
                    <h3
                      onClick={() => setExpandedCardId(isExpanded ? null : q.id)}
                      style={{
                        fontSize: '1.02rem',
                        fontWeight: 700,
                        color: '#ffffff',
                        margin: '0 0 0.4rem 0',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                      }}
                    >
                      <span>
                        <span style={{ color: 'var(--text-dim)', marginRight: '6px', fontSize: '0.9rem' }}>
                          #{idx + 1}.
                        </span>
                        {q.question}
                      </span>
                      {isExpanded ? <ChevronUp size={18} color="var(--text-muted)" /> : <ChevronDown size={18} color="var(--text-muted)" />}
                    </h3>

                    {/* Short Answer Preview */}
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
                      {q.shortAnswer}
                    </p>

                    {/* Key Concepts Pills */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.65rem' }}>
                      {q.keyConcepts.map((concept, cIdx) => (
                        <span
                          key={cIdx}
                          style={{
                            fontSize: '0.68rem',
                            padding: '1px 6px',
                            borderRadius: '4px',
                            background: 'rgba(255, 255, 255, 0.04)',
                            color: 'var(--text-muted)',
                            fontFamily: 'var(--font-mono)',
                          }}
                        >
                          #{concept}
                        </span>
                      ))}
                    </div>

                    {/* Expanded Details View */}
                    {isExpanded && (
                      <div
                        style={{
                          marginTop: '1.25rem',
                          paddingTop: '1.25rem',
                          borderTop: '1px solid var(--border-subtle)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '1rem',
                        }}
                      >
                        {/* Detailed Answer */}
                        <div>
                          <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--cyan-400)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem' }}>
                            Model Explanation:
                          </h4>
                          <div
                            style={{
                              fontSize: '0.88rem',
                              lineHeight: 1.65,
                              color: 'var(--text-primary)',
                              whiteSpace: 'pre-line',
                            }}
                          >
                            {q.detailedAnswer}
                          </div>
                        </div>

                        {/* Code Snippet (if available) */}
                        {q.codeSnippet && (
                          <div style={{ background: '#07090e', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                              <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
                                {q.codeSnippet.language.toUpperCase()}
                              </span>
                              <button
                                onClick={() => handleCopyCode(q.id, q.codeSnippet!.code)}
                                className="btn-ghost"
                                style={{ fontSize: '0.72rem', padding: '2px 6px' }}
                              >
                                {copiedSnippetId === q.id ? <Check size={11} color="var(--emerald-400)" /> : <Copy size={11} />}
                                <span>{copiedSnippetId === q.id ? 'Copied' : 'Copy'}</span>
                              </button>
                            </div>
                            <pre style={{ margin: 0, fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: '#a5f3fc', lineHeight: 1.5, overflowX: 'auto' }}>
                              {q.codeSnippet.code}
                            </pre>
                          </div>
                        )}

                        {/* Common Mistakes to Avoid */}
                        {q.commonMistakes && q.commonMistakes.length > 0 && (
                          <div style={{ background: 'rgba(239, 68, 68, 0.06)', padding: '0.85rem 1rem', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.25)' }}>
                            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#f87171', display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '4px' }}>
                              <AlertCircle size={14} />
                              <span>Common Pitfalls to Avoid in Interviews:</span>
                            </div>
                            <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                              {q.commonMistakes.map((mistake, mIdx) => (
                                <li key={mIdx}>{mistake}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Quick AI Twin Action */}
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                          <button
                            onClick={() => onAskTwin(`Ask me a follow-up interview question based on: "${q.question}"`)}
                            className="btn-secondary"
                            style={{ fontSize: '0.76rem', padding: '4px 10px', color: 'var(--cyan-400)' }}
                          >
                            <Sparkles size={13} />
                            <span>Simulate Follow-Up with AI Twin</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* =========================================================================
          5. VIEW MODE: FOCUS PRACTICE MODE (One Question at a Time)
          ========================================================================= */}
      {viewMode === 'practice' && currentPracticeQuestion && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '860px', margin: '0 auto', width: '100%' }}>
          {/* Card Container */}
          <div
            className="glass-panel"
            style={{
              padding: '2.5rem',
              background: 'rgba(13, 17, 28, 0.98)',
              border: '1px solid rgba(99, 102, 241, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
            }}
          >
            {/* Top Bar: Progress Index, Next/Prev, Bookmark */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    padding: '3px 9px',
                    borderRadius: '6px',
                    background: CATEGORY_COLORS[currentPracticeQuestion.category]?.bg,
                    color: CATEGORY_COLORS[currentPracticeQuestion.category]?.text,
                    border: `1px solid ${CATEGORY_COLORS[currentPracticeQuestion.category]?.border}`,
                  }}
                >
                  {currentPracticeQuestion.category}
                </span>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    padding: '3px 8px',
                    borderRadius: '6px',
                    background: DIFFICULTY_COLORS[currentPracticeQuestion.difficulty]?.bg,
                    color: DIFFICULTY_COLORS[currentPracticeQuestion.difficulty]?.text,
                  }}
                >
                  {currentPracticeQuestion.difficulty}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  Question {practiceIndex + 1} of {filteredQuestions.length}
                </span>
                <button
                  onClick={() => toggleBookmark(currentPracticeQuestion.id)}
                  className="btn-ghost"
                  style={{ padding: '4px', color: bookmarkedIds.includes(currentPracticeQuestion.id) ? 'var(--amber-400)' : 'var(--text-dim)' }}
                  title="Bookmark"
                >
                  <Bookmark size={17} fill={bookmarkedIds.includes(currentPracticeQuestion.id) ? 'var(--amber-400)' : 'none'} />
                </button>
              </div>
            </div>

            {/* Question Statement */}
            <div
              style={{
                background: 'rgba(99, 102, 241, 0.08)',
                padding: '1.5rem',
                borderRadius: '12px',
                border: '1px solid rgba(99, 102, 241, 0.25)',
              }}
            >
              <span style={{ fontSize: '0.75rem', color: '#a5b4fc', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Technical Interview Question:
              </span>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.4, margin: '8px 0 0 0' }}>
                {currentPracticeQuestion.question}
              </h2>
            </div>

            {/* Reveal Answer Toggle */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
              <button
                onClick={() => setIsAnswerRevealed(!isAnswerRevealed)}
                className="btn-primary"
                style={{
                  fontSize: '0.88rem',
                  padding: '0.6rem 1.75rem',
                  background: isAnswerRevealed ? 'rgba(255, 255, 255, 0.08)' : 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
                  color: isAnswerRevealed ? 'var(--cyan-400)' : '#ffffff',
                }}
              >
                {isAnswerRevealed ? 'Hide Model Answer' : 'Reveal Model Answer & Key Concepts'}
              </button>

              <button
                onClick={() => toggleCompleted(currentPracticeQuestion.id)}
                className={completedIds.includes(currentPracticeQuestion.id) ? 'btn-secondary' : 'btn-ghost'}
                style={{
                  fontSize: '0.85rem',
                  padding: '0.6rem 1.25rem',
                  color: completedIds.includes(currentPracticeQuestion.id) ? 'var(--emerald-400)' : 'var(--text-muted)',
                }}
              >
                <CheckCircle2 size={16} />
                <span>{completedIds.includes(currentPracticeQuestion.id) ? 'Marked as Completed' : 'Mark Completed'}</span>
              </button>
            </div>

            {/* Revealed Answer Box */}
            {isAnswerRevealed && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.25rem',
                  animation: 'fadeIn 0.2s ease',
                  borderTop: '1px solid var(--border-subtle)',
                  paddingTop: '1.5rem',
                }}
              >
                <div>
                  <h4 style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--emerald-400)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem' }}>
                    Core Key Point:
                  </h4>
                  <p style={{ fontSize: '0.94rem', color: '#ffffff', fontWeight: 600, lineHeight: 1.5, margin: 0 }}>
                    {currentPracticeQuestion.shortAnswer}
                  </p>
                </div>

                <div>
                  <h4 style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--cyan-400)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem' }}>
                    In-Depth Technical Answer:
                  </h4>
                  <div style={{ fontSize: '0.9rem', lineHeight: 1.7, color: 'var(--text-primary)', whiteSpace: 'pre-line' }}>
                    {currentPracticeQuestion.detailedAnswer}
                  </div>
                </div>

                {currentPracticeQuestion.codeSnippet && (
                  <div style={{ background: '#07090e', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
                        {currentPracticeQuestion.codeSnippet.language.toUpperCase()}
                      </span>
                      <button
                        onClick={() => handleCopyCode(currentPracticeQuestion.id, currentPracticeQuestion.codeSnippet!.code)}
                        className="btn-ghost"
                        style={{ fontSize: '0.72rem', padding: '2px 6px' }}
                      >
                        {copiedSnippetId === currentPracticeQuestion.id ? <Check size={11} color="var(--emerald-400)" /> : <Copy size={11} />}
                        <span>{copiedSnippetId === currentPracticeQuestion.id ? 'Copied' : 'Copy Code'}</span>
                      </button>
                    </div>
                    <pre style={{ margin: 0, fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: '#a5f3fc', lineHeight: 1.5, overflowX: 'auto' }}>
                      {currentPracticeQuestion.codeSnippet.code}
                    </pre>
                  </div>
                )}

                {/* Common Mistakes to Avoid */}
                {currentPracticeQuestion.commonMistakes && (
                  <div style={{ background: 'rgba(239, 68, 68, 0.08)', padding: '0.85rem 1rem', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.25)' }}>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#f87171', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
                      <AlertCircle size={13} /> Common Pitfalls:
                    </span>
                    <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      {currentPracticeQuestion.commonMistakes.map((mistake, mIdx) => (
                        <li key={mIdx}>{mistake}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Bottom Nav: Previous & Next */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem', marginTop: '0.5rem' }}>
              <button
                disabled={practiceIndex === 0}
                onClick={() => {
                  setPracticeIndex((prev) => Math.max(0, prev - 1));
                  setIsAnswerRevealed(false);
                }}
                className="btn-secondary"
                style={{ opacity: practiceIndex === 0 ? 0.4 : 1, cursor: practiceIndex === 0 ? 'not-allowed' : 'pointer' }}
              >
                <ArrowLeft size={15} />
                <span>Previous Question</span>
              </button>

              <button
                disabled={practiceIndex >= filteredQuestions.length - 1}
                onClick={() => {
                  setPracticeIndex((prev) => Math.min(filteredQuestions.length - 1, prev + 1));
                  setIsAnswerRevealed(false);
                }}
                className="btn-primary"
                style={{ opacity: practiceIndex >= filteredQuestions.length - 1 ? 0.4 : 1, cursor: practiceIndex >= filteredQuestions.length - 1 ? 'not-allowed' : 'pointer' }}
              >
                <span>Next Question</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          6. VIEW MODE: MOCK INTERVIEW SIMULATOR (Interactive Q&A & Summary)
          ========================================================================= */}
      {viewMode === 'mock' && !mockInterviewEnded && currentMockQuestion && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '860px', margin: '0 auto', width: '100%' }}>
          <div
            className="glass-panel"
            style={{
              padding: '2.5rem',
              background: 'rgba(13, 17, 28, 0.98)',
              border: '1px solid rgba(99, 102, 241, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
            }}
          >
            {/* Header & Question */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="badge badge-indigo">Mock Interview Round</span>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: '6px',
                    background: CATEGORY_COLORS[currentMockQuestion.category]?.bg,
                    color: CATEGORY_COLORS[currentMockQuestion.category]?.text,
                  }}
                >
                  {CATEGORY_DISPLAY_NAMES[currentMockQuestion.category] || currentMockQuestion.category}
                </span>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    padding: '2px 7px',
                    borderRadius: '6px',
                    background: DIFFICULTY_COLORS[currentMockQuestion.difficulty]?.bg,
                    color: DIFFICULTY_COLORS[currentMockQuestion.difficulty]?.text,
                  }}
                >
                  {currentMockQuestion.difficulty}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  Question {mockRoundIndex + 1} of {filteredQuestions.length}
                </span>
                <button
                  onClick={handleEndMockInterview}
                  className="btn-ghost"
                  style={{ fontSize: '0.76rem', color: '#f87171', padding: '3px 8px', borderColor: 'rgba(239, 68, 68, 0.3)' }}
                >
                  End Interview
                </button>
              </div>
            </div>

            {/* Question Box */}
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.85)',
                padding: '1.5rem',
                borderRadius: '12px',
                border: '1px solid rgba(99, 102, 241, 0.3)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--cyan-400)', fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '6px' }}>
                <Bot size={15} />
                <span>Interviewer Prompt:</span>
              </div>
              <p style={{ fontSize: '1.25rem', fontWeight: 700, color: '#ffffff', lineHeight: 1.45, margin: 0 }}>
                "{currentMockQuestion.question}"
              </p>
            </div>

            {/* User Response Textarea */}
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
                Type your answer as you would speak it in a technical placement interview:
              </label>
              <textarea
                className="input-field"
                rows={6}
                value={mockUserAnswer}
                onChange={(e) => setMockUserAnswer(e.target.value)}
                placeholder="Structure your answer clearly: state core definition, underlying mechanism, code/design example, and real-world trade-off..."
                style={{ width: '100%', resize: 'vertical', lineHeight: 1.6 }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                  Word count: {mockUserAnswer.trim().split(/\s+/).filter(Boolean).length} words
                </span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    onClick={handleEndMockInterview}
                    className="btn-secondary"
                    style={{ fontSize: '0.8rem', padding: '0.5rem 1rem', color: 'var(--text-muted)' }}
                  >
                    End Interview
                  </button>
                  <button
                    onClick={handleMockSubmit}
                    disabled={!mockUserAnswer.trim()}
                    className="btn-primary"
                    style={{
                      fontSize: '0.84rem',
                      padding: '0.5rem 1.25rem',
                      opacity: !mockUserAnswer.trim() ? 0.5 : 1,
                    }}
                  >
                    <Send size={14} />
                    <span>Submit Answer for Evaluation</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Simulated Evaluation & Feedback */}
            {mockSubmitted && mockEvaluation && (
              <div
                style={{
                  background: 'rgba(17, 24, 39, 0.9)',
                  border: '1px solid var(--border-medium)',
                  borderRadius: '12px',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.25rem',
                  animation: 'fadeIn 0.25s ease',
                }}
              >
                {/* Notice Banner */}
                <div
                  style={{
                    background: 'rgba(99, 102, 241, 0.1)',
                    border: '1px solid rgba(99, 102, 241, 0.3)',
                    borderRadius: '8px',
                    padding: '0.6rem 0.85rem',
                    fontSize: '0.78rem',
                    color: '#a5b4fc',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <AlertCircle size={15} />
                  <span>
                    <strong>Practice Notice</strong>: This evaluation is simulated locally for self-practice, not real AI assessment.
                  </span>
                </div>

                {/* Concept Coverage */}
                <div>
                  <h4 style={{ fontSize: '0.82rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.4rem' }}>
                    Key Concept Coverage in Your Response:
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {mockEvaluation.matchedConcepts.map((c, i) => (
                      <span key={i} className="badge badge-emerald">
                        <Check size={11} /> {c}
                      </span>
                    ))}
                    {mockEvaluation.missedConcepts.map((c, i) => (
                      <span key={i} style={{ fontSize: '0.74rem', padding: '3px 8px', borderRadius: '6px', background: 'rgba(255, 255, 255, 0.05)', color: 'var(--text-dim)' }}>
                        ○ {c}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Model Twin Answer */}
                <div>
                  <h4 style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--cyan-400)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.35rem' }}>
                    Model Placement Answer:
                  </h4>
                  <div style={{ fontSize: '0.88rem', lineHeight: 1.65, color: 'var(--text-primary)', whiteSpace: 'pre-line' }}>
                    {currentMockQuestion.detailedAnswer}
                  </div>
                </div>

                {/* Navigation in Mock Mode */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <button
                    onClick={handleEndMockInterview}
                    className="btn-secondary"
                    style={{ fontSize: '0.8rem', padding: '0.45rem 1rem', color: '#f87171' }}
                  >
                    Finish & View Summary
                  </button>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <button
                      onClick={() => onAskTwin(`Review my interview answer to: "${currentMockQuestion.question}". My answer: "${mockUserAnswer}"`)}
                      className="btn-ghost"
                      style={{ fontSize: '0.8rem', color: 'var(--cyan-400)' }}
                    >
                      <Sparkles size={14} />
                      <span>Deep Review in AI Twin Chat</span>
                    </button>
                    <button
                      onClick={handleNextMock}
                      className="btn-primary"
                      style={{ fontSize: '0.84rem', padding: '0.5rem 1.25rem' }}
                    >
                      <span>Next Mock Question</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mock Interview Completed Summary View */}
      {viewMode === 'mock' && mockInterviewEnded && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '860px', margin: '0 auto', width: '100%' }}>
          <div
            className="glass-panel"
            style={{
              padding: '2.5rem',
              background: 'rgba(13, 17, 28, 0.98)',
              border: '1px solid rgba(99, 102, 241, 0.4)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1.25rem' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.25) 0%, rgba(6, 182, 212, 0.25) 100%)',
                  border: '1px solid rgba(99, 102, 241, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--cyan-400)',
                }}
              >
                <Award size={28} />
              </div>
              <div>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                  Mock Interview Session Summary
                </h2>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>
                  Great job practicing your technical explanations! Review your simulated feedback below.
                </p>
              </div>
            </div>

            {/* Performance Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div
                style={{
                  background: 'rgba(15, 23, 42, 0.75)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '10px',
                  padding: '1.1rem',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-mono)' }}>
                  {mockHistory.length}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  Questions Answered
                </div>
              </div>

              <div
                style={{
                  background: 'rgba(15, 23, 42, 0.75)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '10px',
                  padding: '1.1rem',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--emerald-400)', fontFamily: 'var(--font-mono)' }}>
                  {mockHistory.reduce((acc, h) => acc + h.matchedConcepts.length, 0)}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  Concepts Recognized
                </div>
              </div>

              <div
                style={{
                  background: 'rgba(15, 23, 42, 0.75)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '10px',
                  padding: '1.1rem',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--amber-400)', fontFamily: 'var(--font-mono)' }}>
                  {mockHistory.reduce((acc, h) => acc + h.missedConcepts.length, 0)}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  Concepts to Practice
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div
              style={{
                background: 'rgba(99, 102, 241, 0.08)',
                border: '1px solid rgba(99, 102, 241, 0.25)',
                borderRadius: '8px',
                padding: '0.75rem 1rem',
                fontSize: '0.8rem',
                color: '#a5b4fc',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <AlertCircle size={16} />
              <span>
                <strong>Simulated Practice Evaluation</strong> (Local Demo Mode) — No external AI API is connected. Feedback is evaluated on client-side keyword and key concept recognition.
              </span>
            </div>

            {/* Questions Answered List */}
            {mockHistory.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                  Questions Attempted in this Session:
                </h3>
                {mockHistory.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: 'rgba(15, 23, 42, 0.75)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: '10px',
                      padding: '1.25rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
                      <span style={{ fontSize: '0.92rem', fontWeight: 700, color: '#ffffff' }}>
                        Q{idx + 1}: {item.question}
                      </span>
                      <span className="badge badge-cyan">{CATEGORY_DISPLAY_NAMES[item.category] || item.category}</span>
                    </div>

                    <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '0.75rem', borderRadius: '6px', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      <strong style={{ color: 'var(--text-primary)' }}>Your Response: </strong>
                      {item.userAnswer}
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.74rem', color: 'var(--text-dim)', fontWeight: 600 }}>Keywords Matched:</span>
                      {item.matchedConcepts.length > 0 ? (
                        item.matchedConcepts.map((c, cIdx) => (
                          <span key={cIdx} className="badge badge-emerald">
                            <Check size={11} /> {c}
                          </span>
                        ))
                      ) : (
                        <span style={{ fontSize: '0.74rem', color: 'var(--text-dim)' }}>None detected</span>
                      )}
                      {item.missedConcepts.length > 0 && (
                        <>
                          <span style={{ fontSize: '0.74rem', color: 'var(--text-dim)', fontWeight: 600, marginLeft: '6px' }}>Missed:</span>
                          {item.missedConcepts.map((c, cIdx) => (
                            <span key={cIdx} style={{ fontSize: '0.72rem', padding: '2px 6px', borderRadius: '4px', background: 'rgba(255, 255, 255, 0.04)', color: 'var(--text-dim)' }}>
                              ○ {c}
                            </span>
                          ))}
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', textAlign: 'center', margin: '1rem 0' }}>
                No questions were submitted in this mock session.
              </p>
            )}

            {/* Action Buttons */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', flexWrap: 'wrap', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem' }}>
              <button
                onClick={() => setViewMode('bank')}
                className="btn-secondary"
                style={{ fontSize: '0.84rem', padding: '0.55rem 1.25rem' }}
              >
                <BookOpen size={15} />
                <span>Return to Question Bank</span>
              </button>
              <button
                onClick={handleRestartMockInterview}
                className="btn-primary"
                style={{
                  fontSize: '0.84rem',
                  padding: '0.55rem 1.25rem',
                  background: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
                }}
              >
                <RotateCcw size={15} />
                <span>Start New Mock Interview</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          7. VIEW MODE: CATEGORY PROGRESS BREAKDOWN
          ========================================================================= */}
      {viewMode === 'stats' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '860px', margin: '0 auto', width: '100%' }}>
          <div
            className="glass-panel"
            style={{
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                Category-Wise Placement Readiness Breakdown
              </h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>
                Track your question completion across all 9 technical and behavioral competencies.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {ALL_CATEGORIES.map((cat) => {
                const catQuestions = questions.filter((q) => q.category === cat);
                const catCompleted = catQuestions.filter((q) => completedIds.includes(q.id)).length;
                const catTotal = catQuestions.length;
                const pct = catTotal > 0 ? Math.round((catCompleted / catTotal) * 100) : 0;
                const col = CATEGORY_COLORS[cat];

                return (
                  <div
                    key={cat}
                    style={{
                      background: 'rgba(15, 23, 42, 0.65)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: '10px',
                      padding: '1rem 1.25rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ color: col.text, fontWeight: 700, fontSize: '0.92rem' }}>
                          {cat}
                        </span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          ({catCompleted}/{catTotal} completed)
                        </span>
                      </div>
                      <span style={{ fontSize: '0.85rem', fontWeight: 700, color: pct === 100 ? 'var(--emerald-400)' : '#ffffff', fontFamily: 'var(--font-mono)' }}>
                        {pct}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div style={{ width: '100%', height: '8px', background: 'rgba(255, 255, 255, 0.06)', borderRadius: '9999px', overflow: 'hidden' }}>
                      <div
                        style={{
                          height: '100%',
                          width: `${pct}%`,
                          background: pct === 100 ? 'var(--emerald-400)' : col.text,
                          borderRadius: '9999px',
                          transition: 'width 0.3s ease',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
