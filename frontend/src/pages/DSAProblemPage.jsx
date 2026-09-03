import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Code2, Play, Send, Lightbulb, Sparkles, ArrowLeft, CheckCircle2, 
  XCircle, Clock, Copy, ChevronRight, X, AlertTriangle, BookOpen, BrainCircuit
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import api from '../services/api';

export default function DSAProblemPage() {
  const { id } = useParams();
  const { addToast } = useToast();
  
  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState('python');
  const [code, setCode] = useState('');
  const [output, setOutput] = useState(null);
  const [executing, setExecuting] = useState(false);

  // AI Explanation State
  const [showAiExplain, setShowAiExplain] = useState(false);
  const [aiExplainData, setAiExplainData] = useState(null);
  const [loadingExplain, setLoadingExplain] = useState(false);

  // AI Hints State
  const [showHints, setShowHints] = useState(false);
  const [activeHintLevel, setActiveHintLevel] = useState(1);
  const [hintsList, setHintsList] = useState([]);
  const [loadingHint, setLoadingHint] = useState(false);

  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        const res = await api.get(`/questions/${id}`);
        setQuestion(res.data);
        const initCode = res.data.initial_code || {};
        setCode(initCode[language] || initCode['python'] || '# Write your code here');
      } catch (err) {
        console.error("Fetch question detail error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestion();
  }, [id]);

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    if (question?.initial_code) {
      setCode(question.initial_code[lang] || '');
    }
  };

  const handleRunOrSubmit = async (isSubmit = false) => {
    setExecuting(true);
    setOutput(null);
    try {
      const res = await api.post(`/questions/${id}/submit`, {
        question_id: id,
        language: language,
        code: code
      });
      setOutput(res.data);
      if (res.data.status === 'Accepted') {
        addToast('Solution Accepted! All test cases passed.', 'success');
      } else {
        addToast(`Execution result: ${res.data.status}`, 'error');
      }
    } catch (err) {
      setOutput({
        status: "Error",
        output: "Execution failed due to network or server error."
      });
      addToast('Execution error', 'error');
    } finally {
      setExecuting(false);
    }
  };

  const handleFetchAiExplain = async () => {
    setShowAiExplain(true);
    if (aiExplainData) return;

    setLoadingExplain(true);
    try {
      const res = await api.post(`/questions/${id}/explain`, { code });
      setAiExplainData(res.data);
      addToast('AI Explanation generated!', 'ai');
    } catch (err) {
      console.error("Explain error:", err);
    } finally {
      setLoadingExplain(false);
    }
  };

  const handleFetchNextHint = async () => {
    setShowHints(true);
    setLoadingHint(true);
    try {
      const res = await api.post(`/questions/${id}/hint`, {
        question_id: id,
        hint_level: activeHintLevel
      });
      setHintsList(prev => [...prev, res.data.hint]);
      setActiveHintLevel(prev => prev + 1);
      addToast(`Hint ${activeHintLevel} unlocked`, 'ai');
    } catch (err) {
      console.error("Hint error:", err);
    } finally {
      setLoadingHint(false);
    }
  };

  if (loading) {
    return <div className="py-20 text-center text-slate-500 text-sm">Loading problem environment...</div>;
  }

  if (!question) {
    return <div className="py-20 text-center text-slate-400 text-sm">Problem not found.</div>;
  }

  return (
    <div className="space-y-4 pb-12">
      {/* Top Problem Header */}
      <div className="flex items-center justify-between border-b dark:border-slate-800 border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <Link to="/dsa" className="p-2 rounded-xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 text-slate-400 hover:text-white transition">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold dark:text-white text-slate-900">{question.title}</h1>
              <Badge variant={question.difficulty.toLowerCase()}>{question.difficulty}</Badge>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">{question.topic} • {question.companies?.join(', ')}</p>
          </div>
        </div>

        {/* Prominent AI Action Buttons */}
        <div className="flex items-center gap-2">
          <Button variant="ai" size="sm" onClick={handleFetchAiExplain}>
            <Sparkles className="w-3.5 h-3.5" />
            ✨ Explain with AI
          </Button>
          <Button variant="secondary" size="sm" onClick={handleFetchNextHint}>
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
            💡 Give me a Hint ({activeHintLevel - 1}/3)
          </Button>
          <Button variant="outline" size="sm" onClick={handleFetchAiExplain}>
            <BrainCircuit className="w-3.5 h-3.5 text-purple-400" />
            🧠 Explain Approach
          </Button>
        </div>
      </div>

      {/* Split Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[650px]">
        
        {/* Left Column: Problem Statement */}
        <Card hover={false} className="space-y-6 overflow-y-auto max-h-[750px]">
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Problem Statement</h3>
            <div className="text-xs dark:text-slate-300 text-slate-700 space-y-3 whitespace-pre-line leading-relaxed">
              {question.description}
            </div>
          </div>

          {/* Examples */}
          {question.examples && question.examples.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Examples</h3>
              {question.examples.map((ex, i) => (
                <div key={i} className="p-4 rounded-2xl dark:bg-slate-950/70 bg-slate-50 border dark:border-slate-800 border-slate-200 space-y-2 text-xs">
                  <div>
                    <span className="text-slate-400 font-semibold">Input: </span>
                    <code className="text-indigo-400 font-mono">{ex.input}</code>
                  </div>
                  <div>
                    <span className="text-slate-400 font-semibold">Output: </span>
                    <code className="text-emerald-400 font-mono">{ex.output}</code>
                  </div>
                  {ex.explanation && (
                    <div className="pt-1 text-slate-400 italic">
                      <span className="text-slate-500">Explanation: </span>{ex.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Constraints */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Constraints</h3>
            <div className="p-3 rounded-xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200 text-xs font-mono text-slate-400 whitespace-pre-line">
              {question.constraints}
            </div>
          </div>

          {/* Complexity Targets */}
          <div className="p-4 rounded-2xl dark:bg-slate-950/50 bg-slate-50 border dark:border-slate-800 border-slate-200 space-y-2 text-xs">
            <h4 className="font-semibold text-slate-300">Target Complexity</h4>
            <div className="flex gap-4 text-slate-400">
              <span>Time: <strong className="text-indigo-400">{question.time_complexity}</strong></span>
              <span>Space: <strong className="text-purple-400">{question.space_complexity}</strong></span>
            </div>
          </div>
        </Card>

        {/* Right Column: Developer IDE & Console */}
        <div className="flex flex-col space-y-4">
          
          {/* IDE Card */}
          <Card hover={false} className="flex-1 flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between pb-3 border-b dark:border-slate-800 border-slate-100">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-bold dark:text-white text-slate-900">Developer IDE</span>
              </div>

              {/* Language Selector */}
              <select
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="dark:bg-slate-950 bg-slate-100 dark:text-white text-slate-900 text-xs font-semibold px-3 py-1.5 rounded-xl border dark:border-slate-800 border-slate-300 focus:outline-none"
              >
                <option value="python">Python 3</option>
                <option value="javascript">JavaScript (ES6)</option>
                <option value="cpp">C++ 17</option>
                <option value="java">Java 11</option>
              </select>
            </div>

            {/* Code Textarea */}
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Write your algorithm solution here..."
              className="w-full flex-1 min-h-[320px] dark:bg-slate-950 bg-slate-900 text-indigo-300 font-mono text-xs p-4 rounded-2xl border dark:border-slate-800/80 border-slate-700 focus:outline-none focus:border-indigo-500 resize-none leading-relaxed"
            />

            {/* Editor Action Buttons */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-[11px] text-slate-400 font-mono">Lines: {code.split('\n').length}</span>
              <div className="flex items-center gap-2">
                <Button variant="secondary" size="sm" onClick={() => handleRunOrSubmit(false)} loading={executing}>
                  <Play className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
                  Run
                </Button>
                <Button variant="primary" size="sm" onClick={() => handleRunOrSubmit(true)} loading={executing}>
                  <Send className="w-3.5 h-3.5" />
                  Submit Solution
                </Button>
              </div>
            </div>
          </Card>

          {/* Console Execution Output */}
          {output && (
            <div className={`p-4 rounded-2xl border text-xs space-y-2 ${
              output.status === 'Accepted'
                ? 'dark:bg-emerald-950/20 bg-emerald-50 border-emerald-500/30 text-emerald-600 dark:text-emerald-300'
                : 'dark:bg-rose-950/20 bg-rose-50 border-rose-500/30 text-rose-600 dark:text-rose-300'
            }`}>
              <div className="flex items-center justify-between">
                <span className="font-bold uppercase tracking-wider flex items-center gap-1.5">
                  {output.status === 'Accepted' ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-rose-400" />}
                  {output.status}
                </span>
                {output.runtime_ms > 0 && (
                  <span className="text-[11px] font-mono text-slate-400">Runtime: {output.runtime_ms} ms</span>
                )}
              </div>
              <pre className="font-mono whitespace-pre-wrap text-[11px] dark:text-slate-300 text-slate-800 p-2.5 rounded-xl dark:bg-slate-950 bg-white border dark:border-slate-800 border-slate-200">
                {output.output}
              </pre>
            </div>
          )}

        </div>
      </div>

      {/* AI Explanation Modal */}
      {showAiExplain && (
        <div className="fixed inset-0 z-50 dark:bg-slate-950/80 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 rounded-3xl p-6 shadow-2xl space-y-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b dark:border-slate-800 border-slate-200 pb-4">
              <div className="flex items-center gap-2 text-indigo-400">
                <Sparkles className="w-5 h-5" />
                <h3 className="font-bold text-lg dark:text-white text-slate-900">AI Problem Explanation</h3>
              </div>
              <button onClick={() => setShowAiExplain(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {loadingExplain ? (
              <div className="py-12 text-center text-slate-400 text-sm">Generating beginner-friendly AI explanation...</div>
            ) : aiExplainData ? (
              <div className="space-y-4 text-xs">
                <div className="p-4 rounded-2xl dark:bg-indigo-950/40 bg-indigo-50 border border-indigo-500/20 space-y-1">
                  <h4 className="font-bold text-indigo-400 uppercase tracking-wider">In Simple Words</h4>
                  <p className="dark:text-slate-300 text-slate-700 leading-relaxed">{aiExplainData.problem_simple_words}</p>
                </div>

                <div className="p-4 rounded-2xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200 space-y-1">
                  <h4 className="font-bold text-slate-400 uppercase tracking-wider">What is being asked?</h4>
                  <p className="dark:text-slate-300 text-slate-700">{aiExplainData.what_is_asked}</p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-slate-400 uppercase tracking-wider">Step-by-Step Approach</h4>
                  <div className="space-y-1.5">
                    {Array.isArray(aiExplainData.approach) ? (
                      aiExplainData.approach.map((step, idx) => (
                        <p key={idx} className="p-2.5 rounded-xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200 dark:text-slate-300 text-slate-700">{step}</p>
                      ))
                    ) : <p className="dark:text-slate-300 text-slate-700">{aiExplainData.approach}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200">
                    <span className="text-slate-500 block">Time Complexity</span>
                    <strong className="text-indigo-400">{aiExplainData.time_complexity}</strong>
                  </div>
                  <div className="p-3 rounded-xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200">
                    <span className="text-slate-500 block">Space Complexity</span>
                    <strong className="text-purple-400">{aiExplainData.space_complexity}</strong>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* Progressive AI Hints Drawer */}
      {showHints && (
        <Card hover={false} className="border-amber-500/30 space-y-4">
          <div className="flex items-center justify-between border-b dark:border-slate-800 border-slate-200 pb-3">
            <div className="flex items-center gap-2 text-amber-400">
              <Lightbulb className="w-5 h-5" />
              <h3 className="font-bold text-base dark:text-white text-slate-900">Progressive AI Hints</h3>
            </div>
            <button onClick={() => setShowHints(false)} className="text-slate-400 hover:text-white text-xs">
              Hide Hints
            </button>
          </div>

          <div className="space-y-3">
            {hintsList.map((hint, idx) => (
              <div key={idx} className="p-4 rounded-2xl dark:bg-amber-950/20 bg-amber-50 border border-amber-500/20 text-xs dark:text-amber-200 text-amber-900">
                {hint}
              </div>
            ))}
          </div>

          {activeHintLevel <= 3 && (
            <Button variant="secondary" size="sm" onClick={handleFetchNextHint} loading={loadingHint}>
              Unlock Hint {activeHintLevel}
            </Button>
          )}
        </Card>
      )}

    </div>
  );
}
