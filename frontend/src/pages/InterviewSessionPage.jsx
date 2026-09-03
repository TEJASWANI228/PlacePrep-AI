import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Bot, Send, Sparkles, CheckCircle2, AlertTriangle, ArrowRight, SkipForward, XCircle } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import api from '../services/api';

export default function InterviewSessionPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answer, setAnswer] = useState('');
  const [evaluating, setEvaluating] = useState(false);
  const [lastEval, setLastEval] = useState(null);

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const res = await api.get(`/interviews/${id}`);
        setSession(res.data);
        const answersCount = res.data.answers?.length || 0;
        if (answersCount < res.data.questions?.length) {
          setCurrentIdx(answersCount);
        } else {
          navigate(`/interview/${id}/result`);
        }
      } catch (err) {
        console.error("Fetch interview error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSession();
  }, [id]);

  const handleSubmitAnswer = async () => {
    if (!answer.trim()) return;

    setEvaluating(true);
    try {
      const res = await api.post(`/interviews/${id}/answer`, {
        interview_id: id,
        question_index: currentIdx,
        answer: answer.trim()
      });

      setLastEval(res.data.evaluation);
      setSession(res.data.session);
      addToast(`Question ${currentIdx + 1} evaluated! Score: ${res.data.evaluation.score}/10`, 'ai');

      if (res.data.is_complete) {
        setTimeout(() => {
          navigate(`/interview/${id}/result`);
        }, 3000);
      } else {
        setTimeout(() => {
          setLastEval(null);
          setAnswer('');
          setCurrentIdx(prev => prev + 1);
        }, 3000);
      }
    } catch (err) {
      console.error("Answer submission failed:", err);
    } finally {
      setEvaluating(false);
    }
  };

  const handleSkip = () => {
    if (currentIdx + 1 < session?.question_count) {
      setCurrentIdx(prev => prev + 1);
      setAnswer('');
      addToast('Skipped question', 'info');
    } else {
      navigate(`/interview/${id}/result`);
    }
  };

  const handleEndInterview = () => {
    addToast('Interview ended early', 'info');
    navigate(`/interview/${id}/result`);
  };

  if (loading) return <div className="py-20 text-center text-slate-500 text-sm">Setting up interview room...</div>;
  if (!session) return <div className="py-20 text-center text-slate-400 text-sm">Session not found.</div>;

  const currentQ = session.questions[currentIdx];
  const progressPct = ((currentIdx + 1) / session.question_count) * 100;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Interview Header & Progress */}
      <Card hover={false} padding="p-4" className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white shadow">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-sm dark:text-white text-slate-900">AI Interviewer • {session.company}</h3>
            <span className="text-[10px] text-slate-400 font-semibold">{session.role} ({session.interview_type})</span>
          </div>
        </div>

        <div className="text-right space-y-1">
          <span className="text-xs font-bold text-indigo-400 block">Question {currentIdx + 1} of {session.question_count}</span>
          <ProgressBar percentage={progressPct} height="h-1.5" className="w-36" />
        </div>
      </Card>

      {/* Main Question Environment Card */}
      <Card hover={false} className="space-y-6 shadow-2xl p-8">
        
        {/* Question Header */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
              Question {currentIdx + 1} / {session.question_count}
            </span>
            <button onClick={handleEndInterview} className="text-xs text-rose-400 font-semibold hover:underline">
              End Interview
            </button>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold dark:text-white text-slate-900 leading-relaxed">
            {currentQ?.question}
          </h2>
        </div>

        {/* Answer Textarea */}
        <div className="space-y-3">
          <label className="block text-xs font-semibold text-slate-400">Your Technical Answer</label>
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            disabled={evaluating || lastEval}
            placeholder="Type your technical or behavioral answer in detail..."
            className="w-full min-h-[200px] dark:bg-slate-950 bg-slate-50 dark:text-white text-slate-900 placeholder-slate-400 text-sm p-4 rounded-2xl border dark:border-slate-800 border-slate-300 focus:outline-none focus:border-indigo-500 resize-none leading-relaxed"
          />
        </div>

        {/* Feedback Drawer Preview */}
        {lastEval && (
          <div className="p-6 rounded-2xl dark:bg-indigo-950/40 bg-indigo-50 border border-indigo-500/40 space-y-4">
            <div className="flex items-center justify-between border-b border-indigo-500/30 pb-3">
              <div className="flex items-center gap-2 text-indigo-300 font-bold text-sm">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                AI Score: {lastEval.score}/10
              </div>
              <span className="text-xs font-semibold text-emerald-400">Loading next question...</span>
            </div>

            <div className="text-xs space-y-1">
              <strong className="text-indigo-300 block">Ideal Answer Structure:</strong>
              <p className="italic text-slate-400 leading-relaxed">{lastEval.ideal_answer}</p>
            </div>
          </div>
        )}

        {/* Control Buttons */}
        {!lastEval && (
          <div className="flex items-center justify-between pt-2">
            <Button variant="outline" size="md" onClick={handleSkip}>
              <SkipForward className="w-4 h-4" />
              Skip
            </Button>
            <Button variant="ai" size="md" onClick={handleSubmitAnswer} loading={evaluating}>
              <Send className="w-4 h-4" />
              Submit Answer
            </Button>
          </div>
        )}

      </Card>
    </div>
  );
}
