import { motion } from 'motion/react';
import { Target, Eye, Heart, Users, Award, Shield, Globe, BookOpen, Lightbulb, GraduationCap, Building2, Users2, ShieldCheck } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-32 bg-emerald-950 text-white overflow-hidden">
        <div className="absolute bg-no-repeat bg-center inset-0 opacity-20 bg-[url('/hied.png')]" ></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Our Legacy of Excellence
          </motion.h1>
          <p className="text-emerald-100 text-lg max-w-3xl mx-auto opacity-80">
            Discover the history, mission, and values that drive Al-Manzoor Education System to be a leader in education.
          </p>
        </div>
      </section>

      {/* History */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm">Our History</span>
              <h2 className="text-3xl md:text-5xl font-bold text-emerald-950 mt-4 mb-8">A Journey of Dedication</h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  Al-Manzoor Education System was founded in Googera Khass with a simple yet profound goal: to provide quality education that is accessible to all. What started as a small initiative has now grown into a premier educational institution.
                </p>
                <p>
                  Over the years, we have continuously evolved our teaching methods, upgraded our facilities, and expanded our curriculum to meet the changing needs of the global landscape while staying true to our local roots and values.
                </p>
              </div>
            </div>
            <div className="lg:w-1/2">
              <img src="/studentlearning.jpg" alt="School History" className="rounded-[3rem] shadow-2xl" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-12 rounded-[3rem] shadow-xl border border-emerald-100 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-[3rem] -z-0 transition-all group-hover:w-full group-hover:h-full group-hover:rounded-none duration-500"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center text-white mb-8">
                  <Target className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold text-emerald-950 mb-6">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                 To nurture young learners with foundational knowledge, essential skills, and strong values, helping them grow with confidence, curiosity, and creativity, and preparing them for future academic success and responsible citizenship.

                </p>
              </div>
            </div>
            <div className="bg-emerald-900 p-12 rounded-[3rem] shadow-xl text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-800 rounded-bl-[3rem] -z-0 transition-all group-hover:w-full group-hover:h-full group-hover:rounded-none duration-500"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-emerald-900 mb-8">
                  <Eye className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold mb-6">Our Vision</h3>
                <p className="text-emerald-100/80 leading-relaxed text-lg">
                 To be a nurturing and inspiring learning environment where young students develop strong foundations, confidence, and values, preparing them to become responsible, creative, and capable individuals in the future.

                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm">Our Core Values</span>
          <h2 className="text-3xl md:text-5xl font-bold text-emerald-950 mt-4 mb-16">What We Stand For</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Heart, title: 'Integrity', desc: 'Acting with honesty and strong moral principles.' },
              { icon: Award, title: 'Excellence', desc: 'Striving for the highest standards in all we do.' },
              { icon: Users, title: 'Community', desc: 'Building strong relationships and supporting each other.' },
              { icon: Lightbulb, title: 'Innovation', desc: 'Embracing new ideas and creative problem solving.' }
            ].map((value, i) => (
              <div key={i} className="space-y-4">
                <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-6">
                  <value.icon className="w-10 h-10" />
                </div>
                <h4 className="text-xl font-bold text-emerald-950">{value.title}</h4>
                <p className="text-gray-500 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm">Our Leadership</span>
            <h2 className="text-3xl md:text-5xl font-bold text-emerald-950 mt-4">Meet Our Management</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: 'Prof. Waqar Hussain', role: 'Founder & Principal', img: '/chand.jpg' },
              { name: 'Miss. Fakhira Mulazim', role: 'Director Academics', img: '/f.jpg' },
              { name: 'Miss. Tayyba', role: 'Administrator', img: '/teacher.jpg' }
            ].map((leader, i) => (
              <div key={i} className="group">
                <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] mb-6 shadow-lg">
                  <img src={leader.img} alt={leader.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h4 className="text-2xl font-bold text-emerald-950 mb-1">{leader.name}</h4>
                <p className="text-emerald-600 font-medium">{leader.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* School Council */}
      <section className="py-24 bg-emerald-950 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-800 rounded-full blur-[120px] opacity-20 -mr-48 -mt-48"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-emerald-400 font-bold tracking-widest uppercase text-sm"
            >
              Student Leadership
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl font-bold mt-4 mb-6"
            >
              The School Council
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-emerald-100/60 max-w-2xl mx-auto"
            >
              Empowering our students to lead, represent, and contribute to the school community through our active Student Council.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { role: 'President', name: 'Sajid Ali', class: 'Grade 10', icon: Users },
              { role: 'Vice President', name: 'Zainab Fatima', class: 'Grade 9', icon: Heart },
              { role: 'General Secretary', name: 'Ahmad Hassan', class: 'Grade 10', icon: ShieldCheck },
            ].map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-[2rem] text-center hover:bg-white/10 transition-all group"
              >
                <div className="w-16 h-16 bg-emerald-700 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <member.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-emerald-400 font-bold text-sm uppercase tracking-wider mb-2">{member.role}</h3>
                <div className="text-xl font-bold mb-1">{member.name}</div>
                <div className="text-emerald-100/40 text-sm">{member.class}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
