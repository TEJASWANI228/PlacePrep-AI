import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Bot, Code2, Building2, Briefcase, Trophy, BookOpenCheck, 
  Sparkles, CheckCircle2, ArrowRight, Target, BrainCircuit, ShieldCheck, Zap
} from 'lucide-react';
import CircularProgress from '../components/common/CircularProgress';

export default function LandingPage() {
  const features = [
    { title: 'AI Mock Interviews', desc: 'Real-time role & company specific voice/text mock interviews with instant structured AI scoring & feedback.', icon: Bot, color: 'from-indigo-500 to-purple-500' },
    { title: 'Company-Specific DSA', desc: 'Solve frequently asked algorithmic problems categorized by Google, Microsoft, Amazon, Adobe & TCS.', icon: Code2, color: 'from-blue-500 to-cyan-500' },
    { title: 'Personalized Learning', desc: 'AI engine calculates your exact placement readiness score and generates a customized daily study planner.', icon: BrainCircuit, color: 'from-purple-500 to-pink-500' },
    { title: 'Jobs & Internships', desc: 'Discover verified full-time roles and summer internships matched directly to your target skill sets.', icon: Briefcase, color: 'from-emerald-500 to-teal-500' },
    { title: 'Hackathon Alerts', desc: 'Never miss a competitive coding event or corporate challenge with deadline reminders and team building.', icon: Trophy, color: 'from-amber-500 to-orange-500' },
    { title: 'Interview Experiences', desc: 'Read real candidate interview transcripts and generate AI summaries of interview round patterns.', icon: BookOpenCheck, color: 'from-rose-500 to-red-500' },
  ];

  const steps = [
    { num: '01', title: 'Build Profile', desc: 'Set your target companies, target role, and current technical skills.' },
    { num: '02', title: 'Assess Skills', desc: 'Complete 1-5 self-assessments across DSA, DBMS, OS, and Communication.' },
    { num: '03', title: 'Practice DSA', desc: 'Solve company-tagged questions with progressive AI hints & problem explanations.' },
    { num: '04', title: 'AI Mock Interview', desc: 'Take realistic technical and behavioral interviews evaluated across 5 key dimensions.' },
    { num: '05', title: 'Get Feedback & Improve', desc: 'Follow personalized recommendations to turn weak topics into core strengths.' },
  ];

  return (
    <div className="space-y-24 py-12 px-6">
      {/* Hero Section with Interactive SaaS Dashboard Product Mockup Beside Text */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-6">
        
        {/* Left Hero Text */}
        <div className="lg:col-span-7 space-y-8 text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider shadow-inner">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            AI Placement Preparation SaaS
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight dark:text-white text-slate-900 leading-[1.1]">
            PREPARE SMARTER. <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              GET PLACED FASTER.
            </span>
          </h1>

          <p className="text-base sm:text-lg dark:text-slate-400 text-slate-600 max-w-xl leading-relaxed">
            AI-powered placement preparation for coding, interviews, skills, and career opportunities — all in one place.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <Link
              to="/register"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:opacity-95 text-white font-bold text-sm px-8 py-4 rounded-2xl shadow-xl shadow-indigo-600/30 transition transform hover:-translate-y-0.5"
            >
              Start Preparing
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#features"
              className="w-full sm:w-auto flex items-center justify-center gap-2 dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-300 dark:text-slate-300 text-slate-700 font-bold text-xs px-8 py-4 rounded-2xl transition hover:border-slate-400"
            >
              Explore Features
            </a>
          </div>

          {/* Social Proof */}
          <div className="pt-4 flex items-center gap-6 text-slate-400 text-xs font-medium border-t dark:border-slate-900 border-slate-200">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>50+ DSA Problems</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>AI Mock Interviews</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Target Company Guides</span>
            </div>
          </div>
        </div>

        {/* Right Hero Product Mockup (UI Components Screenshot Simulation) */}
        <div className="lg:col-span-5 relative">
          <div className="relative p-6 rounded-3xl dark:bg-slate-900/90 bg-white/90 border dark:border-slate-800 border-slate-200 shadow-2xl space-y-5 transform lg:rotate-1 hover:rotate-0 transition duration-500 border-t-2 border-t-indigo-500">
            
            {/* Mockup Header Bar */}
            <div className="flex items-center justify-between border-b dark:border-slate-800 border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-[10px] font-mono text-slate-400 font-semibold">placeprep.ai/dashboard</span>
              <span className="text-[10px] bg-indigo-500/20 text-indigo-300 font-bold px-2 py-0.5 rounded-full">LIVE PREVIEW</span>
            </div>

            {/* Simulated Dashboard Readiness Gauge */}
            <div className="flex items-center gap-5 p-4 rounded-2xl dark:bg-slate-950/80 bg-slate-50 border dark:border-slate-800 border-slate-200">
              <CircularProgress percentage={78} size={90} strokeWidth={8} />
              <div className="space-y-1">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">78% Placement Ready</span>
                <p className="text-[11px] text-slate-400">Target Role: Software Developer</p>
                <div className="flex gap-1 mt-1">
                  <span className="text-[9px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded font-semibold">DSA: 82%</span>
                  <span className="text-[9px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded font-semibold">Mock: 75%</span>
                </div>
              </div>
            </div>

            {/* Simulated Today's Plan Item */}
            <div className="p-3.5 rounded-xl dark:bg-slate-950/60 bg-slate-50 border dark:border-slate-800 border-slate-200 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold dark:text-white text-slate-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Solve 2 Medium DP Problems
                </span>
                <span className="text-[10px] text-indigo-400 font-bold">1 / 4 Completed</span>
              </div>
            </div>

            {/* Simulated AI Insight Card */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-950/80 to-purple-950/50 border border-indigo-500/30 text-xs space-y-1">
              <div className="flex items-center gap-1.5 text-indigo-300 font-bold text-[11px]">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                ✨ AI Recommendation
              </div>
              <p className="text-slate-300 text-[11px]">"Revise OS deadlock conditions before your Amazon interview."</p>
            </div>

          </div>
        </div>

      </section>

      {/* Feature Grid */}
      <section id="features" className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-bold dark:text-white text-slate-900">Everything You Need To Crack Placements</h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">Replaces separate subscription tools with one unified AI-powered platform.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="p-6 rounded-3xl dark:bg-slate-900/60 bg-white border dark:border-slate-800/80 border-slate-200 hover:border-slate-700 transition duration-300 group shadow-sm">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-base font-bold dark:text-white text-slate-900 mb-2">{f.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-bold dark:text-white text-slate-900">How PlacePrep AI Works</h2>
          <p className="text-slate-400 text-sm">A structured 5-step workflow designed to take you from candidate to hired.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {steps.map((step, idx) => (
            <div key={idx} className="p-6 rounded-3xl dark:bg-slate-900/40 bg-white border dark:border-slate-800 border-slate-200 flex flex-col justify-between">
              <div>
                <span className="text-2xl font-extrabold text-indigo-400 block mb-3">{step.num}</span>
                <h4 className="text-sm font-bold dark:text-white text-slate-900 mb-1.5">{step.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Footer Card */}
      <section className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-r from-indigo-900/80 via-purple-900/70 to-slate-900 border border-indigo-500/30 p-10 text-center space-y-6 shadow-2xl">
        <h2 className="text-3xl font-extrabold text-white">Ready for Campus Placement 2026?</h2>
        <p className="text-slate-300 max-w-xl mx-auto text-sm">Join computer science students leveling up their DSA, interviews, and readiness scores daily.</p>
        <Link
          to="/register"
          className="inline-flex items-center gap-2 bg-white text-slate-950 font-bold text-sm px-8 py-3.5 rounded-2xl shadow-xl hover:bg-slate-100 transition"
        >
          Create Student Account
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
