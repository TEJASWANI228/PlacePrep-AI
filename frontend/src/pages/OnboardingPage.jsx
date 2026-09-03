import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sparkles, Check, ArrowRight, ArrowLeft, Star, Target, Code2, Building2, UserCheck } from 'lucide-react';

export default function OnboardingPage() {
  const { completeOnboarding, user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const [onboardingData, setOnboardingData] = useState({
    year: '3rd Year',
    skills: ['C++', 'Python', 'React', 'SQL', 'DBMS'],
    target_role: 'Software Developer',
    target_companies: ['Google', 'Microsoft', 'Amazon', 'Adobe'],
    self_assessment: {
      "DSA": 4,
      "Programming": 4,
      "DBMS": 3,
      "Operating Systems": 3,
      "Computer Networks": 3,
      "OOP": 4,
      "Aptitude": 4,
      "Communication": 4
    }
  });

  const yearOptions = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Graduate'];

  const availableSkills = [
    'C', 'C++', 'Java', 'Python', 'JavaScript', 'TypeScript',
    'React', 'Node.js', 'Express', 'SQL', 'MongoDB', 'PostgreSQL',
    'Git', 'Docker', 'AWS', 'Data Structures', 'Machine Learning'
  ];

  const roleOptions = [
    'Software Developer', 'Full Stack Developer', 'Frontend Developer',
    'Backend Developer', 'Data Analyst', 'Data Scientist', 'AI/ML Engineer'
  ];

  const companyOptions = [
    'Google', 'Microsoft', 'Amazon', 'Adobe', 'TCS', 'Infosys',
    'Accenture', 'Deloitte', 'Meta', 'Apple', 'Uber', 'Salesforce'
  ];

  const assessmentCategories = [
    'DSA', 'Programming', 'DBMS', 'Operating Systems',
    'Computer Networks', 'OOP', 'Aptitude', 'Communication'
  ];

  const toggleSelection = (field, value) => {
    setOnboardingData(prev => {
      const current = prev[field] || [];
      const updated = current.includes(value)
        ? current.filter(item => item !== value)
        : [...current, value];
      return { ...prev, [field]: updated };
    });
  };

  const handleRatingChange = (category, rating) => {
    setOnboardingData(prev => ({
      ...prev,
      self_assessment: {
        ...prev.self_assessment,
        [category]: rating
      }
    }));
  };

  const handleFinish = async () => {
    await completeOnboarding(onboardingData);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8">
        
        {/* Step Indicator Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 flex items-center justify-center font-bold text-sm">
              {step}/5
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Personalization Wizard</h2>
              <p className="text-xs text-slate-400">Step {step}: {
                step === 1 ? 'Academic Year' :
                step === 2 ? 'Technical Skills' :
                step === 3 ? 'Target Job Role' :
                step === 4 ? 'Target Companies' : 'Self-Assessment'
              }</p>
            </div>
          </div>

          <div className="flex gap-1.5">
            {[1, 2, 3, 4, 5].map(i => (
              <div 
                key={i} 
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === step ? 'w-8 bg-indigo-500' : i < step ? 'w-4 bg-indigo-500/40' : 'w-4 bg-slate-800'
                }`}
              />
            ))}
          </div>
        </div>

        {/* STEP 1: Academic Year */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">What is your current academic year?</h3>
              <p className="text-sm text-slate-400">This helps us tailor placement timelines and internship opportunities for your batch.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {yearOptions.map((y) => (
                <button
                  key={y}
                  onClick={() => setOnboardingData({ ...onboardingData, year: y })}
                  className={`p-5 rounded-2xl border text-left flex items-center justify-between transition ${
                    onboardingData.year === y 
                      ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg shadow-indigo-500/10' 
                      : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <span className="font-semibold text-base">{y}</span>
                  {onboardingData.year === y && <Check className="w-5 h-5 text-indigo-400" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: Skills */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">Select your technical skills</h3>
              <p className="text-sm text-slate-400">Select all programming languages, frameworks, and technologies you know.</p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {availableSkills.map((sk) => {
                const selected = onboardingData.skills.includes(sk);
                return (
                  <button
                    key={sk}
                    onClick={() => toggleSelection('skills', sk)}
                    className={`px-4 py-2.5 rounded-xl border text-sm font-medium transition flex items-center gap-2 ${
                      selected
                        ? 'bg-indigo-600 border-indigo-500 text-white shadow-md shadow-indigo-600/30'
                        : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    {sk}
                    {selected && <Check className="w-4 h-4" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 3: Target Role */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">Select your target job role</h3>
              <p className="text-sm text-slate-400">We will recommend matching DSA roadmaps and AI interview templates for this role.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {roleOptions.map((role) => (
                <button
                  key={role}
                  onClick={() => setOnboardingData({ ...onboardingData, target_role: role })}
                  className={`p-4 rounded-2xl border text-left flex items-center justify-between transition ${
                    onboardingData.target_role === role 
                      ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg shadow-indigo-500/10' 
                      : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Target className="w-5 h-5 text-indigo-400 shrink-0" />
                    <span className="font-semibold text-sm">{role}</span>
                  </div>
                  {onboardingData.target_role === role && <Check className="w-5 h-5 text-indigo-400" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 4: Target Companies */}
        {step === 4 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">Select target dream companies</h3>
              <p className="text-sm text-slate-400">Select one or multiple companies you aspire to join for placements.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              {companyOptions.map((comp) => {
                const selected = onboardingData.target_companies.includes(comp);
                return (
                  <button
                    key={comp}
                    onClick={() => toggleSelection('target_companies', comp)}
                    className={`p-3.5 rounded-2xl border text-center transition flex flex-col items-center justify-center gap-2 ${
                      selected
                        ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    <span className="font-bold text-sm">{comp}</span>
                    {selected && <span className="text-[10px] text-indigo-400 font-semibold bg-indigo-500/20 px-2 py-0.5 rounded-full">Targeted</span>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 5: Self-Assessment */}
        {step === 5 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">Self-Assessment Rating</h3>
              <p className="text-sm text-slate-400">Rate your current confidence level from 1 (Beginner) to 5 (Expert) in each core topic.</p>
            </div>

            <div className="space-y-4 pt-2 max-h-[380px] overflow-y-auto pr-2">
              {assessmentCategories.map((cat) => {
                const rating = onboardingData.self_assessment[cat] || 3;
                return (
                  <div key={cat} className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between">
                    <span className="font-semibold text-sm text-white">{cat}</span>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => handleRatingChange(cat, star)}
                          className="p-1 text-amber-400 hover:scale-125 transition"
                        >
                          <Star className={`w-5 h-5 ${star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-700'}`} />
                        </button>
                      ))}
                      <span className="text-xs font-bold text-indigo-400 ml-2 w-4">{rating}/5</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Footer Navigation Buttons */}
        <div className="flex items-center justify-between border-t border-slate-800 pt-6">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="flex items-center gap-2 text-slate-400 hover:text-white font-medium text-sm px-4 py-2.5 rounded-xl transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          ) : <div />}

          {step < 5 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-sm px-6 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 transition"
            >
              Next Step
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold text-sm px-8 py-3 rounded-xl shadow-xl shadow-emerald-500/30 transition"
            >
              Generate Placement Plan
              <Sparkles className="w-4 h-4" />
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
