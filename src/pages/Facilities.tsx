import { motion } from 'framer-motion';
import { Laptop, Microscope, Book, Trophy, Bus, Shield, Wifi, Coffee, Music, Palette, Users, Building2 } from 'lucide-react';

const facilities = [
  { icon: Laptop, title: 'Computer Lab', desc: 'Modern computing facility with high-speed internet and latest software.', img: '/ComputerLab.jpg' },
  { icon: Microscope, title: 'Science Labs', desc: 'Fully equipped Physics, Chemistry, and Biology laboratories.', img: '/ScienceLabss.jpg' },
  { icon: Book, title: 'Library', desc: 'A vast collection of books, journals, and digital resources.', img: '/Library.jpg' },
  { icon: Trophy, title: 'Sports Grounds', desc: 'Dedicated areas for cricket, football, and other outdoor sports.', img: '/SportsGrounds.jpg' },
  { icon: Bus, title: 'Transport', desc: 'Safe and reliable transport system covering all major routes.', img: '/Transport.jpg' },
  { icon: Shield, title: 'Security', desc: '24/7 CCTV surveillance and trained security personnel.', img: '/Security.jpg' },
  { icon: Wifi, title: 'Smart Classes', desc: 'Interactive whiteboards and digital learning tools in every class.', img: '/SmartClasses.jpg' },
  { icon: Coffee, title: 'Cafeteria', desc: 'Hygienic and nutritious food options for students and staff.', img: '/Cafeteria.jpg' }
];

export default function Facilities() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-emerald-950 py-24 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/brick-wall.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Our Facilities
          </motion.h1>
          <p className="text-emerald-100 text-lg max-w-2xl mx-auto opacity-80">
            State-of-the-art infrastructure designed to provide a comfortable and stimulating learning environment.
          </p>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {facilities.map((facility, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl border border-gray-100 transition-all duration-500"
              >
                <div className="h-48 overflow-hidden">
                  <img src={facility.img} alt={facility.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                </div>
                <div className="p-8">
                  <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <facility.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-emerald-950 mb-3">{facility.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{facility.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure Highlights */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm">Infrastructure</span>
              <h2 className="text-3xl md:text-5xl font-bold text-emerald-950 mt-4 mb-8">Built for the Future</h2>
              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-white rounded-2xl shadow-md flex items-center justify-center text-emerald-600 shrink-0">
                    <Building2 className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-emerald-950 mb-2">Modern Campus</h4>
                    <p className="text-gray-600">Spacious and airy classrooms designed for optimal learning and comfort.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-white rounded-2xl shadow-md flex items-center justify-center text-emerald-600 shrink-0">
                    <Users2 className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-emerald-950 mb-2">Collaborative Spaces</h4>
                    <p className="text-gray-600">Dedicated areas for group discussions, projects, and social interaction.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-white rounded-2xl shadow-md flex items-center justify-center text-emerald-600 shrink-0">
                    <Shield className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-emerald-950 mb-2">Safety First</h4>
                    <p className="text-gray-600">Comprehensive safety measures including fire safety and emergency protocols.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="grid grid-cols-2 gap-4">
                <img src="/campus.jpg" alt="Infrastructure 1" className="rounded-3xl shadow-lg" referrerPolicy="no-referrer" />
                <div className="space-y-4 pt-12">
                  <img src="/CollaborativeSpaces.jpg" alt="Infrastructure 2" className="rounded-3xl shadow-lg" referrerPolicy="no-referrer" />
                  <img src="/Security.jpg" alt="Infrastructure 3" className="rounded-3xl shadow-lg" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Users2({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
