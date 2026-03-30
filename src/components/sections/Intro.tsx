import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function Intro() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/studentlearning.jpg"
                alt="Students Learning"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-emerald-100 rounded-full -z-0 blur-3xl opacity-60"></div>
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-emerald-700/10 rounded-3xl -z-0 rotate-12"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-emerald-100 rounded-full -z-0 opacity-20"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 space-y-8"
          >
            <div>
              <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm">About Al-Manzoor</span>
              <h2 className="text-3xl md:text-5xl font-bold text-emerald-950 mt-4 leading-tight">
                Excellence in Education, <br />
                <span className="text-emerald-600">Integrity in Character.</span>
              </h2>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed">
              Founded with a vision to transform the educational landscape of Googera Khass, Al-Manzoor Education System provides a holistic learning experience that balances academic rigor with moral development.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                'Modern Digital Classrooms',
                'Expert Faculty Members',
                'Holistic Development',
                'Safe & Secure Environment',
                'State-of-the-art Labs',
                'Character Building'
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-3 text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
            <div className="pt-4">
              <button className="bg-emerald-950 text-white px-8 py-4 rounded-xl font-bold hover:bg-emerald-900 transition-all shadow-lg">
                Discover Our Story
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
