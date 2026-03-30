import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background Placeholder */}
      <div className="absolute inset-0 z-0">
        <img
          src="/campus2.jpg"
          alt="School Campus"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-emerald-950/60 backdrop-blur-[2px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1 bg-emerald-500 text-white text-xs font-bold tracking-widest uppercase rounded-full mb-6">
            Welcome to Al-Manzoor Education System
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Nurturing Minds, <br />
            <span className="text-emerald-400">Building Futures.</span>
          </h1>
          <p className="text-lg md:text-xl text-emerald-50/80 max-w-2xl mx-auto mb-10 leading-relaxed">
            Providing a world-class education rooted in values, excellence, and innovation in Googera Khass, Pakistan.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              to="/admissions"
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center transition-all transform hover:scale-105 shadow-xl"
            >
              Apply for Admission <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <button className="w-full sm:w-auto flex items-center justify-center space-x-3 text-white font-bold hover:text-emerald-400 transition-colors group">
              <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center group-hover:border-emerald-400 transition-colors">
                <Play className="w-5 h-5 fill-current" />
              </div>
              <span>Watch School Tour</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/50"
      >
        <span className="text-[10px] uppercase tracking-widest mb-2">Scroll Down</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent"></div>
      </motion.div>
    </section>
  );
}
