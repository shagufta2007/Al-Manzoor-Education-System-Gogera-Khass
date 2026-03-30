import { motion } from 'framer-motion';
import { Book, Microscope, Laptop, Palette, Trophy, Music } from 'lucide-react';

const programs = [
  {
    icon: Book,
    title: 'Pre-School',
    description: 'A playful and nurturing environment for our youngest learners to start their educational journey.',
    color: 'bg-blue-50 text-blue-600'
  },
  {
    icon: Microscope,
    title: 'Primary School',
    description: 'Building strong foundations in core subjects with a focus on curiosity and critical thinking.',
    color: 'bg-emerald-50 text-emerald-600'
  },
  {
    icon: Laptop,
    title: 'Middle School',
    description: 'Transitioning to advanced concepts with integrated digital literacy and project-based learning.',
    color: 'bg-purple-50 text-purple-600'
  },
  // {
  //   icon: Trophy,
  //   title: 'High School',
  //   description: 'Rigorous academic preparation for board exams and future career paths.',
  //   color: 'bg-orange-50 text-orange-600'
  // },
  {
    icon: Palette,
    title: 'Arts & Culture',
    description: 'Encouraging creativity through music, painting, drama, and cultural activities.',
    color: 'bg-pink-50 text-pink-600'
  },
  {
    icon: Music,
    title: 'Sports Academy',
    description: 'Developing physical fitness, teamwork, and discipline through various sports programs.',
    color: 'bg-red-50 text-red-600'
  }
];

export default function Programs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm">Our Academic Programs</span>
          <h2 className="text-3xl md:text-5xl font-bold text-emerald-950 mt-4">
            Comprehensive Learning <br />for Every Stage
          </h2>
          <div className="mt-4 w-24 h-1 bg-emerald-600 rounded-full mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl border border-gray-100 bg-white shadow-sm hover:shadow-xl transition-all group"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${program.color}`}>
                <program.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-emerald-950 mb-4">{program.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {program.description}
              </p>
              <button className="text-emerald-600 font-bold flex items-center hover:text-emerald-800 transition-colors">
                Learn More <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
