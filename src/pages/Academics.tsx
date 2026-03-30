import { motion } from 'framer-motion';
import { BookOpen, Microscope, Laptop, Palette, Trophy, Music, GraduationCap, Users, Clock, CheckCircle2, Award } from 'lucide-react';

export default function Academics() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-emerald-900 py-24 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Academic Excellence
          </motion.h1>
          <p className="text-emerald-100 text-lg max-w-2xl mx-auto opacity-80">
            A curriculum designed to inspire curiosity, foster critical thinking, and prepare students for a successful future.
          </p>
        </div>
      </section>

      {/* Curriculum Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm">Our Curriculum</span>
              <h2 className="text-3xl md:text-5xl font-bold text-emerald-950 mt-4 mb-8">Integrated Learning Approach</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                We follow a comprehensive curriculum that integrates national standards with international best practices. Our focus is on conceptual understanding rather than rote learning.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                 { 
  icon: BookOpen, 
  title: 'Core Subjects', 
  desc: 'Building strong foundations in Math, Science, and English.' 
},
{ 
  icon: Laptop, 
  title: 'Digital Learning', 
  desc: 'Using technology to support interactive and engaging lessons.' 
},
{ 
  icon: Users,   // 👈 lab ki jagah new icon
  title: 'Group Learning', 
  desc: 'Encouraging teamwork, discussion, and collaborative activities.' 
},
{ 
  icon: Palette, 
  title: 'Creative Activities', 
  desc: 'Developing creativity through art, crafts, and fun projects.' 
}
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600 shrink-0">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-emerald-950">{item.title}</h4>
                      <p className="text-xs text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2">
              <img src="/campuss2.jpg" alt="Academic Excellence" className="rounded-[3rem] shadow-2xl h-100" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      {/* Academic Levels */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm">Educational Journey</span>
            <h2 className="text-3xl md:text-5xl font-bold text-emerald-950 mt-4">Our Academic Levels</h2>
          </div>
          <div className="space-y-12">
            {[
              {
                title: 'Pre-School (Playgroup - Prep)',
                desc: 'A nurturing environment where children learn through play, exploration, and creative activities. Focus on social skills and basic literacy.',
                img: '/campus3333.jpg',
                features: ['Montessori Methods', 'Sensory Learning', 'Language Development']
              },
              {
                title: 'Primary School (Grade 1 - 5)',
                desc: 'Building a solid foundation in core academic subjects while encouraging curiosity and independent thinking.',
                img: '/campuss2.jpg',
                features: ['Conceptual Math', 'Integrated Science', 'Bilingual Proficiency'],
                reverse: true
              },
              // {
              //   title: 'High School (Grade 6 - 10)',
              //   desc: 'Rigorous academic preparation for board examinations and future career paths with a focus on specialized subjects.',
              //   img: 'https://picsum.photos/seed/highschool/600/400',
              //   features: ['Board Exam Prep', 'Career Counseling', 'Advanced Science Labs']
              // }
            ].map((level, i) => (
              <div key={i} className={`flex flex-col ${level.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 bg-white p-8 rounded-[3rem] shadow-sm`}>
                <div className="lg:w-1/2">
                  <img src={level.img} alt={level.title} className="w-full h-full object-cover rounded-[2rem]" referrerPolicy="no-referrer" />
                </div>
                <div className="lg:w-1/2 space-y-6">
                  <h3 className="text-3xl font-bold text-emerald-950">{level.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{level.desc}</p>
                  <ul className="space-y-3">
                    {level.features.map((f, j) => (
                      <li key={j} className="flex items-center text-emerald-700 font-medium">
                        <CheckCircle2 className="w-5 h-5 mr-2" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Assessment System */}
      <section className="py-24 bg-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-5xl font-bold mb-8">Continuous Assessment & Progress</h2>
              <p className="text-emerald-100/80 text-lg mb-8">
                We believe in regular feedback and continuous improvement. Our assessment system is designed to track progress and identify areas for growth.
              </p>
              <div className="space-y-4">
                {[
                  'Weekly Class Tests',
                  'Monthly Progress Reports',
                  'Term Examinations',
                  'Parent-Teacher Meetings',
                  'Digital Progress Tracking'
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    <span className="text-lg font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-6">
              <div className="bg-emerald-800 p-8 rounded-3xl text-center">
                <GraduationCap className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
                <h4 className="text-2xl font-bold mb-2">99%</h4>
                <p className="text-emerald-200 text-sm">Pass Rate</p>
              </div>
              <div className="bg-emerald-800 p-8 rounded-3xl text-center">
                <Users className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
                <h4 className="text-2xl font-bold mb-2">1:20</h4>
                <p className="text-emerald-200 text-sm">Teacher-Student Ratio</p>
              </div>
              <div className="bg-emerald-800 p-8 rounded-3xl text-center">
                <Clock className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
                <h4 className="text-2xl font-bold mb-2">1000+</h4>
                <p className="text-emerald-200 text-sm">Learning Hours</p>
              </div>
              <div className="bg-emerald-800 p-8 rounded-3xl text-center">
                <Award className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
                <h4 className="text-2xl font-bold mb-2">50+</h4>
                <p className="text-emerald-200 text-sm">Academic Awards</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
