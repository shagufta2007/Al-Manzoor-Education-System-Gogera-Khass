import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          className="fixed inset-0 z-[9999] bg-emerald-950 flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Background Decorative Elements */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-700 rounded-full blur-[120px]"></div>
          </div>

          <div className="relative z-10 text-center">
            {/* Logo / Icon Animation */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
       <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center mx-auto shadow-2xl relative overflow-hidden group">
  
  {/* Hover Background */}
  <div className="absolute inset-0 bg-emerald-600 transform -translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>

  {/* Logo Image */}
  <img
    src="/schhoollogo.png"   // 👈 yahan apna logo ka path do
    alt="Logo"
    className="w-14 h-14 object-contain relative z-10"
  />

</div>
            </motion.div>

            {/* Text Animation */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <h1 className="text-white text-2xl md:text-3xl font-bold tracking-widest uppercase mb-2">
                Al-Manzoor
              </h1>
              <p className="text-emerald-400 font-medium tracking-[0.3em] text-xs uppercase">
                Education System
              </p>
            </motion.div>

            {/* Progress Bar */}
            <div className="mt-12 w-48 h-1 bg-white/10 rounded-full mx-auto overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className="h-full bg-emerald-500"
              />
            </div>
          </div>

          {/* Floating Particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-emerald-500/30 rounded-full"
              initial={{ 
                x: Math.random() * 100 - 50 + "%", 
                y: Math.random() * 100 - 50 + "%",
                opacity: 0 
              }}
              animate={{ 
                y: [null, "-100vh"],
                opacity: [0, 1, 0]
              }}
              transition={{ 
                duration: Math.random() * 3 + 2, 
                repeat: Infinity, 
                delay: Math.random() * 2 
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
