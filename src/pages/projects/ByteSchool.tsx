import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { BookOpen, Play, Award, Users, Clock, BarChart3, Star, CheckCircle } from 'lucide-react';

const tabs = ['Courses', 'My Learning', 'Certificates', 'About'];

const courseCategories = ['All', 'Design', 'Development', 'Business'];

const courses = [
  { title: 'Advanced React Patterns', category: 'Development', instructor: 'Sarah Chen', rating: 4.9, students: 12400, duration: '24h', price: 49.99, level: 'Advanced', img: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&h=300&fit=crop' },
  { title: 'UI/UX Design Mastery', category: 'Design', instructor: 'Alex Rivera', rating: 4.8, students: 18600, duration: '32h', price: 59.99, level: 'Intermediate', img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop' },
  { title: 'Python for Data Science', category: 'Development', instructor: 'Dr. James Park', rating: 4.9, students: 24000, duration: '40h', price: 69.99, level: 'Beginner', img: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=500&h=300&fit=crop' },
  { title: 'Digital Marketing Strategy', category: 'Business', instructor: 'Maria Lopez', rating: 4.7, students: 8900, duration: '18h', price: 39.99, level: 'Intermediate', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop' },
  { title: 'Motion Design with After Effects', category: 'Design', instructor: 'Kai Nakamura', rating: 4.8, students: 7200, duration: '28h', price: 54.99, level: 'Intermediate', img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500&h=300&fit=crop' },
  { title: 'Startup Leadership', category: 'Business', instructor: 'David Kim', rating: 4.6, students: 5400, duration: '15h', price: 34.99, level: 'All Levels', img: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500&h=300&fit=crop' },
];

const myLearning = [
  { title: 'Advanced React Patterns', instructor: 'Sarah Chen', progress: 68, totalLessons: 48, completedLessons: 33, img: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=200&fit=crop' },
  { title: 'UI/UX Design Mastery', instructor: 'Alex Rivera', progress: 35, totalLessons: 64, completedLessons: 22, img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&h=200&fit=crop' },
  { title: 'Python for Data Science', instructor: 'Dr. James Park', progress: 92, totalLessons: 80, completedLessons: 74, img: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=300&h=200&fit=crop' },
];

const certificates = [
  { title: 'JavaScript Fundamentals', date: 'Mar 2026', id: 'CERT-JS-2026-4821', credential: 'Verified' },
  { title: 'Responsive Web Design', date: 'Feb 2026', id: 'CERT-RWD-2026-3192', credential: 'Verified' },
  { title: 'Introduction to SQL', date: 'Jan 2026', id: 'CERT-SQL-2026-1054', credential: 'Verified' },
  { title: 'Git & Version Control', date: 'Dec 2025', id: 'CERT-GIT-2025-9837', credential: 'Verified' },
];

export default function ByteSchool() {
  const [activeTab, setActiveTab] = useState('Courses');
  const [catFilter, setCatFilter] = useState('All');

  const filteredCourses = catFilter === 'All' ? courses : courses.filter(c => c.category === catFilter);

  return (
    <PageTransition transition="slideY">
      <div style={{ background: '#ffffff', color: '#1e293b', fontFamily: "'Inter', sans-serif", minHeight: '100vh' }}>
        {/* Nav */}
        <nav style={{ position: 'sticky', top: 0, zIndex: 40, background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #e2e8f0' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <BookOpen size={24} color="#7c3aed" />
              <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 24, fontWeight: 700, margin: 0 }}>ByteSchool</h1>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {tabs.map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={{
                  padding: '8px 18px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 600,
                  background: activeTab === tab ? '#7c3aed' : 'transparent',
                  color: activeTab === tab ? '#fff' : '#94a3b8', transition: 'all 0.2s',
                }}>{tab}</button>
              ))}
            </div>
          </div>
        </nav>

        {/* Hero */}
        <div style={{ background: 'linear-gradient(135deg, #f5f3ff, #ede9fe)', padding: '48px 24px', textAlign: 'center' }}>
          <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 42, fontWeight: 700, margin: '0 0 12px' }}>
            Learn without <span style={{ color: '#7c3aed' }}>limits</span>
          </motion.h2>
          <motion.p initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
            style={{ color: '#64748b', fontSize: 17, marginBottom: 28 }}>Master new skills with expert-led courses</motion.p>
          <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
            style={{ display: 'flex', justifyContent: 'center', gap: 32 }}>
            {[{ value: '10,000+', label: 'Students' }, { value: '200+', label: 'Courses' }, { value: '50+', label: 'Instructors' }, { value: '4.8', label: 'Avg Rating' }].map(s => (
              <div key={s.label}>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 28, fontWeight: 700, color: '#7c3aed' }}>{s.value}</div>
                <div style={{ fontSize: 13, color: '#94a3b8' }}>{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>
          {activeTab === 'Courses' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 24, margin: 0 }}>Course Catalog</h3>
                <div style={{ display: 'flex', gap: 8 }}>
                  {courseCategories.map(cat => (
                    <button key={cat} onClick={() => setCatFilter(cat)} style={{
                      padding: '6px 16px', borderRadius: 20, border: catFilter === cat ? '2px solid #7c3aed' : '1px solid #e2e8f0',
                      background: catFilter === cat ? '#f5f3ff' : '#fff', color: catFilter === cat ? '#7c3aed' : '#64748b', fontSize: 13, fontWeight: 600, cursor: 'pointer',
                    }}>{cat}</button>
                  ))}
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
                {filteredCourses.map((course, i) => (
                  <motion.div key={course.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                    whileHover={{ y: -4, boxShadow: '0 8px 25px rgba(124,58,237,0.1)' }}
                    style={{ background: '#fff', borderRadius: 12, overflow: 'hidden', border: '1px solid #e2e8f0', cursor: 'pointer' }}>
                    <img src={course.img} alt={course.title} style={{ width: '100%', height: 180, objectFit: 'cover' }} />
                    <div style={{ padding: 20 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: '#7c3aed', background: '#f5f3ff', padding: '2px 10px', borderRadius: 12 }}>{course.category}</span>
                        <span style={{ fontSize: 12, color: '#94a3b8' }}>{course.level}</span>
                      </div>
                      <h4 style={{ fontSize: 18, margin: '0 0 6px', fontWeight: 600 }}>{course.title}</h4>
                      <p style={{ color: '#94a3b8', fontSize: 13, margin: '0 0 12px' }}>by {course.instructor}</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12, fontSize: 13, color: '#64748b' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Star size={14} color="#f59e0b" fill="#f59e0b" />{course.rating}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Users size={14} />{(course.students / 1000).toFixed(1)}k</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={14} />{course.duration}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 12, borderTop: '1px solid #f1f5f9' }}>
                        <span style={{ fontWeight: 700, fontSize: 20, color: '#7c3aed' }}>${course.price}</span>
                        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                          style={{ padding: '8px 20px', borderRadius: 8, border: 'none', background: '#7c3aed', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                          Enroll Now
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'My Learning' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 24, marginBottom: 24 }}>My Learning</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {myLearning.map((course, i) => (
                  <motion.div key={course.title} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                    style={{ background: '#fff', borderRadius: 12, padding: 20, border: '1px solid #e2e8f0', display: 'flex', gap: 20, alignItems: 'center' }}>
                    <img src={course.img} alt={course.title} style={{ width: 160, height: 100, borderRadius: 8, objectFit: 'cover' }} />
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: 18, margin: '0 0 4px' }}>{course.title}</h4>
                      <p style={{ color: '#94a3b8', fontSize: 13, margin: '0 0 12px' }}>{course.instructor} · {course.completedLessons}/{course.totalLessons} lessons</p>
                      <div style={{ background: '#f1f5f9', borderRadius: 8, height: 8, overflow: 'hidden', marginBottom: 6 }}>
                        <motion.div initial={{ width: 0 }} animate={{ width: `${course.progress}%` }} transition={{ delay: 0.3, duration: 1 }}
                          style={{ height: '100%', background: course.progress >= 90 ? '#22c55e' : '#7c3aed', borderRadius: 8 }} />
                      </div>
                      <div style={{ fontSize: 13, color: '#7c3aed', fontWeight: 600 }}>{course.progress}% complete</div>
                    </div>
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                      style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 20px', borderRadius: 8, border: 'none', background: '#7c3aed', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
                      <Play size={16} /> Continue
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Certificates' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 24, marginBottom: 24 }}>Your Certificates</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
                {certificates.map((cert, i) => (
                  <motion.div key={cert.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}
                    style={{ background: '#fff', borderRadius: 12, padding: 24, border: '2px solid #ede9fe', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, background: '#f5f3ff', borderRadius: '50%' }} />
                    <Award size={32} color="#7c3aed" style={{ marginBottom: 16 }} />
                    <h4 style={{ fontSize: 18, margin: '0 0 4px' }}>{cert.title}</h4>
                    <p style={{ color: '#94a3b8', fontSize: 13, margin: '0 0 16px' }}>Completed {cert.date}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <code style={{ fontSize: 11, color: '#94a3b8', background: '#f8fafc', padding: '4px 8px', borderRadius: 4 }}>{cert.id}</code>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#22c55e', fontSize: 12, fontWeight: 600 }}>
                        <CheckCircle size={14} />{cert.credential}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'About' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 36, margin: '0 0 16px' }}>About ByteSchool</h3>
                <p style={{ color: '#64748b', fontSize: 17, lineHeight: 1.8, marginBottom: 32 }}>
                  ByteSchool is a modern online learning platform built for the digital age. We believe everyone
                  deserves access to world-class education, regardless of background or location. Our courses are
                  crafted by industry experts and designed for real-world application.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 32 }}>
                  {[
                    { icon: BookOpen, title: 'Expert-Led Courses', desc: 'Learn from industry professionals with real experience.' },
                    { icon: Award, title: 'Verified Certificates', desc: 'Earn credentials recognized by top employers.' },
                    { icon: Users, title: 'Community Learning', desc: 'Join a global community of motivated learners.' },
                    { icon: BarChart3, title: 'Track Progress', desc: 'Detailed analytics to monitor your growth.' },
                  ].map(feature => (
                    <div key={feature.title} style={{ background: '#f8fafc', borderRadius: 12, padding: 24, textAlign: 'left' }}>
                      <feature.icon size={24} color="#7c3aed" style={{ marginBottom: 12 }} />
                      <h4 style={{ fontSize: 16, margin: '0 0 6px' }}>{feature.title}</h4>
                      <p style={{ color: '#94a3b8', fontSize: 14, margin: 0 }}>{feature.desc}</p>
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
