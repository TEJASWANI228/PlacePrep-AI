import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Code2, CheckCircle2, Clock, Bookmark, Flame, Target, Sparkles } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import { CardSkeleton } from '../components/ui/Skeleton';
import api from '../services/api';

const categories = [
  'All', 'Arrays', 'Strings', 'Linked List', 'Stack', 'Queue',
  'Hashing', 'Recursion', 'Binary Search', 'Trees', 'Graphs',
  'Greedy', 'Dynamic Programming', 'Sorting'
];

const difficulties = ['All', 'Easy', 'Medium', 'Hard'];
const companies = ['All', 'Google', 'Microsoft', 'Amazon', 'Adobe', 'TCS', 'Infosys', 'Accenture', 'Deloitte'];

export default function DSAPracticePage() {
  const [searchParams] = useSearchParams();
  const { addToast } = useToast();
  
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedCompany, setSelectedCompany] = useState('All');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());

  useEffect(() => {
    const fetchQuestions = async () => {
      setLoading(true);
      try {
        const params = {};
        if (selectedTopic !== 'All') params.topic = selectedTopic;
        if (selectedDifficulty !== 'All') params.difficulty = selectedDifficulty;
        if (selectedCompany !== 'All') params.company = selectedCompany;
        if (searchQuery) params.search = searchQuery;

        const res = await api.get('/questions', { params });
        setQuestions(res.data);
      } catch (err) {
        console.error("Fetch questions error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, [selectedTopic, selectedDifficulty, selectedCompany, searchQuery]);

  const toggleBookmark = async (e, q) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      if (bookmarkedIds.has(q.id)) {
        setBookmarkedIds(prev => { const next = new Set(prev); next.delete(q.id); return next; });
        addToast(`Removed "${q.title}" from saved items`, 'info');
      } else {
        await api.post('/bookmarks', {
          item_type: 'dsa_question',
          item_id: q.id,
          item_title: q.title,
          item_subtitle: `${q.topic} • ${q.difficulty}`
        });
        setBookmarkedIds(prev => new Set(prev).add(q.id));
        addToast(`Question "${q.title}" saved to bookmarks!`, 'success');
      }
    } catch (err) {
      addToast('Failed to update bookmark', 'error');
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b dark:border-slate-800 border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold dark:text-white text-slate-900 flex items-center gap-3">
            <Code2 className="w-7 h-7 text-indigo-400" />
            DSA Problem Practice Platform
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Master coding patterns and prepare for technical interviews at top tech firms.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search problem title or pattern..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full dark:bg-slate-900 bg-white dark:text-white text-slate-900 placeholder-slate-400 text-xs pl-10 pr-4 py-2.5 rounded-xl border dark:border-slate-800 border-slate-300 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Top Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 text-center">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Problems Solved</span>
          <strong className="text-xl font-extrabold dark:text-white text-slate-900">42 / 50</strong>
        </div>
        <div className="p-4 rounded-2xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 text-center">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Accuracy Rate</span>
          <strong className="text-xl font-extrabold text-indigo-400">82.5%</strong>
        </div>
        <div className="p-4 rounded-2xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 text-center">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Current Streak</span>
          <strong className="text-xl font-extrabold text-amber-400 flex items-center justify-center gap-1">
            <Flame className="w-5 h-5 fill-amber-400 text-amber-400" /> 5 Days
          </strong>
        </div>
        <div className="p-4 rounded-2xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 text-center">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Topics Mastered</span>
          <strong className="text-xl font-extrabold text-purple-400">8 / 13</strong>
        </div>
      </div>

      {/* Category & Filters */}
      <div className="space-y-4">
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">TOPICS</span>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedTopic(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                  selectedTopic === cat
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'dark:bg-slate-900 bg-white dark:text-slate-400 text-slate-700 dark:hover:text-white hover:text-slate-900 border dark:border-slate-800 border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty & Company Filters */}
        <div className="flex flex-wrap items-center gap-6 pt-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400">DIFFICULTY:</span>
            <div className="flex gap-1.5">
              {difficulties.map((diff) => (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(diff)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                    selectedDifficulty === diff
                      ? 'dark:bg-slate-800 bg-slate-200 text-indigo-400 border border-indigo-500/40'
                      : 'dark:bg-slate-950 bg-slate-100 dark:text-slate-400 text-slate-700 border dark:border-slate-800 border-slate-200'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400">COMPANY:</span>
            <div className="flex gap-1.5 overflow-x-auto max-w-xl pb-1">
              {companies.map((comp) => (
                <button
                  key={comp}
                  onClick={() => setSelectedCompany(comp)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition shrink-0 ${
                    selectedCompany === comp
                      ? 'dark:bg-slate-800 bg-slate-200 text-purple-400 border border-purple-500/40'
                      : 'dark:bg-slate-950 bg-slate-100 dark:text-slate-400 text-slate-700 border dark:border-slate-800 border-slate-200'
                  }`}
                >
                  {comp}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Question Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      ) : questions.length === 0 ? (
        <EmptyState
          icon={Code2}
          title="No questions match your filters"
          description="Try selecting 'All' topics or clearing your search query."
          actionText="Clear Filters"
          onAction={() => { setSelectedTopic('All'); setSelectedDifficulty('All'); setSelectedCompany('All'); setSearchQuery(''); }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {questions.map((q) => {
            const isSaved = bookmarkedIds.has(q.id);

            return (
              <Card 
                key={q.id}
                className="flex flex-col justify-between space-y-4 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <Badge variant={q.difficulty.toLowerCase()}>
                      {q.difficulty}
                    </Badge>

                    <div className="flex items-center gap-2">
                      {q.is_solved && <Badge variant="solved">Solved</Badge>}
                      <button
                        onClick={(e) => toggleBookmark(e, q)}
                        title="Save to bookmarks"
                        className="p-1.5 rounded-lg dark:hover:bg-slate-800 hover:bg-slate-100 text-slate-400 transition"
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-indigo-400 text-indigo-400' : ''}`} />
                      </button>
                    </div>
                  </div>

                  <h3 className="font-bold text-base dark:text-white text-slate-900 group-hover:text-indigo-400 transition mb-2">
                    {q.title}
                  </h3>

                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
                    {q.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {q.companies?.slice(0, 3).map((comp) => (
                      <span key={comp} className="text-[10px] dark:bg-slate-950 bg-slate-100 dark:text-slate-300 text-slate-700 px-2 py-0.5 rounded border dark:border-slate-800 border-slate-200">
                        {comp}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t dark:border-slate-800 border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    <span>~{q.estimated_time_mins || 20} mins</span>
                  </div>

                  <Link to={`/dsa/${q.id}`}>
                    <Button variant="primary" size="sm">
                      Solve Problem
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
