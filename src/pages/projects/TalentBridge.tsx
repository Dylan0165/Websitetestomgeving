import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Search, Briefcase, Building, MapPin, Clock, Users, BookmarkPlus, ChevronRight, Star } from 'lucide-react';

const tabs = ['Jobs', 'Companies', 'Dashboard', 'About'];

const jobs = [
  { title: 'Senior Frontend Engineer', company: 'Nexova Tech', location: 'San Francisco, CA', type: 'Full-time', mode: 'Remote', salary: '$150K - $190K', posted: '2 days ago', tags: ['React', 'TypeScript', 'GraphQL'] },
  { title: 'Product Designer', company: 'Lunar Studio', location: 'New York, NY', type: 'Full-time', mode: 'Hybrid', salary: '$120K - $150K', posted: '5 days ago', tags: ['Figma', 'UI/UX', 'Design Systems'] },
  { title: 'DevOps Engineer', company: 'CloudScale', location: 'Austin, TX', type: 'Full-time', mode: 'Remote', salary: '$140K - $175K', posted: '1 day ago', tags: ['AWS', 'Kubernetes', 'Terraform'] },
  { title: 'Data Scientist', company: 'Synapse AI', location: 'Seattle, WA', type: 'Full-time', mode: 'On-site', salary: '$160K - $200K', posted: '3 days ago', tags: ['Python', 'ML', 'TensorFlow'] },
  { title: 'Marketing Manager', company: 'GrowthLab', location: 'Chicago, IL', type: 'Full-time', mode: 'Hybrid', salary: '$95K - $120K', posted: '1 week ago', tags: ['SEO', 'Content', 'Analytics'] },
  { title: 'Backend Engineer', company: 'Nexova Tech', location: 'Remote', type: 'Contract', mode: 'Remote', salary: '$130K - $160K', posted: '4 days ago', tags: ['Node.js', 'PostgreSQL', 'Redis'] },
];

const companies = [
  { name: 'Nexova Tech', industry: 'SaaS / Cloud', size: '500-1000', openRoles: 12, rating: 4.7, img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=250&fit=crop' },
  { name: 'Lunar Studio', industry: 'Design Agency', size: '50-200', openRoles: 5, rating: 4.9, img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=250&fit=crop' },
  { name: 'CloudScale', industry: 'Infrastructure', size: '200-500', openRoles: 8, rating: 4.6, img: 'https://images.unsplash.com/photo-1497215842964-222b430dc094?w=400&h=250&fit=crop' },
  { name: 'Synapse AI', industry: 'AI / Machine Learning', size: '100-300', openRoles: 15, rating: 4.8, img: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=250&fit=crop' },
];

const dashboardStats = [
  { label: 'Applications Sent', value: 24, icon: Briefcase, color: '#6366f1' },
  { label: 'Interviews Scheduled', value: 6, icon: Clock, color: '#22c55e' },
  { label: 'Profile Views', value: 142, icon: Users, color: '#0ea5e9' },
  { label: 'Saved Jobs', value: 18, icon: BookmarkPlus, color: '#f59e0b' },
];

const appliedJobs = [
  { title: 'Senior Frontend Engineer', company: 'Nexova Tech', status: 'Interview', date: 'Apr 14' },
  { title: 'Product Designer', company: 'Lunar Studio', status: 'Review', date: 'Apr 12' },
  { title: 'DevOps Engineer', company: 'CloudScale', status: 'Applied', date: 'Apr 10' },
  { title: 'Data Scientist', company: 'Synapse AI', status: 'Rejected', date: 'Apr 8' },
  { title: 'Backend Engineer', company: 'Nexova Tech', status: 'Offer', date: 'Apr 5' },
];

export default function TalentBridge() {
  const [activeTab, setActiveTab] = useState('Jobs');
  const [modeFilter, setModeFilter] = useState('All');

  const filteredJobs = modeFilter === 'All' ? jobs : jobs.filter(j => j.mode === modeFilter);

  return (
    <PageTransition transition="scale">
      <div style={{ background: '#f8fafc', color: '#0f172a', fontFamily: "'Inter', sans-serif", minHeight: '100vh' }}>
        {/* Nav */}
        <nav style={{ position: 'sticky', top: 0, zIndex: 40, background: 'rgba(248,250,252,0.97)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #e2e8f0' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h1 style={{ fontFamily: "'Sora', sans-serif", fontSize: 24, fontWeight: 700, margin: 0 }}>Talent<span style={{ color: '#6366f1' }}>Bridge</span></h1>
            <div style={{ display: 'flex', gap: 4 }}>
              {tabs.map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={{
                  padding: '8px 18px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 600,
                  background: activeTab === tab ? '#6366f1' : 'transparent',
                  color: activeTab === tab ? '#fff' : '#94a3b8', transition: 'all 0.2s',
                }}>{tab}</button>
              ))}
            </div>
          </div>
        </nav>

        {/* Hero */}
        <div style={{ background: 'linear-gradient(135deg, #eef2ff, #e0e7ff)', padding: '48px 24px', textAlign: 'center' }}>
          <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            style={{ fontFamily: "'Sora', sans-serif", fontSize: 40, fontWeight: 700, margin: '0 0 12px' }}>
            Land your <span style={{ color: '#6366f1' }}>next role</span>
          </motion.h2>
          <motion.p initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
            style={{ color: '#64748b', fontSize: 16, marginBottom: 24 }}>Connecting top talent with leading companies</motion.p>
          <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
            style={{ maxWidth: 500, margin: '0 auto', position: 'relative' }}>
            <Search size={20} color="#999" style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)' }} />
            <input placeholder="Search jobs, companies, or skills..." style={{
              width: '100%', padding: '14px 16px 14px 48px', borderRadius: 12, border: '2px solid #e2e8f0', fontSize: 15, fontFamily: 'inherit', boxSizing: 'border-box',
            }} />
          </motion.div>
        </div>

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>
          {activeTab === 'Jobs' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
                {['All', 'Remote', 'Hybrid', 'On-site'].map(m => (
                  <button key={m} onClick={() => setModeFilter(m)} style={{
                    padding: '6px 16px', borderRadius: 20, border: modeFilter === m ? '2px solid #6366f1' : '1px solid #e2e8f0',
                    background: modeFilter === m ? '#eef2ff' : '#fff', color: modeFilter === m ? '#6366f1' : '#64748b', fontSize: 13, fontWeight: 600, cursor: 'pointer',
                  }}>{m}</button>
                ))}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {filteredJobs.map((job, i) => (
                  <motion.div key={job.title + job.company} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                    whileHover={{ boxShadow: '0 4px 20px rgba(99,102,241,0.1)', borderColor: '#c7d2fe' }}
                    style={{ background: '#fff', borderRadius: 12, padding: '20px 24px', border: '1px solid #e2e8f0', cursor: 'pointer', transition: 'all 0.2s' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                      <div>
                        <h4 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 6px' }}>{job.title}</h4>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13, color: '#64748b', marginBottom: 12 }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Building size={14} />{job.company}</span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={14} />{job.location}</span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={14} />{job.posted}</span>
                        </div>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          <span style={{ padding: '3px 10px', borderRadius: 12, background: '#eef2ff', color: '#6366f1', fontSize: 12, fontWeight: 600 }}>{job.mode}</span>
                          <span style={{ padding: '3px 10px', borderRadius: 12, background: '#f0fdf4', color: '#22c55e', fontSize: 12, fontWeight: 600 }}>{job.type}</span>
                          {job.tags.map(tag => (
                            <span key={tag} style={{ padding: '3px 10px', borderRadius: 12, background: '#f8fafc', color: '#94a3b8', fontSize: 12 }}>{tag}</span>
                          ))}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontWeight: 700, color: '#6366f1', fontSize: 16 }}>{job.salary}</div>
                        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                          style={{ marginTop: 12, padding: '8px 20px', borderRadius: 8, border: 'none', background: '#6366f1', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                          Apply Now
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Companies' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontFamily: "'Sora', sans-serif", fontSize: 24, marginBottom: 24 }}>Top Companies Hiring</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
                {companies.map((c, i) => (
                  <motion.div key={c.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -4 }}
                    style={{ background: '#fff', borderRadius: 12, overflow: 'hidden', border: '1px solid #e2e8f0' }}>
                    <img src={c.img} alt={c.name} style={{ width: '100%', height: 140, objectFit: 'cover' }} />
                    <div style={{ padding: 20 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                        <h4 style={{ fontSize: 18, margin: '0 0 4px' }}>{c.name}</h4>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Star size={14} color="#f59e0b" fill="#f59e0b" /><span style={{ fontSize: 13, fontWeight: 600 }}>{c.rating}</span></div>
                      </div>
                      <p style={{ color: '#64748b', fontSize: 13, margin: '0 0 12px' }}>{c.industry} · {c.size} employees</p>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ color: '#6366f1', fontWeight: 600, fontSize: 14 }}>{c.openRoles} open roles</span>
                        <ChevronRight size={18} color="#6366f1" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Dashboard' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontFamily: "'Sora', sans-serif", fontSize: 24, marginBottom: 24 }}>Your Dashboard</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
                {dashboardStats.map((stat, i) => (
                  <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                    style={{ background: '#fff', borderRadius: 12, padding: 20, border: '1px solid #e2e8f0' }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: `${stat.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                      <stat.icon size={20} color={stat.color} />
                    </div>
                    <div style={{ fontSize: 28, fontWeight: 700, color: stat.color }}>{stat.value}</div>
                    <div style={{ fontSize: 13, color: '#94a3b8', marginTop: 4 }}>{stat.label}</div>
                  </motion.div>
                ))}
              </div>
              <h4 style={{ fontSize: 18, marginBottom: 16 }}>Recent Applications</h4>
              <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', overflow: 'hidden' }}>
                {appliedJobs.map((job, i) => (
                  <div key={job.title + job.date} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', borderBottom: i < appliedJobs.length - 1 ? '1px solid #f1f5f9' : 'none' }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 15 }}>{job.title}</div>
                      <div style={{ fontSize: 13, color: '#94a3b8' }}>{job.company} · Applied {job.date}</div>
                    </div>
                    <span style={{
                      padding: '4px 12px', borderRadius: 12, fontSize: 12, fontWeight: 600,
                      background: job.status === 'Offer' ? '#d1fae5' : job.status === 'Interview' ? '#dbeafe' : job.status === 'Review' ? '#fef3c7' : job.status === 'Rejected' ? '#fee2e2' : '#f1f5f9',
                      color: job.status === 'Offer' ? '#059669' : job.status === 'Interview' ? '#2563eb' : job.status === 'Review' ? '#d97706' : job.status === 'Rejected' ? '#dc2626' : '#64748b',
                    }}>{job.status}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'About' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
                <h3 style={{ fontFamily: "'Sora', sans-serif", fontSize: 36, margin: '0 0 16px' }}>About TalentBridge</h3>
                <p style={{ color: '#64748b', fontSize: 17, lineHeight: 1.8, marginBottom: 32 }}>
                  TalentBridge is a modern recruitment platform connecting exceptional talent with forward-thinking companies.
                  Our AI-powered matching system ensures the right fit for both candidates and employers, reducing time-to-hire
                  by 40% and increasing retention by 60%.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 48, marginBottom: 32 }}>
                  {[{ value: '50K+', label: 'Placements' }, { value: '3,200+', label: 'Companies' }, { value: '92%', label: 'Match Rate' }].map(s => (
                    <div key={s.label}>
                      <div style={{ fontSize: 36, fontWeight: 700, color: '#6366f1' }}>{s.value}</div>
                      <div style={{ fontSize: 14, color: '#94a3b8' }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <BackToDashboard />
      </div>
    </PageTransition>
  );
}
