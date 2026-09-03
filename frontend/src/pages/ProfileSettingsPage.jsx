import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Settings, User, Mail, School, GraduationCap, Target, Save, CheckCircle2, Building2, Code2 } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';

export default function ProfileSettingsPage() {
  const { user, updateProfile } = useAuth();
  const { addToast } = useToast();

  const [targetRole, setTargetRole] = useState(user?.target_role || 'Software Developer');
  const [year, setYear] = useState(user?.year || '3rd Year');
  const [bio, setBio] = useState(user?.bio || 'Aspiring Software Engineer preparing for campus placement drives.');
  const [loading, setLoading] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile({
        target_role: targetRole,
        year: year,
        bio: bio
      });
      addToast('Profile updated successfully!', 'success');
    } catch (err) {
      addToast('Failed to update profile', 'error');
    } finally {
      setLoading(false);
    }
  };

  const skills = user?.skills || ['C++', 'Python', 'React', 'SQL', 'DBMS'];
  const targetCompanies = user?.target_companies || ['Google', 'Microsoft', 'Amazon', 'Adobe'];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Profile Header Banner */}
      <Card hover={false} className="p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center font-extrabold text-2xl text-white shadow-xl shadow-indigo-500/20">
            {user?.full_name ? user.full_name.charAt(0).toUpperCase() : 'T'}
          </div>

          <div className="space-y-1 text-center sm:text-left flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h1 className="text-2xl font-extrabold dark:text-white text-slate-900">{user?.full_name || 'Tejaswani Patil'}</h1>
              <Badge variant="ai">Placement Readiness: {user?.readiness_score || 78}%</Badge>
            </div>
            <p className="text-xs text-slate-400 font-medium">
              {user?.college || 'National Institute of Technology'} • {user?.branch || 'Computer Science'} ({user?.graduation_year || '2026'})
            </p>
            <p className="text-xs text-indigo-400 font-semibold pt-1">{targetRole} Aspirant ({year})</p>
          </div>
        </div>

        {/* Profile Attributes Badges */}
        <div className="pt-4 border-t dark:border-slate-800 border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <span className="text-slate-400 font-bold uppercase text-[10px] tracking-wider block mb-2">TARGET SKILLS</span>
            <div className="flex flex-wrap gap-1.5">
              {skills.map(s => <span key={s} className="px-2.5 py-1 rounded-lg dark:bg-slate-950 bg-slate-100 dark:text-slate-300 text-slate-700 border dark:border-slate-800 border-slate-200">{s}</span>)}
            </div>
          </div>

          <div>
            <span className="text-slate-400 font-bold uppercase text-[10px] tracking-wider block mb-2">TARGET DREAM COMPANIES</span>
            <div className="flex flex-wrap gap-1.5">
              {targetCompanies.map(c => <span key={c} className="px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-400 font-bold border border-indigo-500/20">{c}</span>)}
            </div>
          </div>
        </div>
      </Card>

      {/* Edit Profile Form */}
      <Card hover={false} className="p-6 sm:p-8 space-y-6">
        <h3 className="font-bold text-base dark:text-white text-slate-900 flex items-center gap-2">
          <Settings className="w-5 h-5 text-indigo-400" />
          Edit Profile Preferences
        </h3>

        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Full Name</label>
              <input
                type="text"
                disabled
                value={user?.full_name || 'Tejaswani Patil'}
                className="w-full dark:bg-slate-950 bg-slate-100 text-slate-400 text-xs p-3 rounded-xl border dark:border-slate-800 border-slate-200 cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Email Address</label>
              <input
                type="email"
                disabled
                value={user?.email || 'tejaswani@placeprep.ai'}
                className="w-full dark:bg-slate-950 bg-slate-100 text-slate-400 text-xs p-3 rounded-xl border dark:border-slate-800 border-slate-200 cursor-not-allowed"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold dark:text-slate-300 text-slate-700 mb-1">Target Job Role</label>
              <select
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full dark:bg-slate-950 bg-slate-50 dark:text-white text-slate-900 text-xs p-3 rounded-xl border dark:border-slate-800 border-slate-300 focus:outline-none focus:border-indigo-500"
              >
                <option value="Software Developer">Software Developer</option>
                <option value="Full Stack Developer">Full Stack Developer</option>
                <option value="Frontend Developer">Frontend Developer</option>
                <option value="Backend Developer">Backend Developer</option>
                <option value="Data Analyst">Data Analyst</option>
                <option value="AI/ML Engineer">AI/ML Engineer</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold dark:text-slate-300 text-slate-700 mb-1">Academic Year</label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full dark:bg-slate-950 bg-slate-50 dark:text-white text-slate-900 text-xs p-3 rounded-xl border dark:border-slate-800 border-slate-300 focus:outline-none focus:border-indigo-500"
              >
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
                <option value="Graduate">Graduate</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold dark:text-slate-300 text-slate-700 mb-1">Placement Bio</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              className="w-full dark:bg-slate-950 bg-slate-50 dark:text-white text-slate-900 text-xs p-3 rounded-xl border dark:border-slate-800 border-slate-300 focus:outline-none focus:border-indigo-500 resize-none"
            />
          </div>

          <div className="pt-4 border-t dark:border-slate-800 border-slate-100 flex justify-end">
            <Button variant="primary" size="md" type="submit" loading={loading}>
              <Save className="w-4 h-4" />
              Save Profile Changes
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
